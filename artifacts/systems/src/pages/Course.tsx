/* Course overview — visual journey through Energy Systems */
import { useNavigate } from "./navigation";
import { UserProgress, getLessonStatus, isLessonAvailable, getLevelProgress } from "../data/progress";
import { ENERGY_SYSTEMS_COURSE, Lesson } from "../data/courses";
import { ProgressLevel } from "../components/ProgressLevel";

interface CourseProps {
  progress: UserProgress;
}

function LessonRow({
  lesson,
  status,
  index,
  onPress,
}: {
  lesson: Lesson;
  status: "locked" | "unlocked" | "in-progress" | "completed";
  index: number;
  onPress: () => void;
}) {
  const isLocked = status === "locked";
  const isCompleted = status === "completed";
  const isActive = status === "unlocked" || status === "in-progress";

  return (
    <button
      onClick={onPress}
      disabled={isLocked}
      className={`w-full text-left flex items-center gap-4 p-4 rounded-2xl border transition-all tap-highlight
        ${isLocked ? "opacity-40 cursor-not-allowed border-border bg-card/50" : ""}
        ${isCompleted ? "bg-card border-card-border" : ""}
        ${isActive ? "bg-card border-primary/20 shadow-sm active:scale-[0.98]" : ""}
      `}
    >
      {/* Step indicator */}
      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0
        ${isCompleted ? "bg-gradient-to-br from-emerald-400 to-teal-500 shadow-sm shadow-emerald-100" : ""}
        ${isActive ? "bg-gradient-to-br from-primary to-violet-600 shadow-sm shadow-primary/20" : ""}
        ${isLocked ? "bg-muted border-2 border-border" : ""}
      `}>
        {isCompleted ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : isLocked ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        ) : (
          <span className="text-white font-bold text-sm">{index + 1}</span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className={`font-semibold text-sm leading-snug ${isLocked ? "text-muted-foreground" : "text-foreground"}`}>
          {lesson.title}
        </h3>
        {lesson.subtitle && (
          <p className="text-xs text-muted-foreground mt-0.5 truncate">{lesson.subtitle}</p>
        )}
        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-xs text-muted-foreground">{lesson.duration} min</span>
          {status === "in-progress" && (
            <span className="text-xs font-semibold text-primary">In progress</span>
          )}
          {isCompleted && (
            <span className="text-xs font-semibold text-emerald-600">+{lesson.xpReward} XP</span>
          )}
        </div>
      </div>

      {/* Arrow */}
      {!isLocked && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground flex-shrink-0">
          <path d="M9 18l6-6-6-6" />
        </svg>
      )}
    </button>
  );
}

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
      className={`text-left p-4 rounded-2xl border transition-all tap-highlight min-w-[200px]
        ${isLocked ? "opacity-40 cursor-not-allowed border-border bg-card/50" : ""}
        ${isCompleted ? "bg-card border-card-border" : ""}
        ${!isLocked && !isCompleted ? "bg-card border-primary/20 shadow-sm active:scale-[0.97]" : ""}
      `}
    >
      <div className="flex items-start gap-3 mb-2">
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0
          ${isCompleted ? "bg-emerald-100" : isLocked ? "bg-muted" : "bg-primary/10"}
        `}>
          {isCompleted ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : isLocked ? (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          )}
        </div>
        <div>
          <span className={`text-xs font-semibold uppercase tracking-wide ${isLocked ? "text-muted-foreground" : "text-primary"}`}>
            Deep Dive
          </span>
        </div>
      </div>
      <h4 className={`font-semibold text-sm leading-snug ${isLocked ? "text-muted-foreground" : "text-foreground"}`}>
        {lesson.title}
      </h4>
      {lesson.subtitle && (
        <p className="text-xs text-muted-foreground mt-1 leading-snug">{lesson.subtitle}</p>
      )}
      <p className="text-xs text-muted-foreground mt-2">{lesson.duration} min</p>
    </button>
  );
}

export function Course({ progress }: CourseProps) {
  const navigate = useNavigate();
  const course = ENERGY_SYSTEMS_COURSE;

  const coreLessons = course.lessons.filter((l) => l.type === "core");
  const deepDives = course.lessons.filter((l) => l.type === "deep-dive");

  const completedCore = coreLessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;

  const unlockedDeepDives = deepDives.filter((l) =>
    isLessonAvailable(l.id, progress.completedLessons)
  ).length;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Course hero */}
      <div className={`bg-gradient-to-br ${course.color} px-5 pt-12 pb-8 relative overflow-hidden`}>
        {/* Back button */}
        <button
          onClick={() => navigate("home")}
          className="mb-6 flex items-center gap-2 text-white/80 tap-highlight active:text-white"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          <span className="text-sm font-medium">Back</span>
        </button>

        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full bg-white/10" />

        <div className="relative z-10">
          <div className="text-4xl mb-4">{course.emoji}</div>
          <h1 className="text-2xl font-bold text-white">{course.title}</h1>
          <p className="text-white/80 text-sm mt-1">{course.subtitle}</p>

          <div className="flex items-center gap-4 mt-6">
            <div className="text-center">
              <p className="text-xl font-bold text-white">{completedCore}</p>
              <p className="text-xs text-white/70">done</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="text-xl font-bold text-white">{coreLessons.length}</p>
              <p className="text-xs text-white/70">lessons</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="text-xl font-bold text-white">{unlockedDeepDives}</p>
              <p className="text-xs text-white/70">unlocked</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pt-6 space-y-6">
        {/* Understanding level */}
        <div className="bg-card rounded-2xl border border-card-border p-4 shadow-sm">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            Level of understanding
          </p>
          <ProgressLevel completedLessons={progress.completedLessons} />
        </div>

        {/* Core path */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              Core path
            </h2>
            <span className="text-xs text-muted-foreground">In order</span>
          </div>
          <div className="space-y-2 relative">
            {/* Connecting line */}
            <div className="absolute left-[30px] top-11 bottom-11 w-0.5 bg-gradient-to-b from-primary/30 via-border to-transparent" />
            {coreLessons.map((lesson, i) => (
              <LessonRow
                key={lesson.id}
                lesson={lesson}
                status={getLessonStatus(lesson.id, progress)}
                index={i}
                onPress={() => navigate("lesson", lesson.id)}
              />
            ))}
          </div>
        </section>

        {/* Deep dives */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              Deep dives
            </h2>
            <span className="text-xs text-muted-foreground">
              {unlockedDeepDives} unlocked
            </span>
          </div>
          <div className="overflow-x-auto -mx-5 px-5">
            <div className="flex gap-3 pb-2" style={{ width: "max-content" }}>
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
