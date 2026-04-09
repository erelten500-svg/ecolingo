/* Lesson screen — immersive, card-based, mobile-first */
import { useState, useRef } from "react";
import { useNavigate } from "./navigation";
import { UserProgress, setLessonInProgress, markLessonComplete } from "../data/progress";
import { ENERGY_SYSTEMS_COURSE } from "../data/courses";
import { LessonCardView } from "../components/LessonCard";

interface LessonProps {
  lessonId: string;
  progress: UserProgress;
  onProgress: (p: UserProgress) => void;
}

/* Card-specific background themes — prevents every card looking identical */
const CARD_THEMES = [
  { bg: "bg-background", border: false },
  { bg: "bg-card", border: true },
  { bg: "bg-gradient-to-br from-indigo-50 to-slate-50", border: false },
  { bg: "bg-card", border: true },
  { bg: "bg-gradient-to-br from-amber-50 to-orange-50", border: false },
  { bg: "bg-card", border: true },
  { bg: "bg-gradient-to-br from-violet-50 to-indigo-50", border: false },
  { bg: "bg-card", border: true },
];

export function Lesson({ lessonId, progress, onProgress }: LessonProps) {
  const navigate = useNavigate();
  const lesson = ENERGY_SYSTEMS_COURSE.lessons.find((l) => l.id === lessonId);

  const startIndex =
    progress.inProgressLesson === lessonId ? progress.inProgressCard : 0;
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [animKey, setAnimKey] = useState(0);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-4xl mb-4">😕</p>
          <p className="text-foreground font-semibold">Lesson not found</p>
          <button onClick={() => navigate("home")} className="mt-4 text-primary text-sm font-medium underline-offset-2 underline">
            Go home
          </button>
        </div>
      </div>
    );
  }

  if (lesson.cards.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-8 text-center gap-6">
        <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center">
          <span className="text-3xl">🚧</span>
        </div>
        <div>
          <h2 className="text-xl font-serif text-foreground">{lesson.title}</h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            This lesson is being crafted.<br />Check back soon.
          </p>
        </div>
        <button
          onClick={() => navigate("course", "energy-systems")}
          className="px-7 py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold text-sm shadow-md shadow-primary/25"
        >
          Back to course
        </button>
      </div>
    );
  }

  const currentCard = lesson.cards[currentIndex];
  const isLastCard = currentIndex === lesson.cards.length - 1;
  const isInteractionCard = currentCard?.type === "interaction";
  const needsSelection = isInteractionCard && selectedOption === null;
  const isCompletionCard = currentCard?.type === "completion";
  const total = lesson.cards.length;
  const theme = CARD_THEMES[currentIndex % CARD_THEMES.length];

  function goNext() {
    if (isLastCard || isCompletionCard) {
      const updated = markLessonComplete(progress, lessonId, lesson!.xpReward);
      onProgress(updated);
      navigate("completion", lessonId);
      return;
    }
    setDirection("forward");
    setAnimKey((k) => k + 1);
    setSelectedOption(null);
    const next = currentIndex + 1;
    setCurrentIndex(next);
    onProgress(setLessonInProgress(progress, lessonId, next));
  }

  function goPrev() {
    if (currentIndex === 0) {
      navigate("course", "energy-systems");
      return;
    }
    setDirection("back");
    setAnimKey((k) => k + 1);
    setSelectedOption(null);
    setCurrentIndex(currentIndex - 1);
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (!touchStart.current) return;
    const dx = touchStart.current.x - e.changedTouches[0].clientX;
    const dy = Math.abs(touchStart.current.y - e.changedTouches[0].clientY);
    if (Math.abs(dx) > 60 && dy < 40) {
      if (dx > 0 && !needsSelection) goNext();
      else if (dx < 0) goPrev();
    }
    touchStart.current = null;
  }

  const progressPct = currentIndex / (total - 1);

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-500 ${theme.bg}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* ── Top bar ── */}
      <div className="flex-shrink-0 px-4 pt-12 pb-3 flex items-center gap-3">
        <button
          onClick={goPrev}
          className="w-9 h-9 rounded-full border border-border bg-card/80 flex items-center justify-center flex-shrink-0 tap-highlight active:scale-90 transition-transform shadow-sm"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </button>

        {/* Progress segments */}
        <div className="flex-1 flex gap-1">
          {lesson.cards.map((_, i) => (
            <div
              key={i}
              className={`flex-1 h-1 rounded-full transition-all duration-400 ${
                i < currentIndex
                  ? "bg-primary"
                  : i === currentIndex
                  ? "bg-primary/50"
                  : "bg-border"
              }`}
            />
          ))}
        </div>

        <span className="text-xs text-muted-foreground font-semibold tabular-nums w-8 text-right">
          {currentIndex + 1}/{total}
        </span>
      </div>

      {/* Course label */}
      <div className="flex-shrink-0 px-4 pb-1">
        <p className="text-[11px] font-semibold text-muted-foreground/60 uppercase tracking-widest">
          Energy Systems · {lesson.duration} min
        </p>
      </div>

      {/* ── Card content — fills all remaining space ── */}
      <div className="flex-1 flex flex-col px-5 py-4 min-h-0">
        <div key={animKey} className="flex-1 flex flex-col justify-center">
          <LessonCardView
            card={currentCard}
            cardIndex={currentIndex}
            totalCards={total}
            onInteract={(i) => setSelectedOption(i)}
            selectedOption={selectedOption}
            direction={direction}
          />
        </div>
      </div>

      {/* ── Bottom CTA ── */}
      <div className="flex-shrink-0 px-5 pb-12 pt-3">
        <button
          onClick={goNext}
          disabled={needsSelection}
          className={`w-full py-[17px] rounded-2xl font-semibold text-[15px] tracking-tight transition-all duration-200 tap-highlight
            ${!needsSelection
              ? "bg-gradient-to-r from-primary to-violet-600 text-white shadow-lg shadow-primary/20 active:scale-[0.97] active:shadow-sm"
              : "bg-muted text-muted-foreground/60 cursor-not-allowed"
            }`}
        >
          {isLastCard || isCompletionCard
            ? "Complete lesson"
            : needsSelection
            ? "Pick an answer to continue"
            : "Continue"}
        </button>
      </div>
    </div>
  );
}
