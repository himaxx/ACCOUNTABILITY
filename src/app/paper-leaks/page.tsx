import { Metadata } from 'next';
import { incidents, getTotalAffectedCandidates, getTotalArrestsCount, getTotalConvictions, getCancelledExamsCount } from '@/data/incidents';
import { StatCard } from '@/components/ui/StatCard';
import { IncidentCard } from '@/components/ui/IncidentCard';

export const metadata: Metadata = {
  title: 'Paper Leaks — Documented Exam Failures',
  description: 'A comprehensive database of documented examination paper leaks, cancellations, and failures in India. Every incident is sourced and verification statuses are transparent.',
};

function formatIndianNumber(num: number): string {
  if (num >= 10000000) return `${(num / 10000000).toFixed(1)} Crore`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)} Lakh`;
  return num.toLocaleString('en-IN');
}

export default function PaperLeaksPage() {
  const totalAffected = getTotalAffectedCandidates();
  const totalArrests = getTotalArrestsCount();
  const totalConvictions = getTotalConvictions();
  const cancelledExams = getCancelledExamsCount();

  // Sort by year descending
  const sortedIncidents = [...incidents].sort((a, b) => b.year - a.year);

  // Stats by category
  const byCategory = incidents.reduce<Record<string, number>>((acc, inc) => {
    acc[inc.examCategory] = (acc[inc.examCategory] || 0) + 1;
    return acc;
  }, {});

  const categoryLabels: Record<string, string> = {
    medical_entrance: 'Medical Entrance',
    engineering_entrance: 'Engineering Entrance',
    teaching_recruitment: 'Teacher Recruitment',
    police_recruitment: 'Police Recruitment',
    staff_selection: 'Staff Selection (SSC)',
    state_psc: 'State PSC',
    board_exam: 'Board Exams',
    military_recruitment: 'Military',
    research_fellowship: 'Research/Fellowship',
    law_entrance: 'Law Entrance',
  };

  // Stats by year
  const yearCounts = incidents.reduce<Record<number, number>>((acc, inc) => {
    acc[inc.year] = (acc[inc.year] || 0) + 1;
    return acc;
  }, {});

  const years = Object.keys(yearCounts).map(Number).sort();

  return (
    <>
      {/* Page Header */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint mb-3">
            Database
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            Paper Leaks
          </h1>
          <p className="mt-4 text-base text-ink-muted max-w-2xl leading-relaxed">
            Every documented examination paper leak, cancellation, and failure in
            this database. Each incident is linked to sources and carries a
            transparent verification status.
          </p>
        </div>
      </section>

      {/* Dashboard Stats */}
      <section className="bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            <StatCard value={incidents.length.toString()} label="Documented Cases" verificationStatus="partially_verified" />
            <StatCard value={formatIndianNumber(totalAffected)} label="Candidates Affected" verificationStatus="partially_verified" />
            <StatCard value={cancelledExams.toString()} label="Exams Cancelled" verificationStatus="verified" />
            <StatCard value={`${totalArrests}+`} label="Arrests" verificationStatus="partially_verified" />
            <StatCard value={`~${totalConvictions}`} label="Convictions" verificationStatus="partially_verified" />
          </div>
        </div>
      </section>

      {/* Year Distribution */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted mb-6">
            Incidents by Year
          </h2>
          <div className="flex items-end gap-1 sm:gap-2 h-32">
            {years.map((year) => {
              const count = yearCounts[year];
              const maxCount = Math.max(...Object.values(yearCounts));
              const height = (count / maxCount) * 100;
              return (
                <div key={year} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-mono-data text-ink-faint">{count}</span>
                  <div
                    className="w-full bg-alert/80 rounded-sm transition-all hover:bg-alert"
                    style={{ height: `${height}%`, minHeight: '4px' }}
                    title={`${year}: ${count} incidents`}
                  />
                  <span className="text-[10px] font-mono-data text-ink-faint">
                    {year.toString().slice(2)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category Breakdown */}
      <section className="bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted mb-6">
            By Exam Category
          </h2>
          <div className="flex flex-wrap gap-3">
            {Object.entries(byCategory)
              .sort((a, b) => b[1] - a[1])
              .map(([category, count]) => (
                <div
                  key={category}
                  className="bg-white border border-parchment px-4 py-2.5 flex items-center gap-2"
                >
                  <span className="font-mono-data text-lg font-bold text-ink">{count}</span>
                  <span className="text-xs text-ink-muted uppercase tracking-wider">
                    {categoryLabels[category] || category}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* All Incidents */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
              All Documented Cases
            </h2>
            <p className="text-xs text-ink-faint">
              Sorted by most recent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedIncidents.map((incident) => (
              <IncidentCard key={incident.id} incident={incident} />
            ))}
          </div>
        </div>
      </section>

      {/* Methodology note */}
      <section className="bg-ivory border-t border-parchment">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <p className="text-sm text-ink-muted leading-relaxed">
            This database documents {incidents.length} examination incidents extracted from
            verified news reports, court records, and government notifications. It does not
            claim to be exhaustive. Statistics marked &ldquo;partially verified&rdquo; require
            further cross-referencing.
            See our <a href="/methodology" className="underline hover:text-ink">methodology</a> for
            how we count incidents, affected candidates, and outcomes.
          </p>
        </div>
      </section>
    </>
  );
}
