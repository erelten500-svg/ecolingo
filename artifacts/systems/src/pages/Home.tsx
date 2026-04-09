/* Home screen — main hub with streak, continue learning, explore courses */
import { useNavigate } from "./navigation";
import { UserProgress } from "../data/progress";
import { ENERGY_SYSTEMS_COURSE, COMING_SOON_COURSES } from "../data/courses";
import { getLessonStatus, getLevelProgress } from "../data/progress";
import { DailyThoughtCard } from "../components/DailyThoughtCard";
import { ProgressLevel } from "../components/ProgressLevel";

interface HomeProps {
  progress: UserProgress;
}

export function Home({ progress }: HomeProps) {
  const navigate = useNavigate();
  const { level } = getLevelProgress(progress.completedLessons);

  // Find continue lesson (in-progress or next available)
  const continueLesson = ENERGY_SYSTEMS_COURSE.lessons.find((l) => {
    const status = getLessonStatus(l.id, progress);
    return status === "in-progress" || status === "unlocked";
  });

  const coreLessons = ENERGY_SYSTEMS_COURSE.lessons.filter((l) => l.type === "core");
  const completedCount = coreLessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="px-5 pt-14 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">{greeting}</p>
            <h1 className="text-2xl font-bold text-foreground mt-0.5">Systems</h1>
          </div>

          {/* Streak badge */}
          <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-2xl px-3 py-2">
            <span className="text-lg">🔥</span>
            <div className="text-right">
              <p className="text-xs text-amber-600/70 leading-none">streak</p>
              <p className="text-base font-bold text-amber-700 leading-tight">{progress.streak}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 space-y-6">
        {/* Continue Learning */}
        {continueLesson && (
          <section>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
              Continue Learning
            </h2>
            <button
              onClick={() => navigate("lesson", continueLesson.id)}
              className="w-full text-left bg-card rounded-2xl border border-card-border p-4 shadow-sm active:scale-[0.98] transition-transform tap-highlight hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0 text-xl shadow-sm shadow-amber-200">
                  ⚡
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground font-medium mb-1">Energy Systems</p>
                  <h3 className="font-semibold text-foreground text-sm leading-snug">
                    {continueLesson.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-violet-500 rounded-full transition-all"
                        style={{
                          width: `${
                            progress.inProgressLesson === continueLesson.id
                              ? Math.round((progress.inProgressCard / Math.max(continueLesson.cards.length - 1, 1)) * 100)
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{continueLesson.duration} min</span>
                  </div>
                </div>
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary ml-0.5">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
              </div>
            </button>
          </section>
        )}

        {/* Understanding level */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              Your understanding
            </h2>
            <span className="text-xs text-muted-foreground">
              {completedCount}/{coreLessons.length} lessons
            </span>
          </div>
          <div className="bg-card rounded-2xl border border-card-border p-4 shadow-sm">
            <ProgressLevel completedLessons={progress.completedLessons} />
          </div>
        </section>

        {/* Daily thought */}
        <section>
          <DailyThoughtCard />
        </section>

        {/* Explore courses */}
        <section>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            Explore
          </h2>
          <div className="space-y-3">
            {/* Energy Systems — available */}
            <button
              onClick={() => navigate("course", ENERGY_SYSTEMS_COURSE.id)}
              className="w-full text-left bg-card rounded-2xl border border-card-border p-4 shadow-sm active:scale-[0.98] transition-transform tap-highlight hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${ENERGY_SYSTEMS_COURSE.color} flex items-center justify-center text-2xl shadow-sm flex-shrink-0`}>
                  {ENERGY_SYSTEMS_COURSE.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground">{ENERGY_SYSTEMS_COURSE.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{ENERGY_SYSTEMS_COURSE.subtitle}</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-xs text-emerald-600 font-medium">Available now</span>
                  </div>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground flex-shrink-0">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            </button>

            {/* Coming soon courses */}
            {COMING_SOON_COURSES.map((course) => (
              <div
                key={course.id}
                className="w-full bg-card/60 rounded-2xl border border-card-border p-4 opacity-60"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center text-2xl flex-shrink-0 opacity-50`}>
                    {course.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground">{course.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{course.subtitle}</p>
                    <div className="flex items-center gap-1.5 mt-2">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-muted-foreground">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                      <span className="text-xs text-muted-foreground font-medium">Coming soon</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* XP */}
        <div className="flex items-center justify-center gap-2 py-2">
          <span className="text-sm font-bold text-primary">{progress.totalXP}</span>
          <span className="text-xs text-muted-foreground font-medium">total XP</span>
        </div>
      </div>
    </div>
  );
}
