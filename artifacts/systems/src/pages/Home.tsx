/* Home — calm, editorial, sustainability-forward */
import { useNavigate } from "./navigation";
import { UserProgress } from "../data/progress";
import { ENERGY_SYSTEMS_COURSE, COMING_SOON_COURSES } from "../data/courses";
import { getLessonStatus, getLevelProgress } from "../data/progress";
import { DailyThoughtCard } from "../components/DailyThoughtCard";

interface HomeProps {
  progress: UserProgress;
}

const LEVEL_GLYPHS: Record<string, string> = {
  Beginner:         "◎",
  Understanding:    "◉",
  "System Thinker": "⊕",
  Advanced:         "✦",
};

export function Home({ progress }: HomeProps) {
  const navigate = useNavigate();
  const { level, progress: levelFraction } = getLevelProgress(progress.completedLessons);

  const coreLessons = ENERGY_SYSTEMS_COURSE.lessons.filter((l) => l.type === "core");
  const completedCount = coreLessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;

  const continueLesson = ENERGY_SYSTEMS_COURSE.lessons.find((l) => {
    const status = getLessonStatus(l.id, progress);
    return status === "in-progress";
  }) ?? ENERGY_SYSTEMS_COURSE.lessons.find((l) => {
    const status = getLessonStatus(l.id, progress);
    return status === "unlocked";
  });

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="min-h-screen bg-background pb-28 overflow-x-hidden">

      {/* ── Header — deep forest, editorial ── */}
      <div
        className="relative overflow-hidden px-5 pt-14 pb-10"
        style={{ background: "linear-gradient(160deg, hsl(160 30% 9%) 0%, hsl(155 35% 13%) 60%, hsl(140 28% 16%) 100%)" }}
      >
        {/* Subtle texture orbs */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-[0.06]"
             style={{ background: "radial-gradient(circle, #6ee7b7 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-48 h-40 rounded-full opacity-[0.04]"
             style={{ background: "radial-gradient(circle, #86efac 0%, transparent 70%)", transform: "translate(-20%, 30%)" }} />

        <div className="relative z-10 flex items-start justify-between">
          <div className="anim-fade-up">
            <p className="text-green-300/50 text-[13px] font-medium tracking-wide">{greeting}</p>
            <h1 className="text-white text-[28px] font-bold tracking-tight mt-0.5 leading-tight">
              Systems
            </h1>
          </div>

          {/* Streak — quiet, elegant */}
          <div className="anim-fade-up delay-100 flex flex-col items-center bg-white/8 border border-white/10 rounded-xl px-3 py-2 backdrop-blur-sm">
            <span className="text-base leading-none">🌱</span>
            <span className="text-white font-bold text-base leading-none mt-1">{progress.streak}</span>
            <span className="text-white/35 text-[10px] font-medium uppercase tracking-wider mt-0.5">days</span>
          </div>
        </div>

        {/* Level — more editorial */}
        <div className="relative z-10 mt-6 anim-fade-up delay-200">
          <div className="flex items-center gap-2.5">
            <span className="text-green-300/70 text-[13px] tabular-nums font-semibold">{LEVEL_GLYPHS[level]}</span>
            <span className="text-white/60 text-[12px] font-medium">{level}</span>
            <div className="flex-1 max-w-28 h-px bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-300/50 rounded-full transition-all duration-700"
                style={{ width: `${levelFraction * 100}%` }}
              />
            </div>
            {completedCount > 0 && (
              <span className="text-white/30 text-[11px]">{completedCount} / {coreLessons.length} complete</span>
            )}
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="px-4 pt-5 space-y-4">

        {/* Continue / next up */}
        {continueLesson && (
          <div className="anim-fade-up delay-100">
            <button
              onClick={() => navigate("lesson", continueLesson.id)}
              className="w-full text-left bg-card border border-card-border rounded-2xl card-press tap-highlight overflow-hidden"
              style={{ boxShadow: "0 2px 12px rgba(20,60,30,0.07)" }}
            >
              <div className="flex items-center gap-4 p-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                  style={{ background: "linear-gradient(135deg, hsl(155 38% 28%) 0%, hsl(155 35% 36%) 100%)" }}
                >
                  ⚡
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-muted-foreground font-semibold uppercase tracking-[0.08em] mb-0.5">
                    {getLessonStatus(continueLesson.id, progress) === "in-progress" ? "Resume" : "Next lesson"}
                  </p>
                  <h3 className="font-semibold text-foreground text-[14px] leading-snug">
                    {continueLesson.title}
                  </h3>
                  <p className="text-[12px] text-muted-foreground mt-0.5">{continueLesson.duration} min</p>
                </div>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "hsl(155 38% 28%)" }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
              </div>
              {/* Thin progress line at bottom */}
              {getLessonStatus(continueLesson.id, progress) === "in-progress" && (
                <div className="h-[2px] w-full bg-muted">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      background: "hsl(155 38% 36%)",
                      width: `${Math.round(
                        ((progress.inProgressLesson === continueLesson.id ? progress.inProgressCard : 0) /
                          Math.max(1, continueLesson.cards.length - 1)) * 100
                      )}%`,
                    }}
                  />
                </div>
              )}
            </button>
          </div>
        )}

        {/* Daily thought */}
        <div className="anim-fade-up delay-200">
          <DailyThoughtCard />
        </div>

        {/* Explore */}
        <div className="anim-fade-up delay-300 pt-1">
          <div className="flex items-baseline justify-between mb-3.5">
            <h2 className="font-semibold text-foreground text-[15px] tracking-tight">Courses</h2>
            <span className="text-[12px] text-muted-foreground">{COMING_SOON_COURSES.length + 1} available</span>
          </div>

          {/* Energy Systems — primary card, green + restrained */}
          <button
            onClick={() => navigate("course", ENERGY_SYSTEMS_COURSE.id)}
            className="w-full text-left card-press tap-highlight mb-3 block"
          >
            <div
              className="rounded-2xl overflow-hidden relative border border-green-200/60"
              style={{ background: "linear-gradient(145deg, hsl(155 35% 94%) 0%, hsl(100 20% 92%) 100%)" }}
            >
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-base mb-3 border border-green-200"
                      style={{ background: "hsl(155 38% 28%)", color: "white" }}
                    >
                      ⚡
                    </div>
                    <h3 className="font-bold text-[17px] leading-snug text-foreground">
                      {ENERGY_SYSTEMS_COURSE.title}
                    </h3>
                    <p className="text-[13px] text-muted-foreground mt-0.5 leading-snug">
                      {ENERGY_SYSTEMS_COURSE.subtitle}
                    </p>
                  </div>
                  <div className="ml-4 flex flex-col items-end gap-1">
                    <span
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full border text-white"
                      style={{ background: "hsl(155 38% 28%)", borderColor: "hsl(155 38% 24%)" }}
                    >
                      Open
                    </span>
                    <span className="text-[11px] text-muted-foreground">{coreLessons.length} lessons</span>
                  </div>
                </div>

                {/* Progress */}
                {completedCount > 0 && (
                  <div className="mt-4 pt-4 border-t border-green-200/50">
                    <div className="flex justify-between text-[11px] text-muted-foreground mb-1.5">
                      <span>{completedCount} of {coreLessons.length} lessons</span>
                      <span>{Math.round((completedCount / coreLessons.length) * 100)}%</span>
                    </div>
                    <div className="h-[3px] bg-green-200/60 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${(completedCount / coreLessons.length) * 100}%`, background: "hsl(155 38% 34%)" }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </button>

          {/* Coming soon — minimal row */}
          <div className="overflow-x-auto -mx-4 px-4 flex gap-3 pb-2" style={{ scrollbarWidth: "none" }}>
            {COMING_SOON_COURSES.map((course) => (
              <div key={course.id} className="flex-shrink-0 w-40 rounded-2xl border border-border bg-card p-4 opacity-50">
                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-base mb-3 text-muted-foreground">
                  {course.emoji}
                </div>
                <h4 className="font-semibold text-[13px] text-foreground leading-snug">{course.title}</h4>
                <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">{course.subtitle}</p>
                <p className="text-[10px] text-muted-foreground/60 font-semibold uppercase tracking-widest mt-3">Coming soon</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
