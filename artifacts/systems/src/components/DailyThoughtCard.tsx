/* Daily thought card — warm, serif, typographic */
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
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-135deg ${className}`}
         style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)" }}>
      {/* Decorative quote mark */}
      <div className="absolute top-3 right-4 text-indigo-300/15 font-serif leading-none select-none pointer-events-none"
           style={{ fontSize: 96, fontFamily: "Georgia, serif", lineHeight: 1 }}>
        "
      </div>

      <div className="relative z-10 p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-4 h-4 rounded bg-amber-400/20 border border-amber-400/30 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          </div>
          <span className="text-[11px] font-semibold text-indigo-300/70 uppercase tracking-[0.12em]">
            Today's idea
          </span>
        </div>

        <blockquote className="font-serif text-white text-[17px] leading-[1.55] italic">
          "{thought.text}"
        </blockquote>

        <p className="text-indigo-300/50 text-xs mt-4 font-medium tracking-wide">
          Energy Systems
        </p>
      </div>
    </div>
  );
}
