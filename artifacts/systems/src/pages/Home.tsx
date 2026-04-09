/* Home screen — premium hub, mobile-first */
import { useNavigate } from "./navigation";
import { UserProgress } from "../data/progress";
import { ENERGY_SYSTEMS_COURSE, COMING_SOON_COURSES } from "../data/courses";
import { getLessonStatus, getLevelProgress } from "../data/progress";
import { DailyThoughtCard } from "../components/DailyThoughtCard";

interface HomeProps {
  progress: UserProgress;
}

const LEVEL_EMOJIS: Record<string, string> = {
  Beginner: "🌱",
  Understanding: "💡",
  "System Thinker": "🔭",
  Advanced: "⚡",
};

export function Home({ progress }: HomeProps) {
  const navigate = useNavigate();
  const { level, progress: levelFraction, next } = getLevelProgress(progress.completedLessons);

  const coreLessons = ENERGY_SYSTEMS_COURSE.lessons.filter((l) => l.type === "core");
  const completedCount = coreLessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;

  // Find the best candidate for "continue" — in-progress first, else first unlocked
  const continueLesson = ENERGY_SYSTEMS_COURSE.lessons.find((l) => {
    const status = getLessonStatus(l.id, progress);
    return status === "in-progress";
  }) ?? ENERGY_SYSTEMS_COURSE.lessons.find((l) => {
    const status = getLessonStatus(l.id, progress);
    return status === "unlocked";
  });

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Morning" : hour < 18 ? "Afternoon" : "Evening";

  return (
    <div className="min-h-screen bg-background pb-24 overflow-x-hidden">

      {/* ── Top hero header ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-5 pt-14 pb-8">
        {/* Ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-48 h-32 bg-violet-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex items-start justify-between">
          <div className="anim-fade-up">
            <p className="text-indigo-300/70 text-sm font-medium tracking-wide">
              {greeting}
            </p>
            <h1 className="text-white text-3xl font-bold tracking-tight mt-0.5">
              Systems
            </h1>
            {progress.totalXP > 0 && (
              <p className="text-indigo-300/60 text-xs mt-1 font-medium">
                {progress.totalXP} XP · {completedCount} lesson{completedCount !== 1 ? "s" : ""} done
              </p>
            )}
          </div>

          {/* Streak */}
          <div className="anim-fade-up delay-100 flex flex-col items-center bg-white/10 border border-white/10 rounded-2xl px-3.5 py-2.5 backdrop-blur-sm">
            <span className="text-xl leading-none">🔥</span>
            <span className="text-white font-bold text-lg leading-none mt-1">{progress.streak}</span>
            <span className="text-white/40 text-[10px] font-medium uppercase tracking-wider mt-0.5">streak</span>
          </div>
        </div>

        {/* Level chip */}
        <div className="relative z-10 mt-5 anim-fade-up delay-200">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-3 py-1.5 backdrop-blur-sm">
            <span className="text-sm">{LEVEL_EMOJIS[level]}</span>
            <span className="text-white/90 text-xs font-semibold">{level}</span>
            <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-300 rounded-full transition-all duration-700"
                style={{ width: `${levelFraction * 100}%` }}
              />
            </div>
            {next && <span className="text-white/40 text-[10px] font-medium">→ {next.split(" ")[0]}</span>}
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="px-4 pt-5 space-y-5">

        {/* Continue learning */}
        {continueLesson && (
          <div className="anim-fade-up delay-100">
            <button
              onClick={() => navigate("lesson", continueLesson.id)}
              className="w-full text-left bg-card border border-card-border rounded-2xl shadow-md card-press tap-highlight overflow-hidden"
            >
              {/* Colored top accent */}
              <div className="h-1 w-full bg-gradient-to-r from-primary via-violet-500 to-indigo-600" />
              <div className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-sm text-xl">
                  ⚡
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground font-medium mb-0.5">
                    {getLessonStatus(continueLesson.id, progress) === "in-progress" ? "Resume" : "Next up"}
                  </p>
                  <h3 className="font-semibold text-foreground text-sm leading-snug">
                    {continueLesson.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-violet-500 rounded-full"
                        style={{
                          width: `${
                            progress.inProgressLesson === continueLesson.id && continueLesson.cards.length > 0
                              ? Math.round((progress.inProgressCard / (continueLesson.cards.length - 1)) * 100)
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{continueLesson.duration} min</span>
                  </div>
                </div>
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-sm shadow-primary/30 flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="none">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
              </div>
            </button>
          </div>
        )}

        {/* Daily thought */}
        <div className="anim-fade-up delay-200">
          <DailyThoughtCard />
        </div>

        {/* Explore header */}
        <div className="anim-fade-up delay-300 pt-1">
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="font-bold text-foreground text-base">Explore courses</h2>
            <span className="text-xs text-muted-foreground">{COMING_SOON_COURSES.length + 1} topics</span>
          </div>

          {/* Energy Systems — hero card */}
          <button
            onClick={() => navigate("course", ENERGY_SYSTEMS_COURSE.id)}
            className="w-full text-left card-press tap-highlight mb-3"
          >
            <div className="rounded-2xl overflow-hidden relative shadow-md">
              {/* Gradient bg */}
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-5">
                {/* Orb decoration */}
                <div className="absolute -top-4 -right-4 w-28 h-28 bg-white/10 rounded-full" />
                <div className="absolute bottom-0 right-8 w-16 h-16 bg-white/5 rounded-full" />

                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl mb-3">
                      ⚡
                    </div>
                    <h3 className="font-bold text-white text-lg leading-tight">
                      {ENERGY_SYSTEMS_COURSE.title}
                    </h3>
                    <p className="text-white/75 text-sm mt-0.5">
                      {ENERGY_SYSTEMS_COURSE.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-1 mt-1">
                    <span className="bg-white/20 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                      Available
                    </span>
                    <span className="text-white/60 text-xs">{coreLessons.length} lessons</span>
                  </div>
                </div>

                {/* Progress bar */}
                {completedCount > 0 && (
                  <div className="relative z-10 mt-4">
                    <div className="flex justify-between text-white/60 text-xs mb-1">
                      <span>{completedCount}/{coreLessons.length} complete</span>
                      <span>{Math.round((completedCount / coreLessons.length) * 100)}%</span>
                    </div>
                    <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white rounded-full transition-all duration-700"
                        style={{ width: `${(completedCount / coreLessons.length) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </button>

          {/* Coming soon courses — horizontal row */}
          <div className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4" style={{ scrollbarWidth: "none" }}>
            {COMING_SOON_COURSES.map((course, i) => (
              <div
                key={course.id}
                className="flex-shrink-0 w-44 rounded-2xl border border-border bg-card p-4 opacity-60"
              >
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-lg mb-3 opacity-60`}>
                  {course.emoji}
                </div>
                <h4 className="font-semibold text-sm text-foreground leading-tight">{course.title}</h4>
                <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{course.subtitle}</p>
                <div className="flex items-center gap-1 mt-3">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-muted-foreground">
                    <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span className="text-[11px] text-muted-foreground font-medium">Soon</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
