/* Daily thought / trivia card for home screen */
import { DAILY_THOUGHTS } from "../data/courses";

interface DailyThoughtCardProps {
  className?: string;
}

export function DailyThoughtCard({ className = "" }: DailyThoughtCardProps) {
  /* Pick a thought based on day of year */
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  const thought = DAILY_THOUGHTS[dayOfYear % DAILY_THOUGHTS.length];

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-5 shadow-md shadow-indigo-200 ${className}`}>
      {/* Decorative circle */}
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/5" />
      <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/5" />

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-300" />
          <span className="text-xs font-semibold text-white/70 uppercase tracking-widest">
            Daily thought
          </span>
        </div>
        <blockquote className="text-white font-serif text-base leading-snug">
          "{thought.text}"
        </blockquote>
        <p className="text-white/50 text-xs mt-3 font-medium">
          — {thought.author}
        </p>
      </div>
    </div>
  );
}
