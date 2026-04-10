/* Lesson — calm thinking space, editorial reading experience */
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

/* Alternating card backgrounds — warm, natural, not loud */
const CARD_THEMES = [
  { bg: "bg-background" },
  { bg: "bg-card" },
  { bg: "bg-[hsl(90_8%_96%)]" },
  { bg: "bg-card" },
  { bg: "bg-[hsl(160_12%_96%)]" },
  { bg: "bg-card" },
  { bg: "bg-[hsl(44_18%_96%)]" },
  { bg: "bg-card" },
];

export function Lesson({ lessonId, progress, onProgress }: LessonProps) {
  const navigate = useNavigate();
  const lesson = ENERGY_SYSTEMS_COURSE.lessons.find((l) => l.id === lessonId);

  const startIndex = progress.inProgressLesson === lessonId ? progress.inProgressCard : 0;
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [animKey, setAnimKey] = useState(0);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-4xl mb-4">◌</p>
          <p className="text-foreground font-semibold text-sm">Lesson not found</p>
          <button onClick={() => navigate("home")} className="mt-4 text-primary text-sm font-medium underline underline-offset-2">
            Home
          </button>
        </div>
      </div>
    );
  }

  if (lesson.cards.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-8 text-center gap-6">
        <div className="w-16 h-16 rounded-2xl border border-border flex items-center justify-center text-2xl">◯</div>
        <div>
          <h2 className="font-serif text-xl text-foreground">{lesson.title}</h2>
          <p className="text-muted-foreground mt-2 text-[14px] leading-relaxed">
            This lesson is being crafted. Check back soon.
          </p>
        </div>
        <button
          onClick={() => navigate("course", "energy-systems")}
          className="px-6 py-3 rounded-xl text-[13px] font-semibold text-white"
          style={{ background: "hsl(155 38% 28%)" }}
        >
          Back to course
        </button>
      </div>
    );
  }

  const currentCard = lesson.cards[currentIndex];
  const isLastCard  = currentIndex === lesson.cards.length - 1;
  const isInteraction = currentCard?.type === "interaction";
  const needsSelection = isInteraction && selectedOption === null;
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
          className="w-9 h-9 rounded-full border border-border bg-card/80 flex items-center justify-center flex-shrink-0 tap-highlight active:scale-90 transition-transform"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </button>

        {/* Progress — thin dashes */}
        <div className="flex-1 flex gap-1">
          {lesson.cards.map((_, i) => (
            <div
              key={i}
              className="flex-1 h-[3px] rounded-full transition-all duration-300"
              style={{
                background: i < currentIndex
                  ? "hsl(155 38% 34%)"
                  : i === currentIndex
                  ? "hsl(155 38% 60%)"
                  : "hsl(80 10% 88%)",
              }}
            />
          ))}
        </div>

        <span className="text-[11px] text-muted-foreground/60 font-medium tabular-nums w-8 text-right">
          {currentIndex + 1}/{total}
        </span>
      </div>

      {/* Course label */}
      <div className="flex-shrink-0 px-4 pb-1">
        <p className="text-[10px] font-semibold text-muted-foreground/50 uppercase tracking-[0.14em]">
          Energy Systems · {lesson.duration} min
        </p>
      </div>

      {/* ── Card content ── */}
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
          className={`w-full py-[16px] rounded-xl font-semibold text-[14px] tracking-wide transition-all duration-200 tap-highlight
            ${!needsSelection
              ? "text-white active:scale-[0.97] active:shadow-sm"
              : "bg-muted text-muted-foreground/50 cursor-not-allowed"
            }`}
          style={!needsSelection ? {
            background: "linear-gradient(135deg, hsl(155 38% 26%) 0%, hsl(155 38% 32%) 100%)",
            boxShadow: "0 4px 16px rgba(20,80,40,0.22)",
          } : {}}
        >
          {isLastCard || isCompletionCard
            ? "Complete"
            : needsSelection
            ? "Choose to continue"
            : "Continue"}
        </button>
      </div>
    </div>
  );
}
