/* Daily thought — forest, editorial, thinking space */
import { DAILY_THOUGHTS } from "../data/courses";

interface DailyThoughtCardProps {
  className?: string;
}

export function DailyThoughtCard({ className = "" }: DailyThoughtCardProps) {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  const thought = DAILY_THOUGHTS[dayOfYear % DAILY_THOUGHTS.length];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-green-900/20 ${className}`}
      style={{ background: "linear-gradient(155deg, hsl(160 30% 10%) 0%, hsl(155 35% 14%) 55%, hsl(140 28% 17%) 100%)" }}
    >
      {/* Subtle background texture */}
      <div className="absolute top-0 right-0 w-36 h-36 opacity-[0.04]"
           style={{ background: "radial-gradient(circle, #6ee7b7 0%, transparent 70%)", transform: "translate(20%, -20%)" }} />

      {/* Large background quote glyph */}
      <div
        className="absolute top-1 right-5 text-green-300/8 font-serif leading-none select-none pointer-events-none"
        style={{ fontSize: 120, fontFamily: "Georgia, serif", lineHeight: 1 }}
      >
        "
      </div>

      <div className="relative z-10 p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-4 rounded-full bg-green-400/50" />
          <span className="text-[11px] font-semibold text-green-300/60 uppercase tracking-[0.14em]">
            Today's idea
          </span>
        </div>

        <blockquote className="font-serif text-white/90 text-[17px] leading-[1.58] italic">
          "{thought.text}"
        </blockquote>

        <p className="text-green-300/35 text-[11px] mt-4 font-medium tracking-wide uppercase">
          Energy Systems
        </p>
      </div>
    </div>
  );
}
