/* Course overview — sage green, editorial journey map */
import { useNavigate } from "./navigation";
import { UserProgress, getLessonStatus, isLessonAvailable, getLevelProgress } from "../data/progress";
import { ENERGY_SYSTEMS_COURSE, Lesson } from "../data/courses";

interface CourseProps {
  progress: UserProgress;
}

/* Elegant lesson node + row */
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

  /* Node visual */
  const NodeEl = () => {
    if (isCompleted) return (
      <div className="w-8 h-8 rounded-full flex items-center justify-center border-2 border-green-600/80 bg-green-50">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="hsl(155 38% 28%)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
    );
    if (isActive) return (
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center border-2"
        style={{ background: "hsl(155 38% 28%)", borderColor: "hsl(155 38% 22%)" }}
      >
        <span className="text-white font-bold text-[12px]">{index + 1}</span>
      </div>
    );
    return (
      <div className="w-8 h-8 rounded-full flex items-center justify-center border border-border bg-card">
        <span className="text-muted-foreground/40 font-medium text-[12px]">{index + 1}</span>
      </div>
    );
  };

  return (
    <div className="relative flex gap-3">
      {/* Connector */}
      {!isLast && (
        <div
          className="absolute left-4 top-10 w-px"
          style={{
            height: "calc(100% - 4px)",
            background: isCompleted
              ? "linear-gradient(180deg, hsl(155 38% 40%) 0%, hsl(155 38% 70%) 100%)"
              : "hsl(80 10% 88%)",
          }}
        />
      )}

      {/* Node */}
      <div className="flex-shrink-0 mt-[14px] relative z-10">
        <NodeEl />
      </div>

      {/* Card */}
      <button
        onClick={onPress}
        disabled={isLocked}
        className={`flex-1 min-w-0 mb-2 text-left rounded-xl border p-4 transition-all tap-highlight card-press
          ${isLocked    ? "opacity-40 cursor-not-allowed border-border bg-card/50" : ""}
          ${isCompleted ? "border-green-200/60 bg-green-50/40" : ""}
          ${isActive    ? "border-border bg-card active:border-green-300/60" : ""}
        `}
        style={isActive ? { boxShadow: "0 2px 10px rgba(20,60,30,0.07)" } : {}}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className={`font-semibold text-[14px] leading-snug ${isLocked ? "text-muted-foreground" : "text-foreground"}`}>
              {lesson.title}
            </h3>
            {lesson.subtitle && (
              <p className={`text-[12px] mt-0.5 leading-snug ${isLocked ? "text-muted-foreground/50" : "text-muted-foreground"}`}>
                {lesson.subtitle}
              </p>
            )}
            <div className="flex items-center gap-2.5 mt-2">
              <span className="text-[11px] text-muted-foreground/70">{lesson.duration} min</span>
              {status === "in-progress" && (
                <span className="text-[10px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full uppercase tracking-wide">
                  In progress
                </span>
              )}
              {isCompleted && (
                <span className="text-[11px] text-muted-foreground">Complete</span>
              )}
            </div>
          </div>
          {!isLocked && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                 className={`mt-0.5 flex-shrink-0 ${isActive ? "text-muted-foreground/50" : "text-muted-foreground/30"}`}>
              <path d="M9 18l6-6-6-6" />
            </svg>
          )}
        </div>
      </button>
    </div>
  );
}

/* Deep dive card */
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
  const isActive = !isLocked && !isCompleted;

  return (
    <button
      onClick={onPress}
      disabled={isLocked}
      className={`text-left p-4 rounded-xl border transition-all tap-highlight w-44 flex-shrink-0 card-press
        ${isLocked   ? "opacity-40 cursor-not-allowed border-border bg-card/50" : ""}
        ${isCompleted ? "border-green-200/70 bg-green-50/40" : ""}
        ${isActive   ? "border-border bg-card active:border-green-300/60" : ""}
      `}
      style={isActive ? { boxShadow: "0 2px 10px rgba(20,60,30,0.07)" } : {}}
    >
      <div className={`w-7 h-7 rounded-lg flex items-center justify-center mb-3
        ${isCompleted ? "bg-green-100 border border-green-200" : isLocked ? "bg-muted border border-border" : "bg-muted border border-border"}`}>
        {isCompleted ? (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="hsl(155 38% 28%)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
        ) : (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground/60"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
        )}
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-widest block mb-1 ${isLocked ? "text-muted-foreground/40" : "text-muted-foreground/70"}`}>
        Deep dive
      </span>
      <h4 className={`font-semibold text-[13px] leading-snug mb-1 ${isLocked ? "text-muted-foreground" : "text-foreground"}`}>
        {lesson.title}
      </h4>
      <p className="text-[11px] text-muted-foreground">{lesson.duration} min</p>
    </button>
  );
}

export function Course({ progress }: CourseProps) {
  const navigate = useNavigate();
  const course = ENERGY_SYSTEMS_COURSE;

  const coreLessons = course.lessons.filter((l) => l.type === "core");
  const deepDives   = course.lessons.filter((l) => l.type === "deep-dive");

  const completedCore    = coreLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
  const unlockedDeepDives = deepDives.filter((l) => isLessonAvailable(l.id, progress.completedLessons)).length;
  const { level, progress: levelFraction } = getLevelProgress(progress.completedLessons);

  return (
    <div className="min-h-screen bg-background pb-24">

      {/* ── Hero — sage green, restrained ── */}
      <div
        className="relative overflow-hidden px-5 pt-12 pb-8"
        style={{ background: "linear-gradient(155deg, hsl(155 35% 12%) 0%, hsl(155 38% 18%) 65%, hsl(140 30% 22%) 100%)" }}
      >
        {/* Glow */}
        <div className="absolute top-0 right-0 w-56 h-56 opacity-[0.06]"
             style={{ background: "radial-gradient(circle, #86efac 0%, transparent 70%)", transform: "translate(25%, -25%)" }} />

        <button
          onClick={() => navigate("home")}
          className="relative z-10 flex items-center gap-1.5 text-green-300/60 mb-8 tap-highlight hover:text-green-300/80 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
          <span className="text-[13px] font-medium">Back</span>
        </button>

        <div className="relative z-10">
          <div className="text-3xl mb-4 anim-float">⚡</div>
          <h1 className="text-[24px] font-bold text-white leading-tight">{course.title}</h1>
          <p className="text-green-300/55 text-[13px] mt-1 leading-snug">{course.subtitle}</p>

          {/* Stats row */}
          <div className="mt-5 flex items-center gap-6">
            <div>
              <span className="text-[22px] font-bold text-white">{completedCore}</span>
              <span className="text-green-300/40 text-[13px] ml-1">/ {coreLessons.length}</span>
              <p className="text-green-300/45 text-[11px] mt-0.5 uppercase tracking-wide">lessons</p>
            </div>
            <div className="h-7 w-px bg-white/10" />
            <div>
              <span className="text-[22px] font-bold text-white">{unlockedDeepDives}</span>
              <p className="text-green-300/45 text-[11px] mt-0.5 uppercase tracking-wide">deep dives open</p>
            </div>
          </div>

          {/* Level */}
          <div className="mt-4 flex items-center gap-2">
            <span className="text-green-300/60 text-[12px] font-medium">{level}</span>
            <div className="w-24 h-px bg-white/15 rounded-full overflow-hidden">
              <div className="h-full bg-green-300/45 rounded-full" style={{ width: `${levelFraction * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="px-4 pt-6 space-y-8">

        {/* Core path */}
        <section>
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-semibold text-foreground text-[15px] tracking-tight">Core path</h2>
            <span className="text-[11px] text-muted-foreground uppercase tracking-wide">In sequence</span>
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
            <h2 className="font-semibold text-foreground text-[15px] tracking-tight">Deep dives</h2>
            {unlockedDeepDives === 0 ? (
              <span className="text-[11px] text-muted-foreground">Unlock via core lessons</span>
            ) : (
              <span className="text-[11px] text-green-700 font-semibold">{unlockedDeepDives} open</span>
            )}
          </div>
          <div className="overflow-x-auto -mx-4 px-4 flex gap-3 pb-2" style={{ scrollbarWidth: "none" }}>
            {deepDives.map((lesson) => (
              <DeepDiveCard
                key={lesson.id}
                lesson={lesson}
                status={getLessonStatus(lesson.id, progress)}
                onPress={() => navigate("lesson", lesson.id)}
              />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
