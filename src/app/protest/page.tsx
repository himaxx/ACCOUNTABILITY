import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Protest — CJP & Student Movement',
  description: 'Documentation of student protests demanding accountability for examination failures, including the Cockroach Janta Party (CJP) movement and demands for the Education Minister\'s resignation.',
};

export default function ProtestPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-ink text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-4">
            Student Movement
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            The Protest
          </h1>
          <p className="mt-6 text-base text-white/50 max-w-2xl leading-relaxed">
            Students are on the streets demanding accountability. This section documents
            the current protest movement, its demands, and the evidence behind them.
          </p>
        </div>
      </section>

      {/* CJP Section */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-6">
            What Is Happening?
          </h2>
          <div className="evidence-card" data-status="under_investigation">
            <p className="text-[10px] font-bold tracking-widest text-ink-faint uppercase mb-2">
              Developing Story — Claims Require Independent Verification
            </p>
            <p className="text-sm text-ink-muted leading-relaxed">
              The <strong>Cockroach Janta Party (CJP)</strong> is a student-led protest movement
              that has organized demonstrations in connection with India&apos;s examination crisis.
              The movement gained national attention following the NEET-UG 2026 paper leak.
            </p>
          </div>
        </div>
      </section>

      {/* Demands */}
      <section className="bg-ivory border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-6">
            What Are Their Demands?
          </h2>
          <div className="bg-white border border-parchment p-6 mb-4">
            <p className="text-xs font-bold tracking-widest text-ink-faint uppercase mb-2">
              CJP&apos;s Stated Primary Demand
            </p>
            <p className="font-display text-lg sm:text-xl font-bold text-ink">
              Resignation of Union Education Minister Dharmendra Pradhan
            </p>
            <p className="text-xs text-ink-faint mt-2 italic">
              This is CJP&apos;s stated demand and is presented as such. It is not
              this platform&apos;s editorial position.
            </p>
          </div>
        </div>
      </section>

      {/* Why Dharmendra Pradhan */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">
            Why Dharmendra Pradhan?
          </h2>
          <p className="text-xs text-ink-faint mb-8">
            The following are the protesters&apos; stated reasons. Each claim is separately
            evaluated against available evidence.
          </p>

          <div className="space-y-6">
            {/* Claim 1 */}
            <div className="bg-ivory border border-parchment p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-sm font-semibold text-ink">
                  Claim: Multiple examination failures occurred under his tenure as Education Minister
                </h3>
                <span className="text-[10px] px-2 py-0.5 font-semibold tracking-wider uppercase bg-verified-bg text-verified border border-verified/20 shrink-0">
                  ✓ Verified
                </span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                <strong>Evidence:</strong> Dharmendra Pradhan has served as Union Education Minister since
                July 2021. During his tenure, multiple major examination incidents have occurred,
                including JEE Main 2021, NEET-UG 2024, UGC-NET 2024, CSIR-UGC-NET 2024,
                CLAT 2026, and NEET-UG 2026.
              </p>
              <p className="text-sm text-ink-muted leading-relaxed mt-2">
                <strong>Context:</strong> Being in office during an incident establishes temporal overlap
                and institutional oversight responsibility. It does not, by itself, establish personal
                responsibility for the criminal conduct that caused the leak.
              </p>
            </div>

            {/* Claim 2 */}
            <div className="bg-ivory border border-parchment p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-sm font-semibold text-ink">
                  Claim: The Minister admitted to a &ldquo;breach in the command chain&rdquo; but did not resign
                </h3>
                <span className="text-[10px] px-2 py-0.5 font-semibold tracking-wider uppercase bg-verified-bg text-verified border border-verified/20 shrink-0">
                  ✓ Verified
                </span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                <strong>Evidence:</strong> Following NEET-UG 2024, Dharmendra Pradhan publicly
                acknowledged a &ldquo;breach in the command chain&rdquo; and took &ldquo;institutional
                responsibility.&rdquo; He did not resign.
              </p>
            </div>

            {/* Claim 3 */}
            <div className="bg-ivory border border-parchment p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-sm font-semibold text-ink">
                  Claim: The Radhakrishnan Committee&apos;s recommendations were not adequately implemented before NEET 2026
                </h3>
                <span className="text-[10px] px-2 py-0.5 font-semibold tracking-wider uppercase bg-disputed-bg text-disputed border border-disputed/20 shrink-0">
                  ⚠ Disputed
                </span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                <strong>Evidence:</strong> The Supreme Court mandated a High-Level Committee under
                Dr. K. Radhakrishnan in 2024 to overhaul NTA. The NEET-UG 2026 leak suggests
                implementation gaps, but the extent of implementation requires independent assessment.
              </p>
              <p className="text-sm text-ink-muted leading-relaxed mt-2">
                <strong>Government position:</strong> This requires documentation. The government&apos;s
                response to this specific claim is being researched.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Government Response */}
      <section className="bg-ivory border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-6">
            What the Government Says
          </h2>
          <div className="evidence-card" data-status="under_investigation">
            <p className="text-[10px] font-bold tracking-widest text-ink-faint uppercase mb-2">
              Government&apos;s Response — Awaiting Detailed Documentation
            </p>
            <p className="text-sm text-ink-muted leading-relaxed">
              The central government has enacted the Public Examinations (Prevention of Unfair
              Means) Act, 2024. It has mandated CBI investigation of NEET 2024 and 2026.
              The NTA has been directed to implement structural reforms. Full government
              response to the specific demand for the Education Minister&apos;s resignation
              is being documented.
            </p>
          </div>
        </div>
      </section>

      {/* Events Timeline */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">
            Timeline of Events
          </h2>
          <p className="text-xs text-ink-faint mb-8">
            Key dates in the protest movement. Event details require independent verification.
          </p>

          <div className="relative pl-10">
            <div className="timeline-line" />
            <div className="space-y-8">
              {[
                { date: 'May 3, 2026', label: 'NEET-UG 2026 conducted', description: 'Approximately 22.75 lakh students appear for the exam.' },
                { date: 'May 10–12, 2026', label: 'Leak evidence surfaces', description: '"Guess Paper" with 140 matching questions identified. NTA cancels exam on May 12.' },
                { date: 'May–June 2026', label: 'Student protests escalate', description: 'Protests reported across multiple cities demanding accountability.' },
                { date: 'June 21, 2026', label: 'Re-examination scheduled', description: 'NTA conducts NEET-UG 2026 re-examination.' },
                { date: 'July 20, 2026', label: '"Sansad Chalo" march', description: 'CJP organizes march. Reports of student-police clashes at Jantar Mantar. Crowd size estimates vary.' },
              ].map((event, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute left-[-2.15rem]">
                    <div className={`timeline-dot ${idx === 4 ? 'active' : ''}`} />
                  </div>
                  <div>
                    <p className="text-xs font-mono-data text-ink-faint mb-0.5">{event.date}</p>
                    <h4 className="text-sm font-semibold text-ink">{event.label}</h4>
                    <p className="text-sm text-ink-muted mt-0.5 leading-relaxed">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Note */}
      <section className="bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <p className="text-sm text-ink-muted leading-relaxed">
            This section documents the current student protest movement. CJP&apos;s statements
            and demands are presented as <strong>their statements and demands</strong>, not as this
            platform&apos;s editorial positions. Where CJP makes factual claims, those claims
            are evaluated against available evidence. Where the government has responded to
            specific claims, those responses are given prominent treatment.
          </p>
        </div>
      </section>
    </>
  );
}
