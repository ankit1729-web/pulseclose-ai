import { useEffect, useRef, useState } from 'react';
import { INITIAL_LEADS } from './data/leads';
import { parseLeadsCsv } from './utils/csv';
import {
  generateCampaignApi,
  scoreBatchApi,
  scoreLeadApi,
  sendFollowUpApi,
} from './api/pulsecloseApi';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { KpiStrip } from './components/KpiStrip';
import { LeadTable } from './components/LeadTable';
import { LeadFollowUpDrawer } from './components/LeadFollowUpDrawer';
import { SimulateLeadModal } from './components/SimulateLeadModal';
import { AnalyticsView } from './components/AnalyticsView';
import { CampaignsView } from './components/CampaignsView';
import { Toast } from './components/Toast';

const STORAGE_KEYS = {
  leads: 'pulseclose_leads_v1',
  followUpsSent: 'pulseclose_followups_sent_v1',
  generatedCampaign: 'pulseclose_generated_campaign_v1',
};

function readStoredJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [leads, setLeads] = useState(() => {
    const saved = readStoredJson(STORAGE_KEYS.leads, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_LEADS;
  });
  const [activeView, setActiveView] = useState('leads');
  const [currentFilter, setCurrentFilter] = useState('all');
  const [followUpsSentCount, setFollowUpsSentCount] = useState(() => {
    const saved = readStoredJson(STORAGE_KEYS.followUpsSent, 12);
    return typeof saved === 'number' && Number.isFinite(saved) ? saved : 12;
  });
  const [generatedCampaign, setGeneratedCampaign] = useState(() =>
    readStoredJson(STORAGE_KEYS.generatedCampaign, null)
  );
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [isSimulateOpen, setIsSimulateOpen] = useState(false);
  const [isSimulatingLead, setIsSimulatingLead] = useState(false);
  const [isCsvLoading, setIsCsvLoading] = useState(false);
  const [isSendingFollowUp, setIsSendingFollowUp] = useState(false);
  const [isGeneratingCampaign, setIsGeneratingCampaign] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const selectedLead = leads.find((l) => l.id === selectedLeadId) || null;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(leads));
    } catch {
      // ignore storage quota errors
    }
  }, [leads]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.followUpsSent,
        JSON.stringify(followUpsSentCount)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [followUpsSentCount]);

  useEffect(() => {
    try {
      if (generatedCampaign) {
        localStorage.setItem(
          STORAGE_KEYS.generatedCampaign,
          JSON.stringify(generatedCampaign)
        );
      } else {
        localStorage.removeItem(STORAGE_KEYS.generatedCampaign);
      }
    } catch {
      // ignore storage quota errors
    }
  }, [generatedCampaign]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(
      () => {
        setToast(null);
      },
      type === 'error' ? 5000 : 3500
    );
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleResetDemo = () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.leads);
      localStorage.removeItem(STORAGE_KEYS.followUpsSent);
      localStorage.removeItem(STORAGE_KEYS.generatedCampaign);
    } catch {
      // ignore storage errors
    }
    setLeads(INITIAL_LEADS);
    setFollowUpsSentCount(12);
    setGeneratedCampaign(null);
    setSelectedLeadId(null);
    setIsSimulateOpen(false);
    setCurrentFilter('all');
    showToast('Demo data reset to initial 8 leads.', 'success');
  };

  const handleApproveAndSend = async (leadId, sentDraft) => {
    const target = leads.find((l) => l.id === leadId);
    if (!target || target.status === 'Contacted' || isSendingFollowUp) return;

    setIsSendingFollowUp(true);
    try {
      await sendFollowUpApi({
        leadId,
        channel: sentDraft.channel,
        message: sentDraft.body,
      });

      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                status: 'Contacted',
                sentDraft,
              }
            : lead
        )
      );
      setFollowUpsSentCount((count) => count + 1);
      setSelectedLeadId(null);
      showToast(
        `Follow-up sent to ${target.name} at ${target.company} via ${sentDraft.channel}.`,
        'success'
      );
    } catch (err) {
      showToast(
        `Failed to send follow-up: ${err.message || 'Backend unavailable'}`,
        'error'
      );
    } finally {
      setIsSendingFollowUp(false);
    }
  };

  const handleAddSimulatedLead = async (leadPayload) => {
    setIsSimulatingLead(true);
    try {
      const scoredLead = await scoreLeadApi(leadPayload);
      setLeads((prev) => [scoredLead, ...prev]);
      setIsSimulateOpen(false);
      setActiveView('leads');
      setCurrentFilter('all');
      showToast(
        `Scored ${scoredLead.name} at ${scoredLead.score}/100 (${
          scoredLead.tier || 'AI'
        }) and added to pipeline.`,
        'success'
      );
      return true;
    } catch (err) {
      showToast(
        `Failed to score lead: ${err.message || 'Could not reach backend'}`,
        'error'
      );
      return false;
    } finally {
      setIsSimulatingLead(false);
    }
  };

  const handleCsvFileSelected = async (file) => {
    setIsCsvLoading(true);
    try {
      const text = await file.text();
      const parsedLeads = parseLeadsCsv(text);
      const scoredLeads = await scoreBatchApi(parsedLeads);

      setLeads((prev) => [...scoredLeads, ...prev]);
      setActiveView('leads');
      setCurrentFilter('all');
      showToast(
        `Scored ${scoredLeads.length} ${
          scoredLeads.length === 1 ? 'lead' : 'leads'
        } from "${file.name}" via Gemini AI.`,
        'success'
      );
    } catch (err) {
      showToast(
        `CSV upload failed: ${err.message || 'Could not score batch leads'}`,
        'error'
      );
    } finally {
      setIsCsvLoading(false);
    }
  };

  const handleGenerateCampaign = async () => {
    if (isGeneratingCampaign) return;
    if (leads.length === 0) {
      showToast('Add at least one lead before generating a campaign.', 'error');
      return;
    }

    setIsGeneratingCampaign(true);
    try {
      const plan = await generateCampaignApi(leads);
      setGeneratedCampaign(plan);
      showToast(
        `Generated "${plan.campaignName}" from ${leads.length} live leads.`,
        'success'
      );
    } catch (err) {
      showToast(
        `Failed to generate campaign: ${err.message || 'Backend unavailable'}`,
        'error'
      );
    } finally {
      setIsGeneratingCampaign(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-on-background">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        onResetDemo={handleResetDemo}
      />

      <div className="flex-1 lg:pl-60 flex flex-col min-w-0">
        <TopHeader
          activeView={activeView}
          onSelectView={setActiveView}
          onOpenSimulate={() => setIsSimulateOpen(true)}
          onCsvFileSelected={handleCsvFileSelected}
          isCsvLoading={isCsvLoading}
          onNotifyClick={() =>
            showToast('All AI follow-up sequences are running smoothly.', 'success')
          }
        />

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {activeView === 'leads' && (
            <>
              <KpiStrip leads={leads} followUpsSentCount={followUpsSentCount} />
              <LeadTable
                leads={leads}
                currentFilter={currentFilter}
                onFilterChange={setCurrentFilter}
                onSelectLead={(lead) => setSelectedLeadId(lead.id)}
                selectedLeadId={selectedLeadId}
              />
            </>
          )}

          {activeView === 'campaigns' && (
            <CampaignsView
              leads={leads}
              campaign={generatedCampaign}
              isGenerating={isGeneratingCampaign}
              onGenerateCampaign={handleGenerateCampaign}
              onShowToast={showToast}
            />
          )}

          {activeView === 'analytics' && <AnalyticsView leads={leads} />}
        </main>
      </div>

      <LeadFollowUpDrawer
        lead={selectedLead}
        onClose={() => setSelectedLeadId(null)}
        onApproveAndSend={handleApproveAndSend}
        isSending={isSendingFollowUp}
      />

      <SimulateLeadModal
        isOpen={isSimulateOpen}
        onClose={() => setIsSimulateOpen(false)}
        onAddLead={handleAddSimulatedLead}
        isSubmitting={isSimulatingLead}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
