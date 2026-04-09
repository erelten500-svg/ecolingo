/* Visual diagrams for lesson cards — CSS/SVG only */

interface VisualCardProps {
  type: "sun-city" | "grid" | "solar-panel" | "time-curve" | "gap-chart";
}

export function VisualCard({ type }: VisualCardProps) {

  /* ── Solar city ── */
  if (type === "sun-city") {
    return (
      <div className="w-full rounded-2xl overflow-hidden border border-amber-100"
           style={{ background: "linear-gradient(180deg, #fef3c7 0%, #fed7aa 40%, #fef9ee 100%)" }}>
        <div className="px-5 pt-5 pb-0 flex flex-col items-center">
          {/* Sun */}
          <div className="relative mb-3">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 shadow-lg shadow-amber-300/50 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-amber-200/60" />
            </div>
            {/* Rays */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <div key={deg} className="absolute w-0.5 h-3 bg-amber-400 rounded-full"
                   style={{ top: "50%", left: "50%", transformOrigin: "center bottom",
                            transform: `rotate(${deg}deg) translateX(-50%) translateY(-30px)` }} />
            ))}
          </div>

          {/* Label */}
          <p className="text-amber-700 text-[11px] font-bold uppercase tracking-widest mb-3">Day — energy abundant</p>

          {/* City skyline */}
          <div className="flex items-end justify-center gap-0.5 w-full">
            {[32, 54, 40, 72, 48, 64, 36, 56, 44, 68, 38].map((h, i) => (
              <div key={i} className="flex-1 max-w-8 rounded-t overflow-hidden"
                   style={{ height: h, background: "linear-gradient(180deg, #475569 0%, #1e293b 100%)" }}>
                <div className="grid grid-cols-2 gap-px p-0.5 pt-1">
                  {[0, 1, 2, 3].map((j) => (
                    <div key={j} className={`rounded-sm h-1 ${(i + j) % 3 !== 0 ? "bg-amber-300/70" : "bg-slate-600"}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="w-full h-3 rounded-b" style={{ background: "#334155" }} />
        </div>
        <div className="px-5 py-2.5 bg-amber-50/60 text-center">
          <p className="text-amber-800/60 text-[11px] font-medium">Sunset → energy disappears. Demand doesn't.</p>
        </div>
      </div>
    );
  }

  /* ── Solar panel ── */
  if (type === "solar-panel") {
    return (
      <div className="w-full rounded-2xl overflow-hidden border border-sky-100"
           style={{ background: "linear-gradient(180deg, #e0f2fe 0%, #f0f9ff 100%)" }}>
        <div className="p-5">
          {/* Panel grid */}
          <div className="flex justify-center mb-4">
            <div className="grid grid-cols-4 gap-1 p-2 rounded-xl"
                 style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #0f2d4e 100%)" }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="w-8 h-6 rounded border border-blue-400/20"
                     style={{ background: "linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)" }}>
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-4 h-3 border border-blue-300/20 rounded-sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Flow arrow */}
          <div className="flex items-center gap-2 justify-center">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-300" />
              <div className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-300" />
              <div className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-300" />
            </div>
            <div className="flex-1 h-px bg-amber-400" />
            <div className="text-xs font-bold text-sky-700 bg-sky-100 px-2.5 py-1 rounded-full border border-sky-200">
              ⚡ Instant
            </div>
            <div className="flex-1 h-px bg-sky-300" />
            <div className="w-2 h-2 rounded-full bg-sky-500" />
          </div>

          <p className="text-center text-sky-700/60 text-[11px] font-medium mt-3 uppercase tracking-wide">
            Only when the sun allows it
          </p>
        </div>
      </div>
    );
  }

  /* ── Gap chart ── */
  if (type === "gap-chart") {
    const supply = [2, 8, 28, 60, 90, 95, 88, 70, 42, 14, 2, 0];
    const demand = 55; // constant line %

    return (
      <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-white">
        <div className="p-4">
          {/* Chart area */}
          <div className="relative" style={{ height: 100 }}>
            {/* Grid lines */}
            {[0, 25, 50, 75, 100].map((v) => (
              <div key={v} className="absolute left-0 right-0 border-t border-slate-100"
                   style={{ bottom: `${v}%` }} />
            ))}

            {/* Demand line */}
            <div className="absolute left-0 right-0 flex items-center" style={{ bottom: `${demand}%` }}>
              <div className="flex-1 border-t-2 border-dashed border-indigo-400" />
              <div className="ml-1 text-[10px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded whitespace-nowrap">
                demand
              </div>
            </div>

            {/* Supply bars */}
            <div className="absolute inset-0 flex items-end gap-px">
              {supply.map((v, i) => (
                <div key={i} className="flex-1 rounded-t-sm relative overflow-hidden"
                     style={{ height: `${v}%`, background: "linear-gradient(180deg, #fbbf24 0%, #f59e0b 100%)" }}>
                  {/* Gap highlight when supply < demand */}
                  {v < demand && v > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 bg-red-400/15"
                         style={{ height: `${demand - v}px` }} />
                  )}
                </div>
              ))}
            </div>

            {/* Red gap overlay from index 8 onward */}
            <div className="absolute bottom-0 right-0 bg-red-400/10 border-t-2 border-red-400/40 rounded"
                 style={{ width: "33%", height: `${demand}%` }} />
          </div>

          {/* X axis */}
          <div className="flex justify-between text-[10px] text-slate-400 mt-1 px-0.5">
            {["6am", "9am", "12pm", "3pm", "6pm", "9pm", "12am"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-5 mt-3 justify-center">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm bg-amber-400" />
              <span className="text-[11px] text-slate-600 font-medium">Solar supply</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-5 border-t-2 border-dashed border-indigo-400" />
              <span className="text-[11px] text-slate-600 font-medium">Demand</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm bg-red-300/60 border border-red-300" />
              <span className="text-[11px] text-red-600 font-medium">Gap</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* Default fallback */
  return (
    <div className="w-full rounded-2xl bg-muted/50 border border-border p-8 flex items-center justify-center">
      <span className="text-4xl opacity-20">⚡</span>
    </div>
  );
}
