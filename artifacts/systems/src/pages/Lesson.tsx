/* Lesson screen — swipe/step-based learning flow */
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "./navigation";
import { UserProgress, setLessonInProgress, markLessonComplete } from "../data/progress";
import { ENERGY_SYSTEMS_COURSE, Lesson as LessonType } from "../data/courses";
import { LessonCardView } from "../components/LessonCard";

interface LessonProps {
  lessonId: string;
  progress: UserProgress;
  onProgress: (p: UserProgress) => void;
}

export function Lesson({ lessonId, progress, onProgress }: LessonProps) {
  const navigate = useNavigate();
  const lesson = ENERGY_SYSTEMS_COURSE.lessons.find((l) => l.id === lessonId);

  const startIndex =
    progress.inProgressLesson === lessonId ? progress.inProgressCard : 0;
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [animKey, setAnimKey] = useState(0);

  const touchStart = useRef<number | null>(null);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Lesson not found.</p>
      </div>
    );
  }

  if (lesson.cards.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-8 text-center gap-6">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
          <span className="text-2xl">🚧</span>
        </div>
        <div>
          <h2 className="text-xl font-serif text-foreground">{lesson.title}</h2>
          <p className="text-muted-foreground mt-2 text-sm">This lesson is coming soon.</p>
        </div>
        <button
          onClick={() => navigate("course", "energy-systems")}
          className="px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold text-sm"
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

  const progressPercent = Math.round((currentIndex / (lesson.cards.length - 1)) * 100);

  function goNext() {
    if (isLastCard || isCompletionCard) {
      // Complete lesson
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
    const updated = setLessonInProgress(progress, lessonId, next);
    onProgress(updated);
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

  function handleInteract(optionIndex: number) {
    setSelectedOption(optionIndex);
  }

  // Swipe gesture support
  function handleTouchStart(e: React.TouchEvent) {
    touchStart.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 60) {
      if (diff > 0 && !needsSelection) {
        goNext();
      } else if (diff < 0) {
        goPrev();
      }
    }
    touchStart.current = null;
  }

  const canProceed = !needsSelection;

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Header */}
      <div className="px-5 pt-12 pb-4 flex items-center gap-4">
        <button
          onClick={goPrev}
          className="w-9 h-9 rounded-full bg-card border border-card-border flex items-center justify-center flex-shrink-0 tap-highlight active:scale-95 transition-transform"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-foreground">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </button>

        {/* Progress bar */}
        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-violet-500 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <span className="text-xs text-muted-foreground font-medium tabular-nums">
          {currentIndex + 1}/{lesson.cards.length}
        </span>
      </div>

      {/* Lesson meta */}
      <div className="px-5 pb-2">
        <p className="text-xs text-muted-foreground font-medium">
          Energy Systems · {lesson.duration} min
        </p>
      </div>

      {/* Card area */}
      <div className="flex-1 px-5 flex flex-col justify-center overflow-hidden py-4">
        <div key={animKey} className="h-full flex flex-col justify-center">
          <LessonCardView
            card={currentCard}
            cardIndex={currentIndex}
            totalCards={lesson.cards.length}
            onInteract={handleInteract}
            selectedOption={selectedOption}
            direction={direction}
          />
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="px-5 pb-10 pt-4">
        <button
          onClick={goNext}
          disabled={needsSelection}
          className={`w-full py-4 rounded-2xl font-semibold text-base transition-all duration-200
            ${canProceed
              ? "bg-gradient-to-r from-primary to-violet-600 text-white shadow-md shadow-primary/25 active:scale-[0.98] hover:shadow-lg"
              : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
        >
          {isLastCard || isCompletionCard
            ? "Complete lesson"
            : needsSelection
            ? "Choose an answer"
            : "Continue"}
        </button>

        {/* Swipe hint — only on early cards */}
        {currentIndex < 3 && (
          <p className="text-center text-xs text-muted-foreground mt-3">
            Swipe or tap Continue
          </p>
        )}
      </div>
    </div>
  );
}
