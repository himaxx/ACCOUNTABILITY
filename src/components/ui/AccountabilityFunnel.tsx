interface AccountabilityFunnelProps {
  studentsAffected: string;
  arrests: string;
  chargesheets: string;
  convictions: string;
  ministerialResignations: string;
}

export function AccountabilityFunnel({
  studentsAffected,
  arrests,
  chargesheets,
  convictions,
  ministerialResignations,
}: AccountabilityFunnelProps) {
  const steps = [
    { label: 'Students Affected', value: studentsAffected, sublabel: 'Registered candidates in compromised exams' },
    { label: 'Arrested', value: arrests, sublabel: 'Individuals arrested across all cases' },
    { label: 'Chargesheeted', value: chargesheets, sublabel: 'Formal charges filed' },
    { label: 'Convicted', value: convictions, sublabel: 'Final court convictions' },
    { label: 'Ministerial Resignations', value: ministerialResignations, sublabel: 'Ministers who resigned over exam failures' },
  ];

  return (
    <div className="accountability-funnel py-8">
      {steps.map((step, index) => (
        <div key={step.label}>
          <div className="funnel-step py-4">
            <p className="stat-value text-3xl sm:text-4xl lg:text-5xl text-ink">
              {step.value}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold uppercase tracking-wider text-ink-muted">
              {step.label}
            </p>
            <p className="text-xs text-ink-faint mt-0.5">{step.sublabel}</p>
          </div>
          {index < steps.length - 1 && (
            <div className="funnel-arrow py-1">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="mx-auto text-ink-faint">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
