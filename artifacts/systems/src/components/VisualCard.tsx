/* Visual placeholder diagrams for lesson cards — built purely with CSS/SVG */

interface VisualCardProps {
  type: "sun-city" | "grid" | "solar-panel" | "time-curve" | "gap-chart";
}

export function VisualCard({ type }: VisualCardProps) {
  if (type === "sun-city") {
    return (
      <div className="w-full rounded-2xl overflow-hidden bg-gradient-to-b from-amber-50 to-orange-50 border border-amber-100 p-6 flex flex-col items-center gap-4">
        {/* Sun */}
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 shadow-lg shadow-amber-200 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-amber-200 opacity-60" />
          </div>
          {/* Rays */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <div
              key={deg}
              className="absolute w-1 h-4 bg-amber-300 rounded-full origin-bottom"
              style={{
                transform: `rotate(${deg}deg) translateY(-36px)`,
              }}
            />
          ))}
        </div>

        {/* City skyline */}
        <div className="flex items-end gap-1 w-full justify-center mt-2">
          {[40, 64, 48, 80, 56, 72, 44, 60, 36].map((h, i) => (
            <div
              key={i}
              className="bg-gradient-to-t from-slate-700 to-slate-500 rounded-t-sm flex-1 max-w-6"
              style={{ height: `${h}px` }}
            >
              {/* Windows */}
              <div className="grid grid-cols-2 gap-0.5 p-0.5 mt-1">
                {Array.from({ length: 4 }).map((_, j) => (
                  <div
                    key={j}
                    className={`w-full h-1 rounded-sm ${
                      Math.random() > 0.4 ? "bg-amber-300" : "bg-slate-600"
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Ground */}
        <div className="w-full h-2 bg-gradient-to-r from-slate-300 to-slate-400 rounded-full" />

        <p className="text-xs text-amber-700/70 font-medium tracking-wide uppercase text-center">
          Solar city at noon
        </p>
      </div>
    );
  }

  if (type === "solar-panel") {
    return (
      <div className="w-full rounded-2xl overflow-hidden bg-gradient-to-b from-sky-50 to-blue-50 border border-sky-100 p-6 flex flex-col items-center gap-4">
        {/* Sun arc */}
        <div className="relative w-full h-20 flex items-start justify-center">
          <div className="absolute bottom-0 w-48 h-24 rounded-full border-2 border-dashed border-amber-300 border-b-0" />
          <div
            className="absolute w-8 h-8 bg-gradient-to-br from-amber-300 to-orange-400 rounded-full shadow-md shadow-amber-200"
            style={{ bottom: "16px", left: "50%" }}
          />
        </div>

        {/* Panel */}
        <div className="grid grid-cols-3 gap-1 w-40">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="h-8 bg-gradient-to-br from-blue-700 to-blue-900 rounded-sm border border-blue-500/30 flex items-center justify-center"
            >
              <div className="w-4 h-4 border border-blue-400/30 rounded-sm" />
            </div>
          ))}
        </div>

        {/* Energy flow arrow */}
        <div className="flex items-center gap-2 text-blue-600">
          <div className="h-px w-8 bg-blue-400" />
          <div className="text-xs font-semibold tracking-widest uppercase">
            ⚡ When sun exists
          </div>
          <div className="h-px w-8 bg-blue-400" />
        </div>

        <p className="text-xs text-blue-700/60 font-medium tracking-wide uppercase text-center">
          Instant conversion, no buffer
        </p>
      </div>
    );
  }

  if (type === "gap-chart") {
    return (
      <div className="w-full rounded-2xl overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100 border border-slate-200 p-6">
        <div className="flex items-end gap-0 w-full justify-center" style={{ height: 100 }}>
          {/* Supply curve (solar) */}
          {[10, 20, 45, 80, 95, 90, 70, 40, 10, 2, 2, 2].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-0">
              <div
                className="w-full bg-gradient-to-t from-amber-400 to-amber-300 rounded-t-sm opacity-80"
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>

        {/* Demand line */}
        <div className="relative -mt-2 mb-2">
          <div className="w-full h-0.5 bg-indigo-500 relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 text-xs font-bold text-indigo-600 bg-white px-1">
              demand
            </div>
          </div>
        </div>

        {/* X axis labels */}
        <div className="flex justify-between text-xs text-slate-400 mt-1 px-1">
          <span>6am</span>
          <span>12pm</span>
          <span>6pm</span>
          <span>12am</span>
        </div>

        {/* Legend */}
        <div className="flex gap-4 mt-3 justify-center">
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <div className="w-3 h-3 rounded-sm bg-amber-400" />
            Solar supply
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <div className="w-3 h-0.5 bg-indigo-500" />
            Demand
          </div>
        </div>

        {/* Gap annotation */}
        <div className="mt-3 text-center">
          <span className="inline-block bg-red-50 text-red-600 text-xs font-semibold px-3 py-1 rounded-full border border-red-100">
            Gap appears at sunset
          </span>
        </div>
      </div>
    );
  }

  // Default visual for time-curve / grid
  return (
    <div className="w-full rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 p-6 flex items-center justify-center h-32">
      <div className="text-4xl opacity-30">⚡</div>
    </div>
  );
}
