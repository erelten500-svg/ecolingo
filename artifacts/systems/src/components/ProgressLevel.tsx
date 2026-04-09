/* Understanding level indicator — compact and full variants */
import { UnderstandingLevel } from "../data/courses";
import { getLevelProgress } from "../data/progress";

interface ProgressLevelProps {
  completedLessons: string[];
  compact?: boolean;
}

const LEVELS: UnderstandingLevel[] = ["Beginner", "Understanding", "System Thinker", "Advanced"];

const LEVEL_META: Record<UnderstandingLevel, { color: string; bg: string; text: string; dot: string }> = {
  Beginner:       { color: "from-slate-400 to-slate-500", bg: "bg-slate-100", text: "text-slate-600", dot: "bg-slate-400" },
  Understanding:  { color: "from-blue-500 to-indigo-500", bg: "bg-blue-50",   text: "text-blue-700",  dot: "bg-blue-500" },
  "System Thinker": { color: "from-indigo-500 to-violet-600", bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-500" },
  Advanced:       { color: "from-violet-600 to-purple-700", bg: "bg-violet-50", text: "text-violet-700", dot: "bg-violet-600" },
};

export function ProgressLevel({ completedLessons, compact = false }: ProgressLevelProps) {
  const { level, progress, next } = getLevelProgress(completedLessons);
  const meta = LEVEL_META[level];

  if (compact) {
    return (
      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${meta.bg} ${meta.text}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
        {level}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold ${meta.bg} ${meta.text}`}>
          <span className={`w-2 h-2 rounded-full ${meta.dot}`} />
          {level}
        </div>
        {next && <span className="text-xs text-muted-foreground">Next: {next}</span>}
      </div>

      {/* Level track */}
      <div className="space-y-2">
        <div className="relative h-2 bg-muted rounded-full overflow-hidden">
          {/* Past levels fill */}
          <div
            className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${meta.color} transition-all duration-700`}
            style={{ width: `${Math.min(1, (LEVELS.indexOf(level) / (LEVELS.length - 1)) + progress / (LEVELS.length - 1)) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px]">
          {LEVELS.map((l) => (
            <span
              key={l}
              className={l === level
                ? "font-bold text-foreground"
                : LEVELS.indexOf(l) < LEVELS.indexOf(level)
                ? `font-medium ${meta.text}`
                : "text-muted-foreground/60"
              }
            >
              {l === "System Thinker" ? "Thinker" : l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
