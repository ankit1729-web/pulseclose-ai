import { useEffect, useState } from 'react';
import { ScoreBadge } from './Badges';
import { generateFollowUpDraft } from '../data/leads';

const CHANNELS = ['Email', 'WhatsApp'];
const TONES = ['Professional', 'Friendly', 'Urgent'];

export function LeadFollowUpDrawer({
  lead,
  onClose,
  onApproveAndSend,
  isSending,
}) {
  const [channel, setChannel] = useState('Email');
  const [tone, setTone] = useState('Professional');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (!lead) return;

    if (lead.status === 'Contacted' && lead.sentDraft) {
      setChannel(lead.sentDraft.channel);
      setTone(lead.sentDraft.tone);
      setSubject(lead.sentDraft.subject);
      setBody(lead.sentDraft.body);
      return;
    }

    const initialChannel = 'Email';
    const initialTone = 'Professional';
    const draft = generateFollowUpDraft(lead, initialChannel, initialTone);
    setChannel(initialChannel);
    setTone(initialTone);
    setSubject(draft.subject);
    setBody(draft.body);
    // Re-initialize only when the selected lead changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lead?.id]);

  useEffect(() => {
    if (!lead) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isSending) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lead, isSending, onClose]);

  if (!lead) return null;

  const isContacted = lead.status === 'Contacted';

  const handleChannelChange = (nextChannel) => {
    setChannel(nextChannel);
    const updated = generateFollowUpDraft(lead, nextChannel, tone);
    setSubject(updated.subject);
    setBody(updated.body);
  };

  const handleToneChange = (nextTone) => {
    setTone(nextTone);
    const updated = generateFollowUpDraft(lead, channel, nextTone);
    setSubject(updated.subject);
    setBody(updated.body);
  };

  const reasons = lead.scoreReasons?.length
    ? lead.scoreReasons
    : [
        lead.signal,
        `Deal value estimated at $${lead.value.toLocaleString()}`,
      ];

  return (
    <div aria-modal="true" role="dialog" className="fixed inset-0 z-50">
      <div
        className="fixed inset-0 bg-on-surface/30 backdrop-blur-xs transition-opacity"
        onClick={() => {
          if (!isSending) onClose();
        }}
      />

      <div className="fixed inset-y-0 right-0 max-w-lg w-full bg-surface-container-lowest border-l border-outline-variant shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-outline-variant flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-title-lg font-title-lg text-on-surface">
                {lead.name}
              </h2>
              <ScoreBadge score={lead.score} showOutOfHundred />
            </div>
            <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
              {lead.role} • {lead.company} •{' '}
              <span className="font-semibold text-on-surface tabular-nums">
                ${lead.value.toLocaleString()}
              </span>
            </p>
          </div>

          <button
            type="button"
            aria-label="Close drawer"
            disabled={isSending}
            onClick={onClose}
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Why This Score */}
          <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/80">
            <div className="flex items-center gap-1.5 text-label-md font-label-md text-primary font-semibold">
              <span className="material-symbols-outlined text-[16px]">
                auto_awesome
              </span>
              <span>Why This Score</span>
            </div>
            <ul className="mt-2.5 space-y-1.5 text-body-sm font-body-sm text-on-surface-variant">
              {reasons.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Channel & Tone Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="text-label-md font-label-md text-on-surface-variant mb-1.5">
                Channel
              </div>
              <div className="inline-flex p-1 rounded-xl bg-surface-container-low border border-outline-variant/80">
                {CHANNELS.map((item) => {
                  const active = channel === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleChannelChange(item)}
                      className={
                        active
                          ? 'px-3 py-1 rounded-lg bg-surface-container-lowest text-on-surface shadow-sm text-label-md font-label-md font-semibold transition-all whitespace-nowrap'
                          : 'px-3 py-1 rounded-lg text-on-surface-variant hover:text-on-surface text-label-md font-label-md transition-all whitespace-nowrap'
                      }
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-label-md font-label-md text-on-surface-variant mb-1.5">
                Tone
              </div>
              <div className="inline-flex items-center gap-1.5 flex-wrap">
                {TONES.map((item) => {
                  const active = tone === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleToneChange(item)}
                      className={
                        active
                          ? 'px-3 py-1 rounded-full bg-primary-fixed/70 text-primary text-label-md font-label-md font-semibold transition-colors whitespace-nowrap'
                          : 'px-3 py-1 rounded-full border border-outline-variant text-on-surface-variant hover:bg-surface-container-low text-label-md font-label-md transition-colors whitespace-nowrap'
                      }
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Subject Line (Email only) */}
          {channel === 'Email' && (
            <div>
              <label
                htmlFor="drawer-email-subject"
                className="block text-label-md font-label-md text-on-surface-variant mb-1.5"
              >
                Subject Line
              </label>
              <input
                id="drawer-email-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full h-9 px-3 rounded-xl border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          )}

          {/* Follow-Up Message */}
          <div>
            <div className="flex items-center justify-between mb-1.5 gap-2">
              <label
                htmlFor="drawer-message-body"
                className="block text-label-md font-label-md text-on-surface-variant"
              >
                {channel === 'WhatsApp' ? 'WhatsApp Message' : 'Follow-Up Message'}
              </label>
              <span className="inline-flex items-center gap-1 text-label-sm font-label-sm text-primary font-medium whitespace-nowrap">
                <span className="material-symbols-outlined text-[14px]">
                  auto_awesome
                </span>
                <span>
                  {lead.drafts ? 'AI-generated' : 'AI-personalized'} • {channel} •{' '}
                  {tone}
                </span>
              </span>
            </div>
            <textarea
              id="drawer-message-body"
              rows={channel === 'WhatsApp' ? 6 : 8}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 leading-relaxed"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-outline-variant bg-surface-container-low/50 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={isSending}
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low text-label-lg font-label-lg transition-colors whitespace-nowrap disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isContacted || isSending}
            onClick={() =>
              onApproveAndSend(lead.id, { channel, tone, subject, body })
            }
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-container text-on-primary text-label-lg font-label-lg transition-all shadow-sm whitespace-nowrap ${
              isContacted
                ? 'opacity-60 cursor-not-allowed'
                : isSending
                  ? 'opacity-80 cursor-wait'
                  : 'hover:bg-primary active:scale-[0.98]'
            }`}
          >
            {isSending ? (
              <svg
                className="animate-spin h-4 w-4 text-on-primary shrink-0"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
            ) : (
              <span className="material-symbols-outlined text-[18px]">
                {isContacted ? 'check_circle' : 'send'}
              </span>
            )}
            <span>
              {isContacted
                ? 'Already Contacted'
                : isSending
                  ? 'Sending...'
                  : 'Approve & Send Follow-Up'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
