/* Visual diagrams — animated, explanatory, green palette
 *
 * To add a new visual:
 *   1. Add a key to `VisualKey` in src/data/courses.ts.
 *   2. Build a small component below.
 *   3. Register it in the `VISUAL_REGISTRY` map at the bottom.
 *   Unknown keys automatically render the clean placeholder.
 */
import React, { useEffect, useState } from "react";
import type { VisualKey } from "../data/courses";

export type VisualType = VisualKey;

interface VisualCardProps {
  type: VisualType;
}

/* Shared mount trigger for entrance animations */
function useMounted(delay = 80) {
  const [m, setM] = useState(false);
  useEffect(() => { const t = setTimeout(() => setM(true), delay); return () => clearTimeout(t); }, []);
  return m;
}

/* ─── FLOW DIAGRAM — Sun → Panel → Electricity → City ─── */
function FlowDiagram() {
  const m = useMounted(100);
  const nodes = [
    { icon: "☀️", label: "Sun" },
    { icon: "▦", label: "Panel", svg: true },
    { icon: "⚡", label: "Electricity" },
    { icon: "🏙", label: "City" },
  ];
  return (
    <div className="w-full rounded-2xl border border-green-200/60 overflow-hidden"
         style={{ background: "linear-gradient(160deg, hsl(155 25% 97%) 0%, hsl(90 12% 97%) 100%)" }}>
      <div className="p-5">
        <div className="flex items-center justify-between gap-1">
          {nodes.map((node, i) => (
            <div key={i} className="flex items-center gap-1">
              {/* Node */}
              <div
                className="flex flex-col items-center gap-1.5 transition-all duration-500"
                style={{
                  opacity: m ? 1 : 0,
                  transform: m ? "translateY(0)" : "translateY(10px)",
                  transitionDelay: `${i * 120}ms`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center border text-xl"
                  style={{
                    background: i === 0 ? "hsl(44 80% 94%)" : i === 3 ? "hsl(155 25% 92%)" : "white",
                    borderColor: i === 0 ? "hsl(44 50% 82%)" : "hsl(155 20% 86%)",
                    boxShadow: "0 2px 8px rgba(20,60,30,0.08)",
                  }}
                >
                  {node.svg ? (
                    /* Panel grid icon */
                    <div className="w-7 h-5 grid grid-cols-3 grid-rows-2 gap-px">
                      {Array.from({ length: 6 }).map((_, j) => (
                        <div key={j} className="rounded-sm" style={{ background: "hsl(155 50% 28%)" }} />
                      ))}
                    </div>
                  ) : (
                    <span>{node.icon}</span>
                  )}
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {node.label}
                </span>
              </div>

              {/* Arrow connector */}
              {i < nodes.length - 1 && (
                <div className="flex-1 flex items-center gap-0.5 -mt-4 relative">
                  <div
                    className="h-px transition-all duration-500 overflow-hidden"
                    style={{
                      flex: 1,
                      background: "hsl(155 38% 54%)",
                      transitionDelay: `${(i + 0.5) * 120}ms`,
                      opacity: m ? 1 : 0,
                    }}
                  />
                  {/* Animated energy dot */}
                  <div
                    className="w-1.5 h-1.5 rounded-full absolute"
                    style={{
                      background: "hsl(155 50% 42%)",
                      left: m ? "calc(100% - 2px)" : "0%",
                      transition: `left 1.2s ease-in-out ${(i + 0.5) * 200}ms`,
                      top: "50%",
                      transform: "translateY(-50%)",
                    }}
                  />
                  {/* Arrowhead */}
                  <div
                    className="w-0 h-0 -mt-0 transition-opacity duration-300"
                    style={{
                      borderTop: "4px solid transparent",
                      borderBottom: "4px solid transparent",
                      borderLeft: "6px solid hsl(155 38% 54%)",
                      opacity: m ? 1 : 0,
                      transitionDelay: `${(i + 0.8) * 150}ms`,
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 pt-3 border-t border-green-200/50 text-center">
          <p className="text-[11px] text-muted-foreground font-medium">
            Energy flows in one direction — and only when the sun shines
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── DAY / NIGHT CURVE — 24-hour solar bell curve ─── */
function DayNightCurve() {
  const m = useMounted(100);

  /* Points for a solar bell curve across 24 hours */
  const W = 280; const H = 90;
  const pts = [0,0,0,0,0,2,8,22,42,65,82,92,95,90,80,62,40,18,6,1,0,0,0,0];
  const svgPts = pts.map((v, i) => ({ x: (i / 23) * W, y: H - (v / 100) * H }));
  const pathD = svgPts.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(" ");
  const fillD = `${pathD} L${W},${H} L0,${H} Z`;

  return (
    <div className="w-full rounded-2xl border border-green-200/50 overflow-hidden"
         style={{ background: "linear-gradient(180deg, hsl(160 20% 10%) 0%, hsl(155 25% 14%) 100%)" }}>
      <div className="p-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] font-bold text-green-300/50 uppercase tracking-widest">Solar production — 24h</span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: "hsl(155 38% 44%)" }} />
              <span className="text-[10px] text-green-300/40">Production</span>
            </div>
          </div>
        </div>

        {/* SVG curve */}
        <div className="relative">
          <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ height: 80, display: "block" }}>
            {/* Night zones */}
            <rect x="0" y="0" width={(5/23)*W} height={H} fill="rgba(255,255,255,0.03)" />
            <rect x={(18/23)*W} y="0" width={W - (18/23)*W} height={H} fill="rgba(255,255,255,0.03)" />

            {/* Midday peak vertical */}
            <line x1={(12/23)*W} y1="0" x2={(12/23)*W} y2={H} stroke="rgba(255,255,255,0.06)" strokeDasharray="3,3" />

            {/* Fill under curve */}
            <defs>
              <linearGradient id="solarFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(155,38%,44%)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="hsl(155,38%,28%)" stopOpacity="0.1" />
              </linearGradient>
              <clipPath id="curveClip">
                <rect
                  x="0" y="0"
                  width={m ? W : 0} height={H}
                  style={{ transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)" }}
                />
              </clipPath>
            </defs>
            <path d={fillD} fill="url(#solarFill)" clipPath="url(#curveClip)" />
            <path d={pathD} fill="none" stroke="hsl(150,40%,54%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" clipPath="url(#curveClip)" />
          </svg>
        </div>

        {/* Time axis */}
        <div className="flex justify-between mt-1 px-0.5">
          {["12am","6am","noon","6pm","12am"].map((t) => (
            <span key={t} className="text-[10px] text-green-300/35 font-medium">{t}</span>
          ))}
        </div>

        {/* Annotations */}
        <div className="flex gap-2 mt-3 justify-center">
          <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1 border border-green-900/40 bg-green-900/20">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400/50" />
            <span className="text-[10px] text-green-300/50 font-medium">Peak midday</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1 border border-red-900/40 bg-red-900/10">
            <div className="w-1.5 h-1.5 rounded-full bg-red-400/50" />
            <span className="text-[10px] text-red-300/50 font-medium">Zero at night</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── STORAGE SYSTEM — Solar → Battery → Demand ─── */
function StorageSystem() {
  const m = useMounted(80);
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    if (!m) return;
    const t = setInterval(() => setPulse(p => (p + 1) % 3), 800);
    return () => clearInterval(t);
  }, [m]);

  return (
    <div className="w-full rounded-2xl border border-green-200/50 overflow-hidden"
         style={{ background: "linear-gradient(160deg, hsl(155 25% 97%) 0%, hsl(90 12% 97%) 100%)" }}>
      <div className="p-5">
        {/* Three-node diagram */}
        <div className="flex items-center gap-2">

          {/* Solar node */}
          <div
            className="flex flex-col items-center gap-1.5 transition-all duration-500"
            style={{ opacity: m ? 1 : 0, transform: m ? "translateY(0)" : "translateY(8px)" }}
          >
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center border-2"
                 style={{ background: "hsl(44 70% 94%)", borderColor: "hsl(44 60% 80%)" }}>
              <div className="grid grid-cols-3 gap-0.5">
                {Array.from({length:6}).map((_,i)=>(
                  <div key={i} className="w-2.5 h-2 rounded-sm" style={{ background: "hsl(155 45% 30%)" }} />
                ))}
              </div>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Solar</span>
          </div>

          {/* Arrow + flow dots */}
          <div className="flex-1 flex items-center relative -mt-4">
            <div className="h-[2px] w-full rounded-full" style={{ background: "linear-gradient(90deg, hsl(155 38% 60%), hsl(155 38% 44%))" }} />
            {[0,1].map(i => (
              <div key={i} className="absolute w-2 h-2 rounded-full"
                   style={{
                     background: "hsl(155 50% 50%)",
                     left: `${30 + i * 30}%`,
                     opacity: m ? (pulse === i ? 1 : 0.25) : 0,
                     transition: "opacity 0.4s ease",
                     top: "50%", transform: "translateY(-50%)",
                   }} />
            ))}
          </div>

          {/* Battery node */}
          <div
            className="flex flex-col items-center gap-1.5 transition-all duration-500"
            style={{ opacity: m ? 1 : 0, transform: m ? "translateY(0)" : "translateY(8px)", transitionDelay: "150ms" }}
          >
            <div className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center border-2 gap-0.5"
                 style={{ background: "hsl(155 25% 95%)", borderColor: "hsl(155 30% 80%)" }}>
              {/* Battery fill bars */}
              {[100, 75, 50, 25].map((lvl, i) => (
                <div key={i} className="w-8 h-1 rounded-full"
                     style={{ background: lvl <= 75 ? "hsl(155 40% 46%)" : "hsl(90 15% 82%)" }} />
              ))}
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Storage</span>
          </div>

          {/* Arrow */}
          <div className="flex-1 flex items-center relative -mt-4">
            <div className="h-[2px] w-full rounded-full" style={{ background: "linear-gradient(90deg, hsl(155 38% 44%), hsl(155 30% 60%))" }} />
            {[0,1].map(i => (
              <div key={i} className="absolute w-2 h-2 rounded-full"
                   style={{
                     background: "hsl(155 40% 50%)",
                     left: `${30 + i * 30}%`,
                     opacity: m ? (pulse === (i + 1) % 3 ? 1 : 0.25) : 0,
                     transition: "opacity 0.4s ease",
                     top: "50%", transform: "translateY(-50%)",
                   }} />
            ))}
          </div>

          {/* Demand node */}
          <div
            className="flex flex-col items-center gap-1.5 transition-all duration-500"
            style={{ opacity: m ? 1 : 0, transform: m ? "translateY(0)" : "translateY(8px)", transitionDelay: "280ms" }}
          >
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center border-2 text-2xl"
                 style={{ background: "hsl(220 15% 94%)", borderColor: "hsl(220 10% 84%)" }}>
              🏙
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Demand</span>
          </div>
        </div>

        {/* Key insight label */}
        <div className="mt-4 pt-3 border-t border-green-200/50">
          <p className="text-[11px] text-muted-foreground text-center font-medium">
            Storage lets solar power the city after sunset
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── DUCK CURVE — net demand dips midday, spikes at dusk ─── */
function DuckCurve() {
  const m = useMounted(100);
  const W = 280; const H = 100;

  /* Demand — relatively flat with evening peak */
  const demand = [55,54,53,54,56,58,60,62,64,65,64,62,60,58,56,58,68,80,90,88,78,72,65,58];
  /* Net demand = demand - solar (so it dips midday = "belly") */
  const netDemand = demand.map((d, i) => {
    const solar = [0,0,0,0,0,2,8,22,42,65,82,92,95,90,80,62,40,18,6,1,0,0,0,0];
    return Math.max(0, d - solar[i] * 0.8);
  });

  const toPath = (data: number[]) =>
    data.map((v, i) => `${i === 0 ? "M" : "L"}${(i/23)*W},${H - (v/100)*H}`).join(" ");

  const demandPath = toPath(demand);
  const netPath = toPath(netDemand);
  const netFill = `${netPath} L${W},${H} L0,${H} Z`;

  return (
    <div className="w-full rounded-2xl border border-border overflow-hidden bg-card">
      <div className="p-4">
        <div className="mb-2">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Net demand after solar</p>
        </div>
        <div className="relative">
          <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ height: 90, display: "block" }}>
            <defs>
              <linearGradient id="duckFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(155,38%,44%)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(155,38%,44%)" stopOpacity="0.05" />
              </linearGradient>
              <clipPath id="duckClip">
                <rect x="0" y="0" width={m ? W : 0} height={H}
                      style={{ transition: "width 1.4s cubic-bezier(0.4,0,0.2,1)" }} />
              </clipPath>
            </defs>

            {/* Grid lines */}
            {[25,50,75].map(v => (
              <line key={v} x1="0" y1={H-(v/100)*H} x2={W} y2={H-(v/100)*H} stroke="hsl(80,8%,92%)" />
            ))}

            {/* Net demand fill */}
            <path d={netFill} fill="url(#duckFill)" clipPath="url(#duckClip)" />

            {/* Demand line (grey) */}
            <path d={demandPath} fill="none" stroke="hsl(220,10%,76%)" strokeWidth="1"
                  strokeDasharray="4,3" clipPath="url(#duckClip)" />

            {/* Net demand line (green) */}
            <path d={netPath} fill="none" stroke="hsl(155,38%,44%)" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" clipPath="url(#duckClip)" />

            {/* Belly annotation */}
            <text x={(11/23)*W} y={H - (20/100)*H - 6} fontSize="8" fill="hsl(155,38%,44%)" textAnchor="middle" fontFamily="inherit">belly</text>

            {/* Evening ramp annotation */}
            <text x={(17/23)*W} y={H - (72/100)*H - 4} fontSize="8" fill="hsl(4,58%,46%)" textAnchor="middle" fontFamily="inherit">↑ ramp</text>
          </svg>
        </div>

        {/* Time axis */}
        <div className="flex justify-between mt-1">
          {["12am","6am","noon","6pm","12am"].map(t => (
            <span key={t} className="text-[10px] text-muted-foreground">{t}</span>
          ))}
        </div>

        {/* Legend */}
        <div className="flex gap-5 mt-2.5 justify-center">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-px border-t border-dashed" style={{ borderColor: "hsl(220,10%,70%)" }} />
            <span className="text-[10px] text-muted-foreground font-medium">Total demand</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-5 border-t-2" style={{ borderColor: "hsl(155,38%,44%)" }} />
            <span className="text-[10px] text-muted-foreground font-medium">Net demand</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── COST CURVE — falling price of solar ─── */
function CostCurve() {
  const m = useMounted(100);
  const W = 280; const H = 90;

  /* Dramatic fall in solar cost 2010→2024 ($/MWh normalised to 0-100) */
  const years = [2010,2012,2014,2016,2018,2020,2022,2024];
  const costs  = [100, 88,  72,  52,  32,  18,  11,   7];
  const pts = costs.map((c, i) => ({ x: (i / (costs.length - 1)) * W, y: H - ((100 - c) / 100) * H }));
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const fill = `${path} L${W},${H} L0,${H} Z`;

  return (
    <div className="w-full rounded-2xl border border-green-200/50 overflow-hidden"
         style={{ background: "linear-gradient(160deg, hsl(155 25% 97%) 0%, hsl(90 12% 97%) 100%)" }}>
      <div className="p-4">
        <div className="mb-2">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Cost of solar ($/MWh) 2010 → 2024</p>
        </div>
        <div className="relative">
          <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ height: 80, display: "block" }}>
            <defs>
              <linearGradient id="costFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(155,38%,44%)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="hsl(155,38%,44%)" stopOpacity="0.04" />
              </linearGradient>
              <clipPath id="costClip">
                <rect x="0" y="0" width={m ? W : 0} height={H}
                      style={{ transition: "width 1.4s cubic-bezier(0.4,0,0.2,1)" }} />
              </clipPath>
            </defs>

            {/* Grid */}
            {[25,50,75].map(v => (
              <line key={v} x1="0" y1={H-(v/100)*H} x2={W} y2={H-(v/100)*H} stroke="hsl(155,20%,90%)" />
            ))}

            <path d={fill} fill="url(#costFill)" clipPath="url(#costClip)" />
            <path d={path} fill="none" stroke="hsl(155,38%,38%)" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" clipPath="url(#costClip)" />

            {/* Data point dots */}
            {pts.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="2.5"
                      fill="hsl(155,38%,36%)"
                      style={{
                        opacity: m ? 1 : 0,
                        transition: `opacity 0.3s ${300 + i * 100}ms`,
                      }} />
            ))}

            {/* Arrow at end showing it goes lower */}
            <text x={W - 2} y={pts[pts.length-1].y - 6} fontSize="9" fill="hsl(155,38%,42%)" textAnchor="end">↓ 93%</text>
          </svg>
        </div>

        {/* Year labels */}
        <div className="flex justify-between mt-1">
          {years.filter((_, i) => i % 2 === 0).map(y => (
            <span key={y} className="text-[10px] text-muted-foreground">{y}</span>
          ))}
        </div>

        <div className="mt-3 pt-2.5 border-t border-green-200/50 text-center">
          <p className="text-[11px] text-muted-foreground font-medium">
            Solar became the cheapest electricity source ever recorded
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── GRID BALANCING — supply vs demand live balance ─── */
function GridBalancing() {
  const m = useMounted(100);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!m) return;
    const t = setInterval(() => setTick(t => t + 1), 900);
    return () => clearInterval(t);
  }, [m]);

  /* Sources feed into the grid node, demand pulls from it */
  const sources = [
    { label: "Solar", pct: 38, color: "hsl(44 70% 56%)" },
    { label: "Wind",  pct: 22, color: "hsl(200 60% 52%)" },
    { label: "Gas",   pct: 40, color: "hsl(20 50% 54%)" },
  ];

  return (
    <div className="w-full rounded-2xl border border-green-200/50 overflow-hidden"
         style={{ background: "linear-gradient(160deg, hsl(155 25% 97%) 0%, hsl(90 12% 97%) 100%)" }}>
      <div className="p-5">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">
          The grid balances every source in real time
        </p>

        <div className="flex items-center gap-4">
          {/* Sources column */}
          <div className="space-y-2 flex-shrink-0">
            {sources.map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full transition-opacity duration-500"
                  style={{ background: s.color, opacity: m ? (tick % 2 === i % 2 ? 1 : 0.4) : 0 }}
                />
                <div className="text-[11px] font-semibold text-foreground w-10">{s.label}</div>
                <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: m ? `${s.pct}%` : "0%", background: s.color }}
                  />
                </div>
                <span className="text-[10px] text-muted-foreground">{s.pct}%</span>
              </div>
            ))}
          </div>

          {/* Grid node */}
          <div className="flex flex-col items-center gap-1 flex-shrink-0">
            <div
              className="w-12 h-12 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-500"
              style={{
                borderColor: "hsl(155 38% 46%)",
                background: m ? "hsl(155 38% 92%)" : "hsl(155 20% 97%)",
                color: "hsl(155 38% 28%)",
                boxShadow: m ? `0 0 ${8 + (tick % 2) * 4}px hsl(155 38% 54% / 0.3)` : "none",
              }}
            >
              GRID
            </div>
            <span className="text-[9px] text-muted-foreground uppercase tracking-wide font-bold">~60Hz</span>
          </div>

          {/* Arrow + demand */}
          <div className="flex-1 flex flex-col items-center gap-2">
            <div className="flex items-center gap-1 w-full">
              <div className="flex-1 h-px" style={{ background: "hsl(155 30% 74%)" }} />
              <div className="w-0 h-0"
                   style={{ borderTop: "4px solid transparent", borderBottom: "4px solid transparent", borderLeft: "6px solid hsl(155 30% 74%)" }} />
            </div>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border border-card-border bg-card">
              🏙
            </div>
            <span className="text-[10px] text-muted-foreground font-semibold uppercase">Demand</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-green-200/50 text-center">
          <p className="text-[11px] text-muted-foreground font-medium">
            Grid frequency is the heartbeat — if it drifts, the grid fails
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── SUN-CITY (existing, updated) ─── */
function SunCity() {
  const m = useMounted(80);
  return (
    <div className="w-full rounded-2xl overflow-hidden border border-green-900/10">
      <div className="px-5 pt-5 pb-0 flex flex-col items-center"
           style={{ background: "linear-gradient(180deg, hsl(155 30% 14%) 0%, hsl(160 25% 20%) 100%)" }}>
        <div
          className="relative mb-3 transition-all duration-700"
          style={{ opacity: m ? 1 : 0, transform: m ? "scale(1)" : "scale(0.8)" }}
        >
          <div className="w-12 h-12 rounded-full flex items-center justify-center"
               style={{ background: "linear-gradient(135deg, hsl(38 72% 62%) 0%, hsl(28 60% 55%) 100%)", boxShadow: "0 0 20px hsl(38 72% 62% / 0.3)" }}>
            <div className="w-6 h-6 rounded-full bg-amber-200/40" />
          </div>
        </div>
        <p className="text-green-300/50 text-[10px] font-bold uppercase tracking-widest mb-3">Sunset — supply falls</p>
        <div className="flex items-end justify-center gap-0.5 w-full">
          {[28,48,36,68,44,56,32,52,40,60,34].map((h,i) => (
            <div key={i} className="flex-1 max-w-8 rounded-t overflow-hidden transition-all duration-500"
                 style={{ height: m ? h : 0, background: "linear-gradient(180deg, hsl(160 20% 20%) 0%, hsl(160 25% 14%) 100%)", transitionDelay: `${i * 40}ms` }}>
              <div className="grid grid-cols-2 gap-px p-0.5 pt-1">
                {[0,1,2,3].map(j => (
                  <div key={j} className={`rounded-sm h-1 ${(i+j)%3!==0 ? "bg-amber-300/50" : "bg-green-900/40"}`} />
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

/* ─── SOLAR PANEL (existing, updated) ─── */
function SolarPanel() {
  const m = useMounted(80);
  return (
    <div className="w-full rounded-2xl overflow-hidden border border-green-200/50"
         style={{ background: "linear-gradient(180deg, hsl(155 25% 96%) 0%, hsl(155 20% 98%) 100%)" }}>
      <div className="p-5">
        <div className="flex justify-center mb-4">
          <div className="grid grid-cols-4 gap-1 p-2 rounded-xl border border-green-900/10"
               style={{ background: "hsl(160 30% 12%)" }}>
            {Array.from({length:12}).map((_,i) => (
              <div key={i} className="w-8 h-6 rounded border border-green-700/20 transition-opacity duration-300"
                   style={{ background: "linear-gradient(135deg, hsl(155 50% 22%) 0%, hsl(155 45% 18%) 100%)", opacity: m ? 1 : 0, transitionDelay: `${i * 50}ms` }}>
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-4 h-3 border border-green-400/15 rounded-sm" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 justify-center">
          {[0,1,2].map(i => (
            <div key={i} className="w-2 h-2 rounded-full transition-opacity duration-500"
                 style={{ background: "hsl(155 38% 50%)", opacity: m ? 1 : 0, transitionDelay: `${600 + i * 100}ms` }} />
          ))}
          <div className="flex-1 h-px transition-all duration-500"
               style={{ background: "hsl(155 38% 60%)", opacity: m ? 1 : 0, transitionDelay: "900ms" }} />
          <div className="text-[11px] font-bold bg-green-100 border border-green-200 px-2.5 py-1 rounded-full transition-opacity duration-300"
               style={{ color: "hsl(155 38% 28%)", opacity: m ? 1 : 0, transitionDelay: "1000ms" }}>
            ⚡ Instant
          </div>
          <div className="flex-1 h-px" style={{ background: "hsl(80 20% 74%)", opacity: m ? 1 : 0, transition: "opacity 0.3s 900ms" }} />
          <div className="w-2 h-2 rounded-full bg-muted border border-border" />
        </div>
        <p className="text-center text-muted-foreground text-[11px] font-medium mt-3 uppercase tracking-wide">
          Only when sunlight allows
        </p>
      </div>
    </div>
  );
}

/* ─── GAP CHART (existing, updated with animation) ─── */
function GapChart() {
  const m = useMounted(80);
  const supply = [2, 8, 28, 60, 90, 95, 88, 70, 42, 14, 2, 0];
  const demand = 55;
  return (
    <div className="w-full rounded-2xl overflow-hidden border border-border bg-card">
      <div className="p-4">
        <div className="relative" style={{ height: 100 }}>
          {[0,25,50,75,100].map(v => (
            <div key={v} className="absolute left-0 right-0 border-t border-slate-100" style={{ bottom: `${v}%` }} />
          ))}
          <div className="absolute left-0 right-0 flex items-center" style={{ bottom: `${demand}%` }}>
            <div className="flex-1 border-t border-dashed" style={{ borderColor: "hsl(160 20% 50%)" }} />
            <div className="ml-1 text-[10px] font-bold rounded px-1.5 py-0.5 whitespace-nowrap"
                 style={{ color: "hsl(155 38% 30%)", background: "hsl(155 30% 95%)" }}>
              demand
            </div>
          </div>
          <div className="absolute inset-0 flex items-end gap-px">
            {supply.map((v, i) => (
              <div key={i} className="flex-1 rounded-t-sm transition-all duration-500"
                   style={{
                     height: m ? `${v}%` : "0%",
                     background: "linear-gradient(180deg, hsl(150 38% 48%) 0%, hsl(155 38% 34%) 100%)",
                     transitionDelay: `${i * 60}ms`,
                   }} />
            ))}
          </div>
          <div className="absolute bottom-0 right-0 border-t border-dashed"
               style={{ width:"33%", height:`${demand}%`, background:"rgba(200,50,50,0.06)", borderColor:"rgba(200,50,50,0.3)" }} />
        </div>
        <div className="flex justify-between text-[10px] text-muted-foreground mt-1 px-0.5">
          {["6am","9am","12pm","3pm","6pm","9pm","12am"].map(t => <span key={t}>{t}</span>)}
        </div>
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

/* ─── SUN → EARTH HEAT FLOW (climate) ─── */
function SunEarthHeatFlow() {
  const m = useMounted(80);
  return (
    <div className="w-full rounded-2xl overflow-hidden border border-green-900/10"
         style={{ background: "linear-gradient(180deg, hsl(220 35% 10%) 0%, hsl(220 30% 16%) 100%)" }}>
      <div className="relative px-5 pt-5 pb-4" style={{ minHeight: 180 }}>
        {/* Sun */}
        <div
          className="absolute top-5 left-5 transition-all duration-700"
          style={{ opacity: m ? 1 : 0, transform: m ? "scale(1)" : "scale(0.7)" }}
        >
          <div className="w-12 h-12 rounded-full flex items-center justify-center"
               style={{ background: "linear-gradient(135deg, hsl(40 88% 64%) 0%, hsl(28 70% 52%) 100%)",
                        boxShadow: "0 0 24px hsl(40 88% 64% / 0.4)" }}>
            <div className="w-6 h-6 rounded-full bg-amber-100/40" />
          </div>
          <p className="text-amber-200/60 text-[9px] font-bold uppercase tracking-widest mt-1.5 text-center">Sun</p>
        </div>

        {/* Earth */}
        <div
          className="absolute bottom-6 right-5 transition-all duration-700"
          style={{ opacity: m ? 1 : 0, transform: m ? "scale(1)" : "scale(0.7)", transitionDelay: "150ms" }}
        >
          <div className="w-14 h-14 rounded-full"
               style={{ background: "radial-gradient(circle at 35% 30%, hsl(155 50% 52%) 0%, hsl(200 60% 38%) 60%, hsl(220 50% 22%) 100%)",
                        boxShadow: "0 0 16px hsl(155 50% 30% / 0.4), inset -4px -3px 12px rgba(0,0,0,0.4)" }} />
          <p className="text-green-200/60 text-[9px] font-bold uppercase tracking-widest mt-1.5 text-center">Earth</p>
        </div>

        {/* Animated rays from sun → earth */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="rayGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(40,88%,68%)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="hsl(40,80%,58%)" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((i) => (
            <line key={i}
              x1="14" y1="14"
              x2={m ? "82" : "14"} y2={m ? "76" : "14"}
              stroke="url(#rayGrad)"
              strokeWidth="0.5"
              strokeLinecap="round"
              style={{
                transition: `all 1.0s cubic-bezier(0.4,0,0.2,1) ${300 + i * 180}ms`,
                opacity: m ? 0.7 - i * 0.1 : 0,
                transform: `translate(${(i - 1.5) * 1.5}px, ${(i - 1.5) * 1.2}px)`,
              }}
            />
          ))}
        </svg>

        {/* Caption inside dark frame */}
        <div className="absolute bottom-2 left-0 right-0 text-center">
          <p className="text-amber-100/40 text-[10px] font-medium uppercase tracking-widest">
            Energy travels 93 million miles
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── ATMOSPHERE TRAPPING HEAT (climate / greenhouse effect) ─── */
function AtmosphereTrappingHeat() {
  const m = useMounted(80);
  return (
    <div className="w-full rounded-2xl overflow-hidden border border-green-900/10"
         style={{ background: "linear-gradient(180deg, hsl(220 38% 10%) 0%, hsl(200 30% 22%) 100%)" }}>
      <div className="relative px-5 pt-5 pb-4" style={{ minHeight: 200 }}>
        {/* Atmosphere arc (the "blanket") */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="atmoGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(200,40%,40%)" stopOpacity="0" />
              <stop offset="60%" stopColor="hsl(155,30%,46%)" stopOpacity="0.18" />
              <stop offset="100%" stopColor="hsl(155,30%,46%)" stopOpacity="0.32" />
            </linearGradient>
          </defs>
          <ellipse cx="100" cy="240" rx="120" ry="80" fill="url(#atmoGrad)"
                   style={{ opacity: m ? 1 : 0, transition: "opacity 0.8s 200ms" }} />
          <ellipse cx="100" cy="240" rx="120" ry="80" fill="none"
                   stroke="hsl(155,40%,58%)" strokeOpacity="0.3" strokeWidth="0.5"
                   style={{ opacity: m ? 1 : 0, transition: "opacity 0.8s 400ms" }} />
        </svg>

        {/* Earth surface (bottom curve) */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-72 h-32 rounded-full"
             style={{ background: "linear-gradient(180deg, hsl(155 40% 30%) 0%, hsl(155 50% 18%) 100%)",
                      boxShadow: "0 -2px 12px hsl(155 50% 20% / 0.4)" }} />

        {/* Incoming sun rays (down) */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200" preserveAspectRatio="none">
          {[20, 50, 80].map((x, i) => (
            <line key={`in-${i}`}
              x1={x} y1="0"
              x2={x + 4} y2={m ? 110 : 0}
              stroke="hsl(40,80%,62%)"
              strokeOpacity="0.55"
              strokeWidth="0.6"
              strokeLinecap="round"
              style={{ transition: `all 0.9s cubic-bezier(0.4,0,0.2,1) ${300 + i * 120}ms` }}
            />
          ))}

          {/* Outgoing heat rays (up — bouncing back from atmosphere) */}
          {[110, 140, 170].map((x, i) => (
            <g key={`out-${i}`}>
              <line
                x1={x} y1="120"
                x2={x - 2} y2={m ? 60 : 120}
                stroke="hsl(8,75%,58%)"
                strokeOpacity="0.6"
                strokeWidth="0.6"
                strokeLinecap="round"
                style={{ transition: `all 0.9s cubic-bezier(0.4,0,0.2,1) ${600 + i * 120}ms` }}
              />
              {/* Bounce mark — heat reflected back down */}
              <circle cx={x - 2} cy={m ? 62 : 120} r="1.4"
                      fill="hsl(8,75%,58%)" fillOpacity="0.7"
                      style={{ opacity: m ? 1 : 0, transition: `opacity 0.4s ${1100 + i * 120}ms` }} />
            </g>
          ))}
        </svg>

        {/* Labels */}
        <div className="absolute top-3 left-4 text-amber-200/70 text-[9px] font-bold uppercase tracking-widest">
          Sunlight in
        </div>
        <div className="absolute top-3 right-4 text-red-300/70 text-[9px] font-bold uppercase tracking-widest">
          Heat trapped
        </div>
        <div className="absolute bottom-2 left-0 right-0 text-center">
          <p className="text-green-200/55 text-[10px] font-medium uppercase tracking-widest">
            Greenhouse gases hold the heat in
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── BEFORE / AFTER HEAT TRAP (climate comparison) ─── */
function BeforeAfterHeatTrap() {
  const m = useMounted(80);

  const Panel = ({
    label, atmosphereOpacity, escapingRays, trappedRays, glow,
  }: { label: string; atmosphereOpacity: number; escapingRays: number; trappedRays: number; glow: string }) => (
    <div className="flex-1 rounded-xl overflow-hidden border border-green-900/15"
         style={{ background: "linear-gradient(180deg, hsl(220 38% 12%) 0%, hsl(210 30% 20%) 100%)" }}>
      <div className="relative" style={{ height: 140 }}>
        {/* Atmosphere band */}
        <div className="absolute left-0 right-0"
             style={{
               top: "30%", height: "20%",
               background: `linear-gradient(180deg, hsl(155 30% 50% / 0) 0%, hsl(155 30% 50% / ${atmosphereOpacity}) 50%, hsl(155 30% 50% / 0) 100%)`,
               transition: "opacity 0.8s",
             }} />
        {/* Earth surface */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-40 h-16 rounded-full"
             style={{ background: "linear-gradient(180deg, hsl(155 40% 28%) 0%, hsl(155 50% 16%) 100%)",
                      boxShadow: `0 -2px 14px ${glow}` }} />

        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Incoming */}
          {[30, 60].map((x, i) => (
            <line key={`in-${i}`}
              x1={x} y1="0"
              x2={x + 3} y2={m ? 70 : 0}
              stroke="hsl(40,80%,62%)" strokeOpacity="0.6"
              strokeWidth="0.7" strokeLinecap="round"
              style={{ transition: `all 0.8s ${200 + i * 100}ms` }}
            />
          ))}
          {/* Escaping (heat that gets out) */}
          {Array.from({ length: escapingRays }).map((_, i) => (
            <line key={`esc-${i}`}
              x1={45 + i * 8} y1="78"
              x2={43 + i * 8} y2={m ? 0 : 78}
              stroke="hsl(8,70%,58%)" strokeOpacity="0.55"
              strokeWidth="0.7" strokeLinecap="round"
              style={{ transition: `all 0.9s ${500 + i * 100}ms` }}
            />
          ))}
          {/* Trapped (bounces back down) */}
          {Array.from({ length: trappedRays }).map((_, i) => (
            <g key={`tr-${i}`}>
              <line
                x1={20 + i * 14} y1="78"
                x2={18 + i * 14} y2={m ? 42 : 78}
                stroke="hsl(8,75%,58%)" strokeOpacity="0.65"
                strokeWidth="0.7" strokeLinecap="round"
                style={{ transition: `all 0.9s ${500 + i * 100}ms` }}
              />
              <circle cx={18 + i * 14} cy={m ? 44 : 78} r="1.3"
                      fill="hsl(8,75%,58%)" fillOpacity="0.7"
                      style={{ opacity: m ? 1 : 0, transition: `opacity 0.3s ${1000 + i * 100}ms` }} />
            </g>
          ))}
        </svg>
      </div>
      <div className="px-3 py-2 border-t border-green-900/20 text-center">
        <p className="text-green-200/60 text-[10px] font-bold uppercase tracking-widest">{label}</p>
      </div>
    </div>
  );

  return (
    <div className="w-full">
      <div className="flex gap-2.5">
        <Panel label="Before" atmosphereOpacity={0.18} escapingRays={3} trappedRays={1} glow="hsl(155 50% 22% / 0.3)" />
        <Panel label="After" atmosphereOpacity={0.5} escapingRays={1} trappedRays={3} glow="hsl(8 60% 30% / 0.45)" />
      </div>
      <p className="text-center text-muted-foreground text-[11px] font-medium mt-3">
        More greenhouse gas — more heat held back
      </p>
    </div>
  );
}

/* ─── PLACEHOLDER (clean, editorial — for unknown visual keys) ─── */
function VisualPlaceholder({ visualKey }: { visualKey?: string }) {
  const m = useMounted(80);
  return (
    <div className="w-full rounded-2xl border border-border overflow-hidden"
         style={{ background: "linear-gradient(160deg, hsl(155 18% 97%) 0%, hsl(90 12% 96%) 100%)" }}>
      <div className="px-5 py-7 flex flex-col items-center gap-3">
        {/* Three minimal lines suggesting a diagram in progress */}
        <div className="flex items-end gap-1.5 h-10">
          {[0.4, 0.7, 1.0].map((s, i) => (
            <div key={i}
              className="w-1.5 rounded-full transition-all duration-700"
              style={{
                height: m ? `${s * 100}%` : "0%",
                background: "hsl(155 25% 60% / 0.45)",
                transitionDelay: `${i * 100}ms`,
              }}
            />
          ))}
        </div>
        <p className="text-[10px] font-bold text-muted-foreground/70 uppercase tracking-widest">
          Diagram coming soon
        </p>
        {visualKey ? (
          <p className="text-[10px] text-muted-foreground/45 font-mono">
            {visualKey}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/* ─── REGISTRY (single source of truth — easy to extend) ─── */
const VISUAL_REGISTRY: Partial<Record<VisualType, React.ComponentType>> = {
  // Energy
  "flow-diagram":   FlowDiagram,
  "solar-flow":     FlowDiagram,        // alias
  "day-night":      DayNightCurve,
  "storage-system": StorageSystem,
  "duck-curve":     DuckCurve,
  "cost-curve":     CostCurve,
  "grid-balancing": GridBalancing,
  "sun-city":       SunCity,
  "solar-panel":    SolarPanel,
  "gap-chart":      GapChart,
  "demand-supply-gap": GapChart,        // alias
  // Climate
  "sun-earth-heat-flow":      SunEarthHeatFlow,
  "atmosphere-trapping-heat": AtmosphereTrappingHeat,
  "before-after-heat-trap":   BeforeAfterHeatTrap,
};

/* ─── MAIN EXPORT ─── */
export function VisualCard({ type }: VisualCardProps) {
  const Component = VISUAL_REGISTRY[type];
  if (Component) return <Component />;
  return <VisualPlaceholder visualKey={type} />;
}
