/* Completion screen — calm, rewarding, shows unlocks */
import { useEffect, useState } from "react";
import { useNavigate } from "./navigation";
import { UserProgress, getNewlyUnlocked, getLevelProgress } from "../data/progress";
import { ENERGY_SYSTEMS_COURSE } from "../data/courses";
import { ProgressLevel } from "../components/ProgressLevel";

interface CompletionProps {
  lessonId: string;
  progress: UserProgress;
}

export function Completion({ lessonId, progress }: CompletionProps) {
  const navigate = useNavigate();
  const lesson = ENERGY_SYSTEMS_COURSE.lessons.find((l) => l.id === lessonId);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  if (!lesson) return null;

  const newlyUnlocked = getNewlyUnlocked(lessonId, progress.completedLessons.filter((id) => id !== lessonId));
  const unlockedLessons = ENERGY_SYSTEMS_COURSE.lessons.filter((l) =>
    newlyUnlocked.includes(l.id)
  );

  // Find what card has the completion message
  const completionCard = lesson.cards.find((c) => c.type === "completion");

  // Find next core lesson
  const coreLessons = ENERGY_SYSTEMS_COURSE.lessons.filter((l) => l.type === "core");
  const currentCoreIndex = coreLessons.findIndex((l) => l.id === lessonId);
  const nextLesson =
    currentCoreIndex !== -1 ? coreLessons[currentCoreIndex + 1] : null;
  const isNextAvailable =
    nextLesson && progress.completedLessons.includes(lessonId);

  const { level } = getLevelProgress(progress.completedLessons);

  return (
    <div className="min-h-screen bg-background flex flex-col px-5 pb-10">
      {/* Top spacer */}
      <div className="pt-16" />

      {/* Check animation */}
      <div
        className={`flex flex-col items-center transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mb-6 shadow-xl shadow-emerald-200">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1 className="text-2xl font-serif text-foreground text-center leading-snug">
          Lesson complete
        </h1>
        <h2 className="text-lg text-foreground/80 text-center font-medium mt-1">
          {lesson.title}
        </h2>
      </div>

      {/* XP gained */}
      <div
        className={`mt-8 bg-gradient-to-br from-primary to-violet-600 rounded-2xl p-5 text-center shadow-md shadow-primary/20 transition-all duration-700 delay-100 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-1">
          XP earned
        </p>
        <p className="text-4xl font-bold text-white">+{lesson.xpReward}</p>
        <p className="text-white/60 text-sm mt-1">Total: {progress.totalXP} XP</p>
      </div>

      {/* Understanding */}
      <div
        className={`mt-4 bg-card rounded-2xl border border-card-border p-4 shadow-sm transition-all duration-700 delay-150 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
          Understanding level
        </p>
        <ProgressLevel completedLessons={progress.completedLessons} />
      </div>

      {/* What you understand */}
      {completionCard && (
        <div
          className={`mt-4 bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl border border-indigo-100 p-4 transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-2">
            You now understand
          </p>
          <p className="text-sm text-foreground leading-relaxed font-medium">
            {completionCard.text}
          </p>
        </div>
      )}

      {/* Newly unlocked */}
      {unlockedLessons.length > 0 && (
        <div
          className={`mt-4 space-y-2 transition-all duration-700 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
            Newly unlocked
          </p>
          {unlockedLessons.map((l) => (
            <div
              key={l.id}
              className="bg-card rounded-2xl border border-amber-200 p-3 flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                {l.type === "deep-dive" ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-600">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-600">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-amber-700">
                  {l.type === "deep-dive" ? "Deep dive unlocked" : "Lesson unlocked"}
                </p>
                <p className="text-sm font-medium text-foreground">{l.title}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div
        className={`mt-6 space-y-3 transition-all duration-700 delay-400 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {nextLesson && isNextAvailable ? (
          <button
            onClick={() => navigate("lesson", nextLesson.id)}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-violet-600 text-white font-semibold text-base shadow-md shadow-primary/25 active:scale-[0.98] transition-transform tap-highlight"
          >
            Next lesson
          </button>
        ) : (
          <button
            onClick={() => navigate("course", "energy-systems")}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-violet-600 text-white font-semibold text-base shadow-md shadow-primary/25 active:scale-[0.98] transition-transform tap-highlight"
          >
            Back to course
          </button>
        )}

        <button
          onClick={() => navigate("home")}
          className="w-full py-3 rounded-2xl border border-border text-foreground font-medium text-sm active:scale-[0.98] transition-transform tap-highlight"
        >
          Home
        </button>
      </div>
    </div>
  );
}
