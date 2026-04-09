/* Understanding level indicator component */
import { UnderstandingLevel } from "../data/courses";
import { getLevelProgress } from "../data/progress";

interface ProgressLevelProps {
  completedLessons: string[];
  compact?: boolean;
}

const LEVELS: UnderstandingLevel[] = ["Beginner", "Understanding", "System Thinker", "Advanced"];

const LEVEL_COLORS: Record<UnderstandingLevel, string> = {
  Beginner: "from-slate-400 to-slate-500",
  Understanding: "from-blue-400 to-indigo-500",
  "System Thinker": "from-indigo-500 to-violet-600",
  Advanced: "from-violet-500 to-purple-700",
};

const LEVEL_BG: Record<UnderstandingLevel, string> = {
  Beginner: "bg-slate-100 text-slate-600",
  Understanding: "bg-blue-50 text-blue-700",
  "System Thinker": "bg-indigo-50 text-indigo-700",
  Advanced: "bg-violet-50 text-violet-700",
};

export function ProgressLevel({ completedLessons, compact = false }: ProgressLevelProps) {
  const { level, progress, next } = getLevelProgress(completedLessons);

  if (compact) {
    return (
      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${LEVEL_BG[level]}`}>
        <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${LEVEL_COLORS[level]}`} />
        {level}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Level badge */}
      <div className="flex items-center justify-between">
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold ${LEVEL_BG[level]}`}>
          <span className={`w-2 h-2 rounded-full bg-gradient-to-br ${LEVEL_COLORS[level]}`} />
          {level}
        </div>
        {next && (
          <span className="text-xs text-muted-foreground">
            Next: {next}
          </span>
        )}
      </div>

      {/* Level track */}
      <div className="flex items-center gap-1">
        {LEVELS.map((l, i) => {
          const currentIndex = LEVELS.indexOf(level);
          const isPast = i < currentIndex;
          const isCurrent = i === currentIndex;
          return (
            <div key={l} className="flex items-center flex-1">
              <div
                className={`relative flex-1 h-1.5 rounded-full overflow-hidden ${
                  isPast
                    ? `bg-gradient-to-r ${LEVEL_COLORS[level]}`
                    : isCurrent
                    ? "bg-border"
                    : "bg-border opacity-40"
                }`}
              >
                {isCurrent && (
                  <div
                    className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${LEVEL_COLORS[level]} transition-all duration-700`}
                    style={{ width: `${progress * 100}%` }}
                  />
                )}
              </div>
              {i < LEVELS.length - 1 && (
                <div
                  className={`w-2 h-2 rounded-full mx-1 flex-shrink-0 ${
                    i < currentIndex
                      ? `bg-gradient-to-br ${LEVEL_COLORS[level]}`
                      : "bg-border"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Labels */}
      <div className="flex justify-between text-xs text-muted-foreground">
        {LEVELS.map((l) => (
          <span
            key={l}
            className={l === level ? "font-semibold text-foreground" : ""}
          >
            {l.split(" ")[0]}
          </span>
        ))}
      </div>
    </div>
  );
}
