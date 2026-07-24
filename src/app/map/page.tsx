'use client';

import Link from 'next/link';
import { states } from '@/data/states';
import { incidents } from '@/data/incidents';

function formatNumber(num: number): string {
  if (num >= 10000000) return `${(num / 10000000).toFixed(1)} Cr`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
  return num.toLocaleString('en-IN');
}

// Simplified SVG paths for Indian states (positioned in approximate geographic locations)
const STATE_PATHS: Record<string, { path: string; cx: number; cy: number }> = {
  'uttar-pradesh':     { path: 'M230,200 L300,190 L310,230 L290,260 L240,270 L220,250 Z', cx: 265, cy: 230 },
  'rajasthan':         { path: 'M150,180 L230,170 L240,230 L220,260 L160,250 L140,220 Z', cx: 190, cy: 215 },
  'bihar':             { path: 'M310,220 L360,215 L365,250 L330,260 L305,255 Z', cx: 335, cy: 237 },
  'haryana':           { path: 'M210,160 L240,155 L245,185 L220,190 L205,180 Z', cx: 225, cy: 172 },
  'madhya-pradesh':    { path: 'M180,250 L280,240 L290,290 L200,300 L175,280 Z', cx: 235, cy: 270 },
  'jharkhand':         { path: 'M320,255 L365,250 L370,285 L335,290 L315,275 Z', cx: 342, cy: 270 },
  'uttarakhand':       { path: 'M230,140 L270,130 L280,160 L250,170 L225,160 Z', cx: 252, cy: 150 },
  'himachal-pradesh':  { path: 'M215,120 L250,110 L260,140 L235,150 L210,140 Z', cx: 235, cy: 130 },
  'telangana':         { path: 'M230,340 L290,330 L300,365 L250,375 L225,360 Z', cx: 262, cy: 352 },
  'maharashtra':       { path: 'M160,300 L260,290 L270,340 L230,360 L155,340 Z', cx: 215, cy: 320 },
  'delhi':             { path: 'M222,175 L232,173 L234,183 L224,185 Z', cx: 228, cy: 179 },
  'gujarat':           { path: 'M100,250 L170,240 L175,300 L140,320 L90,300 Z', cx: 135, cy: 275 },
};

export default function MapPage() {
  const statesWithData = states.filter(s => s.slug !== 'all-india');

  return (
    <>
      {/* Header */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint mb-3">
            Geographic Analysis
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            India Map
          </h1>
          <p className="mt-4 text-base text-ink-muted max-w-2xl leading-relaxed">
            Examination failures documented by state. Click any state to explore
            its incidents.
          </p>
        </div>
      </section>

      {/* Map + State List */}
      <section className="bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* SVG Map */}
            <div className="relative bg-white border border-parchment p-6">
              <svg viewBox="50 80 380 380" className="w-full h-auto" role="img" aria-label="Map of India showing exam incident distribution">
                {/* Background */}
                <rect x="50" y="80" width="380" height="380" fill="none" />

                {/* State shapes */}
                {Object.entries(STATE_PATHS).map(([stateSlug, { path, cx, cy }]) => {
                  const stateData = statesWithData.find(s => s.slug === stateSlug);
                  const incidentCount = stateData?.incidentIds.length || 0;

                  const fills = [
                    '#F0ECE6', // 0
                    '#FEE2E2', // 1
                    '#FECACA', // 2
                    '#FCA5A5', // 3
                    '#F87171', // 4+
                  ];
                  const fill = fills[Math.min(incidentCount, 4)];

                  return (
                    <g key={stateSlug}>
                      <path
                        d={path}
                        fill={fill}
                        stroke="#d1ccc4"
                        strokeWidth="1"
                        className="cursor-pointer hover:opacity-80 transition-opacity"
                      />
                      {incidentCount > 0 && (
                        <text
                          x={cx}
                          y={cy}
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="text-[8px] font-bold fill-ink pointer-events-none"
                        >
                          {incidentCount}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* India outline (simplified) */}
                <path
                  d="M180,100 Q160,100 140,130 Q120,160 100,210 Q85,250 90,290 Q95,320 110,350 Q125,380 150,400 Q175,420 200,430 Q230,440 260,435 Q290,430 310,420 Q330,410 345,395 Q360,380 370,360 Q380,340 385,310 Q390,280 385,250 Q380,220 370,195 Q360,170 340,145 Q320,120 295,110 Q270,100 250,105 Q230,110 220,105 Q210,100 200,100 Z"
                  fill="none"
                  stroke="#9B9590"
                  strokeWidth="1.5"
                  strokeDasharray="4,2"
                  opacity="0.4"
                />
              </svg>

              {/* Legend */}
              <div className="flex items-center gap-4 mt-6 justify-center">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 bg-[#FEE2E2] border border-parchment" />
                  <span className="text-[10px] text-ink-faint">1-2 incidents</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 bg-[#FECACA] border border-parchment" />
                  <span className="text-[10px] text-ink-faint">3 incidents</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 bg-[#F87171] border border-parchment" />
                  <span className="text-[10px] text-ink-faint">4+ incidents</span>
                </div>
              </div>

              <p className="text-[10px] text-ink-faint text-center mt-3">
                Simplified geographic representation. Full GeoJSON map planned for future release.
              </p>
            </div>

            {/* State List */}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted mb-6">
                States with Documented Incidents
              </h2>
              <div className="space-y-2">
                {statesWithData
                  .sort((a, b) => b.incidentIds.length - a.incidentIds.length)
                  .map((state) => {
                    const stateIncidents = incidents.filter(i => i.states.includes(state.slug));
                    const totalAffected = stateIncidents.reduce(
                      (sum, i) => sum + (i.registeredCandidates || 0), 0
                    );
                    const cancelledCount = stateIncidents.filter(i => i.examCancelled).length;

                    return (
                      <div
                        key={state.id}
                        className="bg-white border border-parchment p-4 hover:border-ink-muted/40 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-sm font-semibold text-ink">
                              {state.name}
                            </h3>
                            <p className="text-xs text-ink-faint mt-0.5">
                              {state.incidentIds.length} incident{state.incidentIds.length > 1 ? 's' : ''} &middot;{' '}
                              {formatNumber(totalAffected)} candidates &middot;{' '}
                              {cancelledCount} cancelled
                            </p>
                          </div>
                          <span className="font-mono-data text-xl font-bold text-ink">
                            {state.incidentIds.length}
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
