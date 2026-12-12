import { useEffect, useRef, useState } from 'react';
import { INITIAL_LEADS } from './data/leads';
import { parseLeadsCsv } from './utils/csv';
import {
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
import { Toast } from './components/Toast';

export default function App() {
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [activeView, setActiveView] = useState('leads');
  const [currentFilter, setCurrentFilter] = useState('all');
  const [followUpsSentCount, setFollowUpsSentCount] = useState(12);
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [isSimulateOpen, setIsSimulateOpen] = useState(false);
  const [isSimulatingLead, setIsSimulatingLead] = useState(false);
  const [isCsvLoading, setIsCsvLoading] = useState(false);
  const [isSendingFollowUp, setIsSendingFollowUp] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const selectedLead = leads.find((l) => l.id === selectedLeadId) || null;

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
        `Scored ${scoredLead.name} at ${scoredLead.score}/100 (${scoredLead.tier || 'AI'}) and added to pipeline.`,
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

  return (
    <div className="flex min-h-screen bg-background text-on-background">
      <Sidebar activeView={activeView} onSelectView={setActiveView} />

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
          <KpiStrip leads={leads} followUpsSentCount={followUpsSentCount} />

          {activeView === 'analytics' ? (
            <AnalyticsView
              leads={leads}
              followUpsSentCount={followUpsSentCount}
              onSelectLead={(lead) => setSelectedLeadId(lead.id)}
            />
          ) : (
            <LeadTable
              leads={leads}
              currentFilter={currentFilter}
              onFilterChange={setCurrentFilter}
              onSelectLead={(lead) => setSelectedLeadId(lead.id)}
              selectedLeadId={selectedLeadId}
            />
          )}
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
