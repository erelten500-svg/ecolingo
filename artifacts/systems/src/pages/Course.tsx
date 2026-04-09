/* Course overview — visual journey through Energy Systems */
import { useNavigate } from "./navigation";
import { UserProgress, getLessonStatus, isLessonAvailable, getLevelProgress } from "../data/progress";
import { ENERGY_SYSTEMS_COURSE, Lesson } from "../data/courses";

interface CourseProps {
  progress: UserProgress;
}

/* Core lesson row — clean, clear status */
function LessonRow({
  lesson,
  status,
  index,
  isLast,
  onPress,
}: {
  lesson: Lesson;
  status: "locked" | "unlocked" | "in-progress" | "completed";
  index: number;
  isLast: boolean;
  onPress: () => void;
}) {
  const isLocked = status === "locked";
  const isCompleted = status === "completed";
  const isActive = status === "unlocked" || status === "in-progress";

  return (
    <div className="relative flex gap-3">
      {/* Connector line */}
      {!isLast && (
        <div
          className={`absolute left-5 top-11 w-0.5 h-full -mb-2 ${
            isCompleted ? "bg-primary/30" : "bg-border"
          }`}
          style={{ height: "calc(100% - 20px)" }}
        />
      )}

      {/* Status node */}
      <div className="flex-shrink-0 mt-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center relative z-10
          ${isCompleted ? "bg-gradient-to-br from-emerald-400 to-teal-500 shadow-md shadow-emerald-200/50" : ""}
          ${isActive ? "bg-gradient-to-br from-primary to-violet-600 shadow-md shadow-primary/25" : ""}
          ${isLocked ? "bg-card border-2 border-border" : ""}
        `}>
          {isCompleted && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
          {isActive && (
            <span className="text-white font-bold text-sm">{index + 1}</span>
          )}
          {isLocked && (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-border">
              <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          )}
        </div>
      </div>

      {/* Card */}
      <button
        onClick={onPress}
        disabled={isLocked}
        className={`flex-1 min-w-0 mb-2 text-left rounded-2xl border p-4 transition-all card-press tap-highlight
          ${isLocked ? "opacity-40 cursor-not-allowed border-border bg-card/60" : ""}
          ${isCompleted ? "border-card-border bg-card shadow-sm" : ""}
          ${isActive ? "border-primary/25 bg-card shadow-md shadow-primary/5 active:border-primary/40" : ""}
        `}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className={`font-semibold text-[14px] leading-snug ${isLocked ? "text-muted-foreground" : "text-foreground"}`}>
              {lesson.title}
            </h3>
            {lesson.subtitle && (
              <p className={`text-[12px] mt-0.5 leading-snug ${isLocked ? "text-muted-foreground/60" : "text-muted-foreground"}`}>
                {lesson.subtitle}
              </p>
            )}
            <div className="flex items-center gap-2.5 mt-2">
              <span className="text-xs text-muted-foreground/70">{lesson.duration} min</span>
              {status === "in-progress" && (
                <span className="text-[11px] font-bold text-primary bg-primary/8 px-2 py-0.5 rounded-full">
                  In progress
                </span>
              )}
              {isCompleted && (
                <span className="text-[11px] font-semibold text-emerald-600">
                  +{lesson.xpReward} XP
                </span>
              )}
            </div>
          </div>
          {!isLocked && (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`mt-0.5 flex-shrink-0 ${isActive ? "text-primary/60" : "text-muted-foreground/40"}`}>
              <path d="M9 18l6-6-6-6" />
            </svg>
          )}
        </div>
      </button>
    </div>
  );
}

/* Deep dive compact card */
function DeepDiveCard({
  lesson,
  status,
  onPress,
}: {
  lesson: Lesson;
  status: "locked" | "unlocked" | "in-progress" | "completed";
  onPress: () => void;
}) {
  const isLocked = status === "locked";
  const isCompleted = status === "completed";

  return (
    <button
      onClick={onPress}
      disabled={isLocked}
      className={`text-left p-4 rounded-2xl border transition-all tap-highlight w-48 flex-shrink-0
        ${isLocked ? "opacity-40 cursor-not-allowed border-border bg-card/60" : ""}
        ${isCompleted ? "border-card-border bg-card shadow-sm" : ""}
        ${!isLocked && !isCompleted ? "border-primary/20 bg-card shadow-md shadow-primary/5 active:scale-[0.97]" : ""}
      `}
    >
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-3
        ${isCompleted ? "bg-emerald-100" : isLocked ? "bg-muted" : "bg-indigo-100"}
      `}>
        {isCompleted ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
        ) : isLocked ? (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground/60"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
        )}
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-widest block mb-1 ${isLocked ? "text-muted-foreground/50" : "text-primary/70"}`}>
        Deep dive
      </span>
      <h4 className={`font-semibold text-[13px] leading-snug mb-1 ${isLocked ? "text-muted-foreground" : "text-foreground"}`}>
        {lesson.title}
      </h4>
      <p className="text-[11px] text-muted-foreground leading-snug">{lesson.duration} min</p>
    </button>
  );
}

export function Course({ progress }: CourseProps) {
  const navigate = useNavigate();
  const course = ENERGY_SYSTEMS_COURSE;

  const coreLessons = course.lessons.filter((l) => l.type === "core");
  const deepDives = course.lessons.filter((l) => l.type === "deep-dive");

  const completedCore = coreLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
  const unlockedDeepDives = deepDives.filter((l) => isLessonAvailable(l.id, progress.completedLessons)).length;
  const { level, progress: levelFraction } = getLevelProgress(progress.completedLessons);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* ── Hero ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-orange-600 px-5 pt-12 pb-8">
        <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/10" />
        <div className="absolute bottom-0 left-1/3 w-24 h-24 rounded-full bg-white/5" />

        <button
          onClick={() => navigate("home")}
          className="relative z-10 flex items-center gap-1.5 text-white/80 mb-7 tap-highlight active:text-white"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
          <span className="text-sm font-medium">Back</span>
        </button>

        <div className="relative z-10">
          <div className="text-4xl mb-4 anim-float">{course.emoji}</div>
          <h1 className="text-[26px] font-bold text-white leading-tight">{course.title}</h1>
          <p className="text-white/75 text-sm mt-1 leading-snug">{course.subtitle}</p>

          {/* Progress ring-style */}
          <div className="mt-5 flex items-center gap-5">
            <div>
              <span className="text-2xl font-bold text-white">{completedCore}</span>
              <span className="text-white/50 text-sm ml-1">/ {coreLessons.length}</span>
              <p className="text-white/60 text-xs mt-0.5">lessons done</p>
            </div>
            <div className="h-8 w-px bg-white/20" />
            <div>
              <span className="text-2xl font-bold text-white">{unlockedDeepDives}</span>
              <p className="text-white/60 text-xs mt-0.5">deep dives unlocked</p>
            </div>
          </div>

          {/* Level pill */}
          <div className="mt-4 inline-flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-3 py-1.5 backdrop-blur-sm">
            <span className="text-white text-xs font-semibold">{level}</span>
            <div className="w-20 h-1 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full" style={{ width: `${levelFraction * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="px-4 pt-6 space-y-6">

        {/* Core path */}
        <section>
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-bold text-foreground text-base">Core path</h2>
            <span className="text-xs text-muted-foreground">In order</span>
          </div>
          <div className="space-y-0">
            {coreLessons.map((lesson, i) => (
              <LessonRow
                key={lesson.id}
                lesson={lesson}
                status={getLessonStatus(lesson.id, progress)}
                index={i}
                isLast={i === coreLessons.length - 1}
                onPress={() => navigate("lesson", lesson.id)}
              />
            ))}
          </div>
        </section>

        {/* Deep dives */}
        <section>
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-bold text-foreground text-base">Deep dives</h2>
            {unlockedDeepDives === 0 ? (
              <span className="text-xs text-muted-foreground">Unlock by completing lessons</span>
            ) : (
              <span className="text-xs text-emerald-600 font-semibold">{unlockedDeepDives} available</span>
            )}
          </div>
          <div className="overflow-x-auto -mx-4 px-4" style={{ scrollbarWidth: "none" }}>
            <div className="flex gap-3 pb-2">
              {deepDives.map((lesson) => (
                <DeepDiveCard
                  key={lesson.id}
                  lesson={lesson}
                  status={getLessonStatus(lesson.id, progress)}
                  onPress={() => navigate("lesson", lesson.id)}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
