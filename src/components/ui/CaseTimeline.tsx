interface TimelineItem {
  date?: string;
  label: string;
  description: string;
  active?: boolean;
}

interface CaseTimelineProps {
  items: TimelineItem[];
}

export function CaseTimeline({ items }: CaseTimelineProps) {
  return (
    <div className="relative pl-10">
      <div className="timeline-line" />
      <div className="space-y-8">
        {items.map((item, index) => (
          <div key={index} className="relative">
            <div className="absolute left-[-2.15rem]">
              <div className={`timeline-dot ${item.active ? 'active' : ''}`} />
            </div>
            <div>
              {item.date && (
                <p className="text-xs font-mono-data text-ink-faint mb-0.5">{item.date}</p>
              )}
              <h4 className="text-sm font-semibold text-ink">{item.label}</h4>
              <p className="text-sm text-ink-muted mt-0.5 leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
