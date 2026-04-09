/* Lesson card views — each card type has its own premium treatment */
import { LessonCard as LessonCardType } from "../data/courses";
import { VisualCard } from "./VisualCard";

interface LessonCardProps {
  card: LessonCardType;
  cardIndex: number;
  totalCards: number;
  onInteract?: (optionIndex: number) => void;
  selectedOption?: number | null;
  direction?: "forward" | "back";
}

const ANIM_CLASS: Record<string, string> = {
  forward: "anim-slide-r",
  back: "anim-slide-l",
};

export function LessonCardView({
  card,
  cardIndex,
  totalCards,
  onInteract,
  selectedOption,
  direction = "forward",
}: LessonCardProps) {
  const animClass = ANIM_CLASS[direction] ?? "anim-slide-r";

  /* ── COMPLETION ── */
  if (card.type === "completion") {
    return (
      <div className={`flex flex-col items-center text-center py-8 ${animClass}`}>
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mb-8 shadow-xl shadow-emerald-200/50 anim-pop">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p className="text-xs font-bold text-emerald-600 uppercase tracking-[0.18em] mb-5">
          You now understand
        </p>
        <h2 className="font-serif text-[22px] text-foreground leading-[1.4] max-w-xs mx-auto">
          {card.text}
        </h2>
      </div>
    );
  }

  /* ── INTERACTION ── */
  if (card.type === "interaction") {
    return (
      <div className={`flex flex-col justify-center ${animClass}`}>
        <div className="mb-7">
          <div className="inline-flex items-center gap-1.5 bg-primary/8 border border-primary/15 rounded-full px-3 py-1 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[11px] font-bold text-primary uppercase tracking-[0.1em]">Reflect</span>
          </div>
          <h2 className="font-serif text-[26px] text-foreground leading-[1.35]">
            {card.text}
          </h2>
        </div>
        <div className="space-y-3">
          {card.interaction?.options.map((option, i) => {
            const isSelected = selectedOption === i;
            const isDisabled = selectedOption !== null && selectedOption !== undefined && !isSelected;
            return (
              <button
                key={i}
                onClick={() => !isDisabled && onInteract?.(i)}
                disabled={!!isDisabled}
                className={`w-full text-left py-4 px-4 rounded-2xl border-2 transition-all duration-200 tap-highlight flex items-center gap-3
                  ${isSelected
                    ? "border-primary bg-primary/6 shadow-sm"
                    : isDisabled
                    ? "border-border bg-muted/40 opacity-50"
                    : "border-border bg-card hover:border-primary/40 active:scale-[0.98]"
                  }`}
              >
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-sm font-bold transition-all
                  ${isSelected ? "border-primary bg-primary text-white" : "border-border/60 text-muted-foreground"}`}>
                  {isSelected
                    ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    : <span>{String.fromCharCode(65 + i)}</span>
                  }
                </div>
                <span className={`font-medium text-sm ${isSelected ? "text-primary" : "text-foreground"}`}>
                  {option}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ── RESPONSE (after interaction) ── */
  if (card.type === "response") {
    return (
      <div className={`flex flex-col justify-center ${animClass}`}>
        <div className="w-10 h-10 rounded-xl bg-indigo-100 border border-indigo-200 flex items-center justify-center mb-7">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
          </svg>
        </div>
        <h2 className="font-serif text-[26px] text-foreground leading-[1.35] mb-4">
          {card.text}
        </h2>
        {card.subtext && (
          <p className="text-base text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-4">
            {card.subtext}
          </p>
        )}
      </div>
    );
  }

  /* ── VISUAL ── */
  if (card.type === "visual") {
    return (
      <div className={`flex flex-col justify-center gap-7 ${animClass}`}>
        <VisualCard type={card.visualType!} />
        <div>
          <h2 className={`font-serif text-foreground leading-[1.35] ${
            card.text.length < 50 ? "text-[26px]" : "text-[22px]"
          }`}>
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

  /* ── TEXT (default) — the most common card ── */
  const isShort = card.text.length < 45;
  const isMedium = card.text.length < 90;

  return (
    <div className={`flex flex-col justify-center ${animClass}`}>
      {/* Subtle card index mark */}
      <div className="flex items-center gap-2 mb-6">
        <div className="h-px flex-1 bg-border/0" />
      </div>

      <h2 className={`font-serif text-foreground leading-[1.32] ${
        isShort ? "text-[32px]" : isMedium ? "text-[26px]" : "text-[22px]"
      }`}>
        {card.text}
      </h2>

      {card.subtext && (
        <p className={`text-muted-foreground leading-relaxed mt-5 ${
          isShort ? "text-[17px]" : "text-[16px]"
        }`}>
          {card.subtext}
        </p>
      )}
    </div>
  );
}
