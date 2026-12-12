async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export function CampaignsView({
  leads,
  campaign,
  isGenerating,
  onGenerateCampaign,
  onShowToast,
}) {
  const totalPipeline = leads.reduce((sum, l) => sum + l.value, 0);
  const stalledCount = leads.filter(
    (l) => l.atRisk && l.status !== 'Contacted'
  ).length;

  const handleCopy = async (text, label) => {
    try {
      await copyToClipboard(text);
      onShowToast(`Copied ${label} to clipboard.`, 'success');
    } catch {
      onShowToast(`Could not copy ${label}.`, 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Clean Header Bar */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-headline-sm font-headline-sm text-on-surface">
              Objection-to-Campaign Engine
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-fixed/70 text-primary text-label-md font-label-md font-semibold whitespace-nowrap">
              <span className="material-symbols-outlined text-[14px]">
                auto_awesome
              </span>
              <span>Gemini AI</span>
            </span>
          </div>
          <p className="text-body-md font-body-md text-on-surface-variant">
            Detects recurring blockers across{' '}
            <span className="font-semibold text-on-surface tabular-nums">
              {leads.length} leads
            </span>{' '}
            (
            <span className="font-semibold text-on-surface tabular-nums">
              ${totalPipeline.toLocaleString()}
            </span>{' '}
            pipeline,{' '}
            <span className="font-semibold text-on-tertiary-fixed-variant tabular-nums">
              {stalledCount} stalled
            </span>
            ) and builds a targeted recovery campaign.
          </p>
        </div>

        <button
          type="button"
          disabled={isGenerating}
          onClick={onGenerateCampaign}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-container text-on-primary text-label-lg font-label-lg shadow-sm transition-all whitespace-nowrap shrink-0 ${
            isGenerating
              ? 'opacity-85 cursor-wait'
              : 'hover:bg-primary active:scale-[0.98]'
          }`}
        >
          {isGenerating ? (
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
              campaign
            </span>
          )}
          <span>
            {isGenerating
              ? 'Scanning pipeline objections & generating campaign...'
              : 'Generate Recovery Campaign from Live Pipeline'}
          </span>
        </button>
      </section>

      {/* Empty / Loading Placeholder when no campaign has been generated yet */}
      {!campaign && (
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 sm:p-10 text-center">
          <div className="mx-auto w-12 h-12 rounded-xl bg-primary-fixed/70 text-primary flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-[24px]">
              {isGenerating ? 'sync' : 'hub'}
            </span>
          </div>
          <h3 className="text-title-md font-title-md text-on-surface">
            {isGenerating
              ? 'Scanning pipeline objections & generating campaign...'
              : 'Turn Stalled Deal Signals Into a Recovery Campaign'}
          </h3>
          <p className="mt-1.5 max-w-xl mx-auto text-body-md font-body-md text-on-surface-variant">
            {isGenerating
              ? 'Analyzing deal signals, scoring reasons, and stalled accounts via Gemini AI.'
              : 'Click "Generate Recovery Campaign from Live Pipeline" to synthesize top blockers, a LinkedIn retargeting ad, an enablement asset, and a 3-day social recovery sequence.'}
          </p>
        </section>
      )}

      {/* Generated Campaign Layout */}
      {campaign && (
        <div className="space-y-6">
          {/* Active Campaign Summary Banner */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">
                Active Recovery Campaign
              </div>
              <h3 className="text-title-lg font-title-lg text-on-surface mt-0.5">
                {campaign.campaignName}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed/70 text-primary text-label-md font-label-md font-semibold self-start sm:self-center whitespace-nowrap">
              <span className="material-symbols-outlined text-[15px]">
                target
              </span>
              <span>{campaign.targetSegment}</span>
            </span>
          </section>

          {/* Section A: Detected Pipeline Blockers */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-title-md font-title-md text-on-surface">
                Detected Pipeline Blockers
              </h3>
              <span className="text-body-sm font-body-sm text-on-surface-variant">
                Ranked by revenue impact
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(campaign.topObjections || []).map((item, idx) => (
                <div
                  key={idx}
                  className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors hover:border-outline"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface-variant text-label-md font-label-md font-semibold tabular-nums whitespace-nowrap">
                        Blocker #{idx + 1}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container text-label-md font-label-md font-semibold tabular-nums whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-error shrink-0" />
                        <span>
                          ${Number(item.revenueAtRisk || 0).toLocaleString()} at
                          risk
                        </span>
                      </span>
                    </div>

                    <h4 className="text-title-sm font-title-sm text-on-surface">
                      {item.objection}
                    </h4>
                    <p className="mt-1.5 text-body-sm font-body-sm text-on-surface-variant leading-relaxed">
                      {item.insight}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-outline-variant/60 flex items-center justify-between text-label-md font-label-md">
                    <span className="text-on-surface-variant">
                      Affected Pipeline
                    </span>
                    <span className="text-on-surface font-semibold tabular-nums whitespace-nowrap">
                      {item.affectedCount}{' '}
                      {item.affectedCount === 1 ? 'lead' : 'leads'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section B: Two-Column Grid — LinkedIn Ad + Recommended Content Asset */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* LinkedIn Retargeting Ad Preview Card */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary-fixed/80 text-primary">
                      <span className="material-symbols-outlined text-[18px]">
                        ads_click
                      </span>
                    </span>
                    <h3 className="text-title-md font-title-md text-on-surface">
                      LinkedIn Retargeting Ad
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `${campaign.linkedinAd?.headline || ''}\n\n${
                          campaign.linkedinAd?.body || ''
                        }\n\nCTA: ${campaign.linkedinAd?.cta || ''}`,
                        'LinkedIn Ad'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low text-on-surface text-label-md font-label-md font-medium transition-all active:scale-[0.98] whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[15px]">
                      content_copy
                    </span>
                    <span>Copy Ad</span>
                  </button>
                </div>

                {/* Sponsored Post Preview Shell */}
                <div className="rounded-xl bg-surface-container-low border border-outline-variant/80 p-4 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                      <span
                        className="material-symbols-outlined text-[16px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        bolt
                      </span>
                    </div>
                    <div>
                      <div className="text-title-sm font-title-sm text-on-surface leading-tight">
                        PulseClose AI
                      </div>
                      <div className="text-label-sm font-label-sm text-on-surface-variant">
                        Promoted • B2B Revenue Intelligence
                      </div>
                    </div>
                  </div>

                  <p className="text-body-md font-body-md text-on-surface whitespace-pre-line leading-relaxed">
                    {campaign.linkedinAd?.body}
                  </p>

                  <div className="rounded-lg bg-surface-container-lowest border border-outline-variant p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="text-title-sm font-title-sm text-on-surface">
                      {campaign.linkedinAd?.headline}
                    </div>
                    <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-label-md font-label-md font-semibold whitespace-nowrap shrink-0">
                      {campaign.linkedinAd?.cta}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended Content Asset Card */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-secondary-container text-on-secondary-container">
                      <span className="material-symbols-outlined text-[18px]">
                        description
                      </span>
                    </span>
                    <h3 className="text-title-md font-title-md text-on-surface">
                      Recommended Content Asset
                    </h3>
                  </div>

                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container/60 text-on-secondary-container text-label-md font-label-md font-semibold whitespace-nowrap">
                    {campaign.contentAsset?.format}
                  </span>
                </div>

                <h4 className="text-title-lg font-title-lg text-on-surface">
                  {campaign.contentAsset?.title}
                </h4>

                <div className="mt-4 p-4 rounded-xl bg-surface-container-low border border-outline-variant/80">
                  <div className="text-label-md font-label-md text-primary font-semibold mb-2.5">
                    Core Enablement Takeaways
                  </div>
                  <ul className="space-y-2.5">
                    {(campaign.contentAsset?.keyPoints || []).map(
                      (point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface-variant"
                        >
                          <span className="w-5 h-5 rounded-full bg-primary-fixed/80 text-primary text-label-sm font-label-sm font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                            {idx + 1}
                          </span>
                          <span>{point}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `${campaign.contentAsset?.title || ''} (${
                        campaign.contentAsset?.format || ''
                      })\n\n${(campaign.contentAsset?.keyPoints || [])
                        .map((p, i) => `${i + 1}. ${p}`)
                        .join('\n')}`,
                      'Content Asset brief'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low text-on-surface text-label-md font-label-md font-medium transition-all active:scale-[0.98] whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[15px]">
                    content_copy
                  </span>
                  <span>Copy Asset Brief</span>
                </button>
              </div>
            </div>
          </section>

          {/* Section C: 3-Day Social Recovery Sequence */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-title-md font-title-md text-on-surface">
                3-Day Social Recovery Sequence
              </h3>
              <span className="text-body-sm font-body-sm text-on-surface-variant">
                Multi-touch executive &amp; founder posts
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(campaign.socialSequence || []).map((post, idx) => (
                <div
                  key={idx}
                  className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors hover:border-outline"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-fixed/70 text-primary text-label-md font-label-md font-semibold whitespace-nowrap">
                          {post.day}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface-variant text-label-md font-label-md whitespace-nowrap">
                          {post.platform}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            `${post.hook}\n\n${post.postCopy}`,
                            `${post.day} post`
                          )
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low text-on-surface text-label-md font-label-md transition-all active:scale-[0.98] whitespace-nowrap"
                      >
                        <span className="material-symbols-outlined text-[14px]">
                          content_copy
                        </span>
                        <span>Copy</span>
                      </button>
                    </div>

                    <div className="text-title-sm font-title-sm text-on-surface">
                      {post.hook}
                    </div>
                    <p className="text-body-sm font-body-sm text-on-surface-variant whitespace-pre-line leading-relaxed">
                      {post.postCopy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
