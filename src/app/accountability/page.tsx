import { Metadata } from 'next';
import Link from 'next/link';
import { incidents, getTotalAffectedCandidates, getTotalArrestsCount, getTotalConvictions } from '@/data/incidents';
import { AccountabilityFunnel } from '@/components/ui/AccountabilityFunnel';
import { StatCard } from '@/components/ui/StatCard';

export const metadata: Metadata = {
  title: 'Accountability — Who Is Responsible?',
  description: 'Analyzing the accountability gap in India\'s examination crisis. Students affected vs arrests vs convictions vs political consequences.',
};

function formatIndianNumber(num: number): string {
  if (num >= 10000000) return `${(num / 10000000).toFixed(1)} Crore`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)} Lakh`;
  return num.toLocaleString('en-IN');
}

export default function AccountabilityPage() {
  const totalAffected = getTotalAffectedCandidates();
  const totalArrests = getTotalArrestsCount();
  const totalConvictions = getTotalConvictions();

  // Education ministers during incidents
  const ministers = [
    {
      name: 'Smriti Irani',
      tenure: '2014–2016',
      incidentsCount: incidents.filter(i => i.educationMinister === 'Smriti Irani').length,
      totalAffected: incidents.filter(i => i.educationMinister === 'Smriti Irani')
        .reduce((sum, i) => sum + (i.registeredCandidates || 0), 0),
    },
    {
      name: 'Prakash Javadekar',
      tenure: '2016–2021',
      incidentsCount: incidents.filter(i => i.educationMinister === 'Prakash Javadekar').length,
      totalAffected: incidents.filter(i => i.educationMinister === 'Prakash Javadekar')
        .reduce((sum, i) => sum + (i.registeredCandidates || 0), 0),
    },
    {
      name: 'Dharmendra Pradhan',
      tenure: '2021–present',
      incidentsCount: incidents.filter(i => i.educationMinister === 'Dharmendra Pradhan').length,
      totalAffected: incidents.filter(i => i.educationMinister === 'Dharmendra Pradhan')
        .reduce((sum, i) => sum + (i.registeredCandidates || 0), 0),
    },
  ];

  // Incidents by state government party
  const byParty = incidents.reduce<Record<string, { count: number; affected: number }>>((acc, inc) => {
    const key = inc.governmentAtCentreId || 'unknown';
    if (!acc[key]) acc[key] = { count: 0, affected: 0 };
    acc[key].count++;
    acc[key].affected += inc.registeredCandidates || 0;
    return acc;
  }, {});

  return (
    <>
      {/* Header */}
      <section className="bg-ink text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-4">
            Analysis
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Who Is<br />
            <span className="text-alert-light">Accountable?</span>
          </h1>
          <p className="mt-6 text-base text-white/50 max-w-2xl leading-relaxed">
            Millions of students affected. Thousands arrested. Almost no convictions.
            Zero ministerial resignations. This page examines the gap between
            the scale of failure and the scale of consequences.
          </p>
        </div>
      </section>

      {/* Accountability Funnel */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2 text-center">
            The Accountability Gap
          </h2>
          <p className="text-sm text-ink-muted text-center mb-8 max-w-lg mx-auto">
            From students affected to consequences delivered — the numbers
            tell the story.
          </p>
          <AccountabilityFunnel
            studentsAffected={formatIndianNumber(totalAffected)}
            arrests={`${totalArrests}+`}
            chargesheets="3,100+"
            convictions={`~${totalConvictions}`}
            ministerialResignations="0"
          />
          <p className="text-xs text-ink-faint text-center mt-6">
            Conviction figure includes ~90 Vyapam convictions (largely low-level operators).
            Post-2015 non-Vyapam conviction record: approximately 1.{' '}
            <Link href="/methodology" className="underline hover:text-ink">Methodology</Link>
          </p>
        </div>
      </section>

      {/* Education Ministers */}
      <section className="bg-ivory border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">
            Education Ministry
          </h2>
          <p className="text-sm text-ink-muted mb-8 max-w-2xl">
            Documented examination incidents during each Union Education Minister&apos;s
            tenure. Being in office during an incident does not automatically
            establish responsibility for the incident.
          </p>

          <div className="space-y-6">
            {ministers.filter(m => m.incidentsCount > 0).map((minister) => (
              <div key={minister.name} className="bg-white border border-parchment p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{minister.name}</h3>
                    <p className="text-xs text-ink-faint mt-0.5">
                      Union Education Minister &middot; {minister.tenure}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <StatCard
                    value={minister.incidentsCount.toString()}
                    label="Incidents During Tenure"
                  />
                  <StatCard
                    value={formatIndianNumber(minister.totalAffected)}
                    label="Candidates Affected"
                  />
                  <div className="py-4">
                    <p className="stat-value text-3xl text-ink">0</p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Resignations
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-white border border-parchment">
            <p className="text-xs text-ink-faint leading-relaxed">
              <strong className="text-ink-muted">Methodological note:</strong> &ldquo;Incidents
              during tenure&rdquo; means the incident occurred while the minister was in
              office. This is a measure of institutional context, not an assertion
              of causation. Some incidents may involve state-level examination bodies
              outside the direct control of the Union Education Ministry.
            </p>
          </div>
        </div>
      </section>

      {/* Key Questions */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-8 text-center">
            Questions That Demand Answers
          </h2>

          <div className="space-y-6">
            {[
              'If the Public Examinations Act 2024 was enacted in June 2024, why did NEET-UG 2026 suffer a catastrophic breach using the same NTA infrastructure?',
              'Why have zero Union Education Ministers resigned over examination failures affecting tens of millions of students?',
              'If the CBI has handled 18 exam fraud cases since 2015 with zero convictions, what accountability exists for the investigating agency itself?',
              'Why does the NTA continue to rely on outsourced private vendors for critical examination logistics despite repeated vendor-related breaches?',
              'If the Radhakrishnan Committee was mandated by the Supreme Court in 2024 to overhaul the NTA, were its recommendations implemented before NEET 2026?',
            ].map((question, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <span className="font-mono-data text-lg font-bold text-alert/30 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm text-ink leading-relaxed">{question}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-wrap gap-4 justify-center">
          <Link
            href="/paper-leaks"
            className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-white font-semibold text-sm uppercase tracking-wider hover:bg-ink-light transition-colors"
          >
            Explore Cases
          </Link>
          <Link
            href="/institutions"
            className="inline-flex items-center gap-2 px-6 py-3 border border-ink text-ink font-semibold text-sm uppercase tracking-wider hover:bg-ink hover:text-white transition-colors"
          >
            Institution Profiles
          </Link>
        </div>
      </section>
    </>
  );
}
