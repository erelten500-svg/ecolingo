/* Lesson card views — editorial, calm, premium */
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

const ANIM: Record<string, string> = {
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
  const anim = ANIM[direction] ?? "anim-slide-r";

  /* ── COMPLETION ── */
  if (card.type === "completion") {
    return (
      <div className={`flex flex-col items-center text-center py-6 ${anim}`}>
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mb-8 anim-pop"
          style={{
            background: "linear-gradient(135deg, hsl(155 38% 34%) 0%, hsl(150 30% 42%) 100%)",
            boxShadow: "0 8px 24px rgba(20,80,40,0.22)",
          }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4" style={{ color: "hsl(155 38% 34%)" }}>
          You now understand
        </p>
        <h2 className="font-serif text-[22px] text-foreground leading-[1.45] max-w-xs mx-auto">
          {card.text}
        </h2>
      </div>
    );
  }

  /* ── INTERACTION ── */
  if (card.type === "interaction") {
    return (
      <div className={`flex flex-col justify-center ${anim}`}>
        <div className="mb-7">
          <div
            className="inline-flex items-center gap-1.5 border rounded-full px-3 py-1 mb-5"
            style={{ background: "hsl(155 38% 96%)", borderColor: "hsl(155 38% 84%)" }}
          >
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "hsl(155 38% 34%)" }} />
            <span className="text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: "hsl(155 38% 34%)" }}>Reflect</span>
          </div>
          <h2 className="font-serif text-[26px] text-foreground leading-[1.35]">
            {card.text}
          </h2>
        </div>
        <div className="space-y-2.5">
          {card.interaction?.options.map((option, i) => {
            const isSelected  = selectedOption === i;
            const isDisabled  = selectedOption !== null && selectedOption !== undefined && !isSelected;
            return (
              <button
                key={i}
                onClick={() => !isDisabled && onInteract?.(i)}
                disabled={!!isDisabled}
                className={`w-full text-left py-3.5 px-4 rounded-xl border-2 transition-all duration-150 tap-highlight flex items-center gap-3
                  ${isSelected  ? "border-green-600/50 bg-green-50" : ""}
                  ${isDisabled  ? "opacity-40 cursor-not-allowed border-border bg-card" : ""}
                  ${!isSelected && !isDisabled ? "border-border bg-card active:scale-[0.98] hover:border-green-300/50" : ""}
                `}
              >
                <div
                  className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-[11px] font-bold transition-all
                    ${isSelected ? "border-green-600 text-white" : "border-border/60 text-muted-foreground"}`}
                  style={isSelected ? { background: "hsl(155 38% 32%)", borderColor: "hsl(155 38% 28%)" } : {}}
                >
                  {isSelected
                    ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    : <span>{String.fromCharCode(65 + i)}</span>
                  }
                </div>
                <span className={`font-medium text-[14px] leading-snug ${isSelected ? "text-green-800" : "text-foreground"}`}>
                  {option}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ── RESPONSE ── */
  if (card.type === "response") {
    return (
      <div className={`flex flex-col justify-center ${anim}`}>
        <div
          className="w-1 h-10 rounded-full mb-7"
          style={{ background: "linear-gradient(180deg, hsl(155 38% 40%) 0%, hsl(155 38% 72%) 100%)" }}
        />
        <h2 className="font-serif text-[26px] text-foreground leading-[1.35] mb-4">
          {card.text}
        </h2>
        {card.subtext && (
          <p className="text-[16px] text-muted-foreground leading-relaxed">
            {card.subtext}
          </p>
        )}
      </div>
    );
  }

  /* ── VISUAL ── */
  if (card.type === "visual") {
    return (
      <div className={`flex flex-col justify-center gap-6 ${anim}`}>
        <VisualCard type={card.visualType!} />
        <div>
          <h2 className={`font-serif text-foreground leading-[1.35] ${
            card.text.length < 50 ? "text-[26px]" : "text-[22px]"
          }`}>
            {card.text}
          </h2>
          {card.subtext && (
            <p className="text-[15px] text-muted-foreground mt-3 leading-relaxed">
              {card.subtext}
            </p>
          )}
        </div>
      </div>
    );
  }

  /* ── TEXT (default) ── */
  const isShort  = card.text.length < 45;
  const isMedium = card.text.length < 90;

  return (
    <div className={`flex flex-col justify-center ${anim}`}>
      <h2 className={`font-serif text-foreground leading-[1.32] ${
        isShort ? "text-[34px]" : isMedium ? "text-[28px]" : "text-[23px]"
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
