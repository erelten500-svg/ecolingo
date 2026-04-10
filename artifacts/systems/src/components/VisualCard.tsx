/* Visual diagrams — updated to sustainability palette */

interface VisualCardProps {
  type: "sun-city" | "grid" | "solar-panel" | "time-curve" | "gap-chart";
}

export function VisualCard({ type }: VisualCardProps) {

  /* ── Solar city — dusk, demand vs supply ── */
  if (type === "sun-city") {
    return (
      <div className="w-full rounded-2xl overflow-hidden border border-green-900/10">
        <div
          className="px-5 pt-5 pb-0 flex flex-col items-center"
          style={{ background: "linear-gradient(180deg, hsl(155 30% 14%) 0%, hsl(160 25% 20%) 100%)" }}
        >
          {/* Sun fading */}
          <div className="relative mb-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center"
                 style={{ background: "linear-gradient(135deg, hsl(38 72% 62%) 0%, hsl(28 60% 55%) 100%)", boxShadow: "0 0 20px hsl(38 72% 62% / 0.3)" }}>
              <div className="w-6 h-6 rounded-full bg-amber-200/40" />
            </div>
          </div>

          <p className="text-green-300/50 text-[10px] font-bold uppercase tracking-widest mb-3">Sunset — supply falls</p>

          {/* Skyline */}
          <div className="flex items-end justify-center gap-0.5 w-full">
            {[28, 48, 36, 68, 44, 56, 32, 52, 40, 60, 34].map((h, i) => (
              <div key={i} className="flex-1 max-w-8 rounded-t overflow-hidden"
                   style={{ height: h, background: "linear-gradient(180deg, hsl(160 20% 20%) 0%, hsl(160 25% 14%) 100%)" }}>
                <div className="grid grid-cols-2 gap-px p-0.5 pt-1">
                  {[0, 1, 2, 3].map((j) => (
                    <div key={j} className={`rounded-sm h-1 ${(i + j) % 3 !== 0 ? "bg-amber-300/50" : "bg-green-900/40"}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="px-4 py-2.5 bg-green-950/30 text-center border-t border-green-900/20">
          <p className="text-green-300/40 text-[11px]">Demand continues. Supply doesn't.</p>
        </div>
      </div>
    );
  }

  /* ── Solar panel ── */
  if (type === "solar-panel") {
    return (
      <div className="w-full rounded-2xl overflow-hidden border border-green-200/50"
           style={{ background: "linear-gradient(180deg, hsl(155 25% 96%) 0%, hsl(155 20% 98%) 100%)" }}>
        <div className="p-5">
          <div className="flex justify-center mb-4">
            <div
              className="grid grid-cols-4 gap-1 p-2 rounded-xl border border-green-900/10"
              style={{ background: "hsl(160 30% 12%)" }}
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="w-8 h-6 rounded border border-green-700/20"
                     style={{ background: "linear-gradient(135deg, hsl(155 50% 22%) 0%, hsl(155 45% 18%) 100%)" }}>
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-4 h-3 border border-green-400/15 rounded-sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Flow */}
          <div className="flex items-center gap-2 justify-center">
            {[0,1,2].map(i => (
              <div key={i} className="w-2 h-2 rounded-full" style={{ background: "hsl(155 38% 50%)" }} />
            ))}
            <div className="flex-1 h-px" style={{ background: "hsl(155 38% 60%)" }} />
            <div className="text-[11px] font-bold bg-green-100 border border-green-200 px-2.5 py-1 rounded-full" style={{ color: "hsl(155 38% 28%)" }}>
              ⚡ Instant
            </div>
            <div className="flex-1 h-px" style={{ background: "hsl(80 20% 74%)" }} />
            <div className="w-2 h-2 rounded-full bg-muted border border-border" />
          </div>

          <p className="text-center text-muted-foreground text-[11px] font-medium mt-3 uppercase tracking-wide">
            Only when sunlight allows
          </p>
        </div>
      </div>
    );
  }

  /* ── Gap chart ── */
  if (type === "gap-chart") {
    const supply = [2, 8, 28, 60, 90, 95, 88, 70, 42, 14, 2, 0];
    const demand = 55;

    return (
      <div className="w-full rounded-2xl overflow-hidden border border-border bg-card">
        <div className="p-4">
          <div className="relative" style={{ height: 100 }}>
            {[0, 25, 50, 75, 100].map((v) => (
              <div key={v} className="absolute left-0 right-0 border-t border-slate-100" style={{ bottom: `${v}%` }} />
            ))}

            {/* Demand line */}
            <div className="absolute left-0 right-0 flex items-center" style={{ bottom: `${demand}%` }}>
              <div className="flex-1 border-t border-dashed" style={{ borderColor: "hsl(160 20% 50%)" }} />
              <div className="ml-1 text-[10px] font-bold rounded px-1.5 py-0.5 whitespace-nowrap"
                   style={{ color: "hsl(155 38% 30%)", background: "hsl(155 30% 95%)" }}>
                demand
              </div>
            </div>

            {/* Supply bars */}
            <div className="absolute inset-0 flex items-end gap-px">
              {supply.map((v, i) => (
                <div key={i} className="flex-1 rounded-t-sm"
                     style={{ height: `${v}%`, background: `linear-gradient(180deg, hsl(150 38% 48%) 0%, hsl(155 38% 34%) 100%)` }} />
              ))}
            </div>

            {/* Gap zone */}
            <div
              className="absolute bottom-0 right-0 border-t border-dashed"
              style={{
                width: "33%",
                height: `${demand}%`,
                background: "rgba(200,50,50,0.06)",
                borderColor: "rgba(200,50,50,0.3)",
              }}
            />
          </div>

          {/* X axis */}
          <div className="flex justify-between text-[10px] text-muted-foreground mt-1 px-0.5">
            {["6am", "9am", "12pm", "3pm", "6pm", "9pm", "12am"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-5 mt-3 justify-center">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm" style={{ background: "hsl(155 38% 44%)" }} />
              <span className="text-[11px] text-muted-foreground font-medium">Solar</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-5 border-t border-dashed" style={{ borderColor: "hsl(160 20% 50%)" }} />
              <span className="text-[11px] text-muted-foreground font-medium">Demand</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm" style={{ background: "rgba(200,80,80,0.15)", border: "1px solid rgba(200,80,80,0.3)" }} />
              <span className="text-[11px] font-medium" style={{ color: "hsl(4 58% 46%)" }}>Gap</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-muted/50 border border-border p-8 flex items-center justify-center">
      <span className="text-4xl opacity-20">⚡</span>
    </div>
  );
}
