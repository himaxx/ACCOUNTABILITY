import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Methodology — How We Document & Verify',
  description: 'Our methodology for documenting examination failures, verifying claims, counting affected candidates, and handling disputed information.',
};

export default function MethodologyPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint mb-3">
            Transparency
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            Methodology
          </h1>
          <p className="mt-4 text-base text-ink-muted max-w-2xl leading-relaxed">
            How this platform documents, verifies, and presents evidence. Every
            methodological decision is explained here so readers can evaluate
            our work independently.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">

          {/* What counts as a paper leak */}
          <div>
            <h2 className="font-display text-xl font-bold text-ink mb-4">What Counts as a Paper Leak?</h2>
            <div className="evidence-card" data-status="verified">
              <p className="text-sm text-ink-muted leading-relaxed">
                We document an incident as a &ldquo;paper leak&rdquo; when there is credible evidence
                that examination questions or answers were made available to some candidates
                before or during the scheduled examination, through unauthorized means. This includes
                physical theft, digital distribution, electronic transmission, and insider compromise.
              </p>
              <p className="text-sm text-ink-muted leading-relaxed mt-3">
                We distinguish between <strong>confirmed leaks</strong> (verified by investigation
                agencies, courts, or exam bodies), <strong>alleged leaks</strong> (reported but
                not yet confirmed), and <strong>hoaxes</strong> (claims later disproven).
              </p>
            </div>
          </div>

          {/* Counting students */}
          <div>
            <h2 className="font-display text-xl font-bold text-ink mb-4">How We Count &ldquo;Students Affected&rdquo;</h2>
            <div className="evidence-card" data-status="verified">
              <p className="text-sm text-ink-muted leading-relaxed">
                &ldquo;Candidates affected&rdquo; refers to the total number of <strong>registered
                candidates</strong> for an examination where a documented paper leak, cancellation,
                or major irregularity occurred. This is the broadest reasonable measure because all
                registered candidates are affected when an exam is compromised — whether through
                cancellation, re-examination, delayed results, or loss of faith in the process.
              </p>
              <p className="text-sm text-ink-muted leading-relaxed mt-3">
                <strong>Important limitations:</strong>
              </p>
              <ul className="text-sm text-ink-muted leading-relaxed mt-2 space-y-1 list-disc list-inside">
                <li>Registered candidates may exceed actual test-takers</li>
                <li>Some candidates may appear in multiple compromised exams</li>
                <li>Not all registered candidates may be equally affected</li>
                <li>Numbers marked &ldquo;approximate&rdquo; come from news reports and may vary by source</li>
              </ul>
              <p className="text-sm text-ink-muted leading-relaxed mt-3">
                We never present aggregate candidate totals as &ldquo;unique individuals affected.&rdquo;
              </p>
            </div>
          </div>

          {/* Verification System */}
          <div>
            <h2 className="font-display text-xl font-bold text-ink mb-4">Verification System</h2>
            <div className="space-y-3">
              {[
                { status: '✓ VERIFIED', color: 'verified', desc: 'Claim confirmed by primary sources (court records, official notifications, government statements) or multiple independent high-quality news reports.' },
                { status: '◐ PARTIALLY VERIFIED', color: 'disputed', desc: 'Some elements confirmed, but significant details require additional sourcing. Or: reported by credible publications but not yet confirmed by primary sources.' },
                { status: '⚠ DISPUTED', color: 'disputed', desc: 'Conflicting information from credible sources. Both sides of the dispute are presented.' },
                { status: '⊘ ALLEGATION', color: 'allegation', desc: 'A claim made by an identifiable party (police, government, accused, students) but not independently verified. Clearly attributed to the claimant.' },
                { status: '◌ UNDER INVESTIGATION', color: 'investigation', desc: 'An active investigation exists. Outcome is pending.' },
                { status: '✕ FALSE / DEBUNKED', color: 'alert', desc: 'Claim has been credibly disproven. Original claim and debunking evidence are both documented.' },
                { status: '? UNVERIFIED', color: 'unverified', desc: 'Claim appears in the research document but underlying source has not yet been independently reviewed.' },
              ].map((item) => (
                <div key={item.status} className="bg-white border border-parchment p-4 flex gap-4 items-start">
                  <span className={`text-sm font-mono-data font-bold shrink-0 text-${item.color}`}>
                    {item.status.split(' ')[0]}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.status}</p>
                    <p className="text-xs text-ink-muted mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Source Hierarchy */}
          <div>
            <h2 className="font-display text-xl font-bold text-ink mb-4">Source Hierarchy</h2>
            <div className="space-y-4">
              {[
                {
                  level: 'Level 1 — Primary',
                  sources: 'Supreme Court / High Court judgments, government notifications, Parliament records, CAG reports, CBI releases, police FIR/chargesheet information, NTA / examination body notifications, Ministry releases, PIB releases, official committee reports.',
                },
                {
                  level: 'Level 2 — High-Quality Journalism',
                  sources: 'The Hindu, Indian Express, Reuters, PTI, BBC, NDTV, Hindustan Times, Times of India, and other established publications with editorial standards.',
                },
                {
                  level: 'Level 3 — Research',
                  sources: 'PRS Legislative Research, Drishti IAS analysis, academic studies, credible policy organizations, recognized research institutions, Supreme Court Observer.',
                },
                {
                  level: 'Level 4 — Secondary',
                  sources: 'Other news organizations, specialist education publications (Careers360, India.com), Wikipedia (for overview context, not as primary source). Social media is treated as evidence of public statements, not independent confirmation of underlying claims.',
                },
              ].map((item) => (
                <div key={item.level} className="bg-white border border-parchment p-4">
                  <h3 className="text-sm font-semibold text-ink">{item.level}</h3>
                  <p className="text-xs text-ink-muted mt-1 leading-relaxed">{item.sources}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Arrests and Convictions */}
          <div>
            <h2 className="font-display text-xl font-bold text-ink mb-4">Counting Arrests and Convictions</h2>
            <div className="evidence-card" data-status="verified">
              <p className="text-sm text-ink-muted leading-relaxed">
                <strong>Arrests:</strong> Aggregate arrest counts come from news reports of investigating
                agencies (STF, CBI, police). Where reports give a range or say &ldquo;X+&rdquo;,
                we use the lower bound with a &ldquo;+&rdquo; qualifier.
              </p>
              <p className="text-sm text-ink-muted leading-relaxed mt-3">
                <strong>Convictions:</strong> We count only final court convictions. An arrested or
                chargesheeted individual is NOT counted as convicted. The distinction between
                accused, arrested, chargesheeted, convicted, and acquitted is maintained throughout.
              </p>
              <p className="text-sm text-ink-muted leading-relaxed mt-3">
                <strong>Important:</strong> An accused person described in this database as
                &ldquo;arrested&rdquo; should not be presumed guilty. Only a final court verdict
                establishes criminal liability.
              </p>
            </div>
          </div>

          {/* Government Tenure */}
          <div>
            <h2 className="font-display text-xl font-bold text-ink mb-4">How Government Tenure Is Assigned</h2>
            <div className="evidence-card" data-status="verified">
              <p className="text-sm text-ink-muted leading-relaxed">
                When we say an incident &ldquo;occurred during Government X&apos;s tenure,&rdquo;
                we mean the examination was conducted or the leak was discovered while that
                government was in office. <strong>This is a statement of temporal overlap, not
                an assertion of causation.</strong>
              </p>
              <p className="text-sm text-ink-muted leading-relaxed mt-3">
                We distinguish between:
              </p>
              <ul className="text-sm text-ink-muted leading-relaxed mt-2 space-y-1 list-disc list-inside">
                <li><strong>Political accountability:</strong> Responsibility for policy decisions and oversight of institutions</li>
                <li><strong>Administrative accountability:</strong> Responsibility for implementation and operations</li>
                <li><strong>Institutional responsibility:</strong> The conducting body&apos;s duty to secure its examinations</li>
                <li><strong>Criminal allegation:</strong> Specific accusation of illegal conduct by an identifiable person</li>
                <li><strong>Criminal liability:</strong> Guilt established by a court of law</li>
              </ul>
              <p className="text-sm text-ink-muted leading-relaxed mt-3">
                These categories are <strong>not interchangeable</strong>.
              </p>
            </div>
          </div>

          {/* Corrections Policy */}
          <div>
            <h2 className="font-display text-xl font-bold text-ink mb-4">Corrections Policy</h2>
            <div className="evidence-card" data-status="verified">
              <p className="text-sm text-ink-muted leading-relaxed">
                Every material correction is published transparently. We do not silently
                rewrite significant factual errors. Each correction includes the original claim,
                the corrected information, the reason for correction, and the source.
              </p>
              <p className="text-sm text-ink-muted leading-relaxed mt-3">
                If you find an error in this database, please contact us with the specific
                claim and your evidence for correction.
              </p>
            </div>
          </div>

          {/* Last Updated */}
          <div className="text-center pt-8 border-t border-parchment">
            <p className="text-xs text-ink-faint">
              Methodology last updated: July 2026
            </p>
            <p className="text-xs text-ink-faint mt-1">
              Database contains {24} documented incidents spanning 2008–2026.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
