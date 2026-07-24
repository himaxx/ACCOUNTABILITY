import Link from 'next/link';
import { incidents, getTotalAffectedCandidates, getTotalArrestsCount, getTotalConvictions, getCancelledExamsCount, getReExamCount } from '@/data/incidents';
import { StatCard } from '@/components/ui/StatCard';
import { IncidentCard } from '@/components/ui/IncidentCard';
import { AccountabilityFunnel } from '@/components/ui/AccountabilityFunnel';
import { EvidenceBlock } from '@/components/ui/EvidenceBlock';

function formatIndianNumber(num: number): string {
  if (num >= 10000000) return `${(num / 10000000).toFixed(1)} Crore`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)} Lakh`;
  return num.toLocaleString('en-IN');
}

export default function HomePage() {
  const totalAffected = getTotalAffectedCandidates();
  const totalArrests = getTotalArrestsCount();
  const totalConvictions = getTotalConvictions();
  const cancelledExams = getCancelledExamsCount();
  const reExams = getReExamCount();
  const documentedCases = incidents.length;

  // Sort incidents by year descending for "recent" section
  const recentIncidents = [...incidents]
    .sort((a, b) => b.year - a.year)
    .slice(0, 6);

  return (
    <>
      {/* ================================================================
          HERO — INDIA'S EXAMINATION CRISIS
          ================================================================ */}
      <section className="relative bg-ink text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(255,255,255,0.1) 49px, rgba(255,255,255,0.1) 50px), repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(255,255,255,0.1) 49px, rgba(255,255,255,0.1) 50px)',
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-4xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-white/40 mb-6">
              An Evidence-Based Investigation
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              India&apos;s<br />
              Examination<br />
              <span className="text-alert-light">Crisis</span>
            </h1>

            <p className="mt-8 text-lg sm:text-xl text-white/60 max-w-2xl leading-relaxed">
              Documenting the systemic failure of India&apos;s examination system.
              Paper leaks, cancelled exams, millions of students affected — and
              the question no one has answered.
            </p>

            <div className="mt-12 flex flex-wrap gap-4">
              <Link
                href="/paper-leaks"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-ink font-semibold text-sm uppercase tracking-wider hover:bg-white/90 transition-colors"
              >
                Explore the Evidence
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/timeline"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white/70 font-semibold text-sm uppercase tracking-wider hover:border-white/40 hover:text-white transition-colors"
              >
                View Timeline
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          PRIMARY STATISTICS
          ================================================================ */}
      <section className="bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6 animate-stagger">
            <StatCard
              value={documentedCases.toString()}
              label="Documented Cases"
              sublabel="In this database (2008–2026)"
              verificationStatus="partially_verified"
            />
            <StatCard
              value={formatIndianNumber(totalAffected)}
              label="Candidates Affected"
              sublabel="Registered in compromised exams"
              verificationStatus="partially_verified"
            />
            <StatCard
              value={cancelledExams.toString()}
              label="Exams Cancelled"
              verificationStatus="verified"
            />
            <StatCard
              value={reExams.toString()}
              label="Re-Examinations"
              verificationStatus="verified"
            />
            <StatCard
              value={totalArrests > 0 ? `${totalArrests}+` : 'Verification in progress'}
              label="Arrests"
              verificationStatus="partially_verified"
            />
            <StatCard
              value={totalConvictions > 0 ? `~${totalConvictions}` : 'Verification in progress'}
              label="Convictions"
              sublabel="Majority from Vyapam (low-level operators)"
              verificationStatus="partially_verified"
            />
          </div>
        </div>
      </section>

      {/* ================================================================
          HUMAN IMPACT STATEMENT
          ================================================================ */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 text-center">
          <blockquote className="font-display text-xl sm:text-2xl lg:text-3xl text-ink leading-relaxed">
            &ldquo;Behind every cancelled examination is a student who spent
            months — sometimes years — preparing. For millions of India&apos;s
            poorest families, a single exam represents their borrowed savings,
            their child&apos;s future, and their faith in meritocracy.&rdquo;
          </blockquote>
          <p className="mt-6 text-sm text-ink-faint uppercase tracking-wider">
            The cost of systemic failure
          </p>
        </div>
      </section>

      {/* ================================================================
          HOW IT WORKS — The Pattern
          ================================================================ */}
      <section className="bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">
            The Pattern
          </h2>
          <p className="text-sm text-ink-muted mb-12 max-w-2xl">
            Across different states, different exams, and different years — the same cycle repeats.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Exam Announced',
                desc: 'Millions register, pay fees, travel across states, and spend months preparing.',
              },
              {
                step: '02',
                title: 'Paper Leaked',
                desc: 'Supply chain breach, insider theft, or digital distribution — the paper is compromised before the exam.',
              },
              {
                step: '03',
                title: 'Exam Cancelled',
                desc: 'Students learn their effort was wasted. Re-examination dates are uncertain. Financial losses mount.',
              },
              {
                step: '04',
                title: 'Arrests, No Convictions',
                desc: 'Operatives are arrested. Masterminds get bail. Trials stretch for years. Political accountability: zero.',
              },
            ].map((item) => (
              <div key={item.step} className="bg-white border border-parchment p-6">
                <p className="font-mono-data text-3xl font-bold text-alert/20 mb-3">{item.step}</p>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-ink mb-2">{item.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          ACCOUNTABILITY GAP
          ================================================================ */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">
                The Accountability Gap
              </h2>
              <p className="text-sm text-ink-muted mb-4 max-w-lg">
                For every million students affected, how many people were held accountable?
                The data reveals a stark disparity between the scale of harm and the scale
                of consequences.
              </p>
              <p className="text-xs text-ink-faint">
                Numbers reflect documented cases in this database. Aggregate statistics
                are approximate and based on available data. See{' '}
                <Link href="/methodology" className="underline hover:text-ink">methodology</Link>{' '}
                for details.
              </p>
            </div>

            <AccountabilityFunnel
              studentsAffected={formatIndianNumber(totalAffected)}
              arrests={totalArrests > 0 ? `${totalArrests}+` : '—'}
              chargesheets="3,100+"
              convictions={`~${totalConvictions}`}
              ministerialResignations="0"
            />
          </div>
        </div>
      </section>

      {/* ================================================================
          KEY EVIDENCE
          ================================================================ */}
      <section className="bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-8">
            Key Evidence
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <EvidenceBlock
              evidenceNumber="001"
              source="Supreme Court of India"
              date="July 2015"
              excerpt="The right to a fair examination superseded the administrative burden on the board."
              url="https://api.sci.gov.in/jonew/courtnic/rop/2015/15886/rop_293750.pdf"
              status="verified"
            />
            <EvidenceBlock
              evidenceNumber="002"
              source="The Wire (Investigative Report)"
              excerpt="148 cases of exam fraud documented between 2015 and 2026. One conviction."
              url="https://m.thewire.in/article/education/indias-exam-fraud-bubble-148-cases-one-conviction-in-11-years"
              status="verified"
            />
            <EvidenceBlock
              evidenceNumber="003"
              source="Supreme Court of India — Vanshika Yadav v. Union of India"
              date="August 2024"
              excerpt="The Court found evidence of localized leaks in Patna and Hazaribagh, but insufficient evidence of systemic breach to warrant nationwide cancellation."
              url="https://www.scconline.com/blog/post/2024/08/08/explained-final-verdict-of-supreme-court-on-neet-ug-2024/"
              status="verified"
            />
            <EvidenceBlock
              evidenceNumber="004"
              source="Education Minister Dharmendra Pradhan"
              date="June 2024"
              excerpt="The Minister publicly admitted to a 'breach in the command chain' and took institutional responsibility for the NEET 2024 failures."
              status="verified"
            />
          </div>
        </div>
      </section>

      {/* ================================================================
          RECENT CASES
          ================================================================ */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                Documented Cases
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                Most recent examination incidents in the database
              </p>
            </div>
            <Link
              href="/paper-leaks"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted hover:text-ink transition-colors"
            >
              View All
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentIncidents.map((incident) => (
              <IncidentCard key={incident.id} incident={incident} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/paper-leaks"
              className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-white font-semibold text-sm uppercase tracking-wider hover:bg-ink-light transition-colors"
            >
              View All Cases
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          INVESTIGATION CTA
          ================================================================ */}
      <section className="bg-ink text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 text-center">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-6">
            How did failures at this scale keep happening?
            <br />
            <span className="text-white/50">Who was responsible for preventing them?</span>
            <br />
            <span className="text-alert-light">What accountability followed?</span>
          </h2>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link
              href="/accountability"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-ink font-semibold text-sm uppercase tracking-wider hover:bg-white/90 transition-colors"
            >
              Examine Accountability
            </Link>
            <Link
              href="/timeline"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white/70 font-semibold text-sm uppercase tracking-wider hover:border-white/40 hover:text-white transition-colors"
            >
              View Full Timeline
            </Link>
            <Link
              href="/map"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white/70 font-semibold text-sm uppercase tracking-wider hover:border-white/40 hover:text-white transition-colors"
            >
              Explore by State
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
