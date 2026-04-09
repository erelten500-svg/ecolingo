/* Individual step/card within a lesson flow */
import { LessonCard as LessonCardType } from "../data/courses";
import { VisualCard } from "./VisualCard";
import { useState } from "react";

interface LessonCardProps {
  card: LessonCardType;
  cardIndex: number;
  totalCards: number;
  onInteract?: (optionIndex: number) => void;
  selectedOption?: number | null;
  direction?: "forward" | "back";
}

export function LessonCardView({
  card,
  cardIndex,
  totalCards,
  onInteract,
  selectedOption,
  direction = "forward",
}: LessonCardProps) {
  const animClass = direction === "forward" ? "animate-slide-in-right" : "animate-slide-in-left";

  if (card.type === "completion") {
    return (
      <div className={`flex flex-col items-center justify-center text-center h-full px-2 ${animClass}`}>
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mb-8 shadow-lg shadow-indigo-200">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p className="text-sm font-semibold text-indigo-600 uppercase tracking-widest mb-4">
          You now understand
        </p>
        <h2 className="text-2xl font-serif text-foreground leading-snug">
          {card.text}
        </h2>
      </div>
    );
  }

  if (card.type === "interaction") {
    return (
      <div className={`flex flex-col h-full justify-center ${animClass}`}>
        <div className="mb-8">
          <span className="text-xs font-semibold text-primary/70 uppercase tracking-widest">
            Reflect
          </span>
          <h2 className="text-2xl font-serif text-foreground mt-3 leading-snug">
            {card.text}
          </h2>
        </div>
        <div className="space-y-3">
          {card.interaction?.options.map((option, i) => (
            <button
              key={i}
              onClick={() => onInteract?.(i)}
              disabled={selectedOption !== null && selectedOption !== undefined}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 tap-highlight
                ${selectedOption === i
                  ? "border-primary bg-primary/5 shadow-sm"
                  : selectedOption !== null && selectedOption !== undefined
                  ? "border-border bg-card/50 opacity-50"
                  : "border-border bg-card hover:border-primary/40 hover:bg-primary/3 active:scale-[0.98]"
                }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-sm font-semibold
                  ${selectedOption === i
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground"
                  }`}>
                  {selectedOption === i ? "✓" : String.fromCharCode(65 + i)}
                </div>
                <span className={`font-medium ${selectedOption === i ? "text-primary" : "text-foreground"}`}>
                  {option}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (card.type === "response") {
    return (
      <div className={`flex flex-col h-full justify-center ${animClass}`}>
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center mb-8">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4M12 16h.01" />
          </svg>
        </div>
        <h2 className="text-2xl font-serif text-foreground leading-snug mb-4">
          {card.text}
        </h2>
        {card.subtext && (
          <p className="text-base text-muted-foreground leading-relaxed">
            {card.subtext}
          </p>
        )}
      </div>
    );
  }

  if (card.type === "visual") {
    return (
      <div className={`flex flex-col h-full justify-center gap-8 ${animClass}`}>
        <VisualCard type={card.visualType!} />
        <div>
          <h2 className="text-2xl font-serif text-foreground leading-snug">
            {card.text}
          </h2>
          {card.subtext && (
            <p className="text-base text-muted-foreground mt-3 leading-relaxed">
              {card.subtext}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Default text card
  return (
    <div className={`flex flex-col h-full justify-center ${animClass}`}>
      <h2 className={`font-serif text-foreground leading-snug mb-4 ${
        card.text.length < 40 ? "text-3xl" : card.text.length < 80 ? "text-2xl" : "text-xl"
      }`}>
        {card.text}
      </h2>
      {card.subtext && (
        <p className="text-base text-muted-foreground leading-relaxed">
          {card.subtext}
        </p>
      )}
    </div>
  );
}
