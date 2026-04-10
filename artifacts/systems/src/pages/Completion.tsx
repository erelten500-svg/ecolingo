/* Completion — understated, reflective, progress over points */
import { useEffect, useState } from "react";
import { useNavigate } from "./navigation";
import { UserProgress, getNewlyUnlocked, getLevelProgress } from "../data/progress";
import { ENERGY_SYSTEMS_COURSE } from "../data/courses";

interface CompletionProps {
  lessonId: string;
  progress: UserProgress;
}

/* Gentle particles */
function Particle({ delay, x, size, color }: { delay: number; x: number; size: number; color: string }) {
  return (
    <div
      className="absolute bottom-0 rounded-full pointer-events-none"
      style={{
        left: `${x}%`, width: size, height: size,
        backgroundColor: color, opacity: 0,
        animation: `floatUp 2.4s ease-out ${delay}ms forwards`,
      }}
    />
  );
}

const STYLE = `@keyframes floatUp {
  0%   { opacity: 0; transform: translateY(0) scale(0); }
  18%  { opacity: 0.7; transform: translateY(-30px) scale(1); }
  80%  { opacity: 0.4; }
  100% { opacity: 0; transform: translateY(-140px) scale(0.3); }
}`;

/* Muted, nature-inspired particle colors */
const PARTICLE_COLORS = ["#86efac", "#6ee7b7", "#a7f3d0", "#bbf7d0", "#d1fae5", "#4ade80"];

export function Completion({ lessonId, progress }: CompletionProps) {
  const navigate = useNavigate();
  const lesson = ENERGY_SYSTEMS_COURSE.lessons.find((l) => l.id === lessonId);
  const [phase, setPhase] = useState(0);
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 80);
    const t2 = setTimeout(() => setShowParticles(true), 180);
    const t3 = setTimeout(() => setPhase(2), 500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (!lesson) return null;

  const completionCard = lesson.cards.find((c) => c.type === "completion");
  const coreLessons = ENERGY_SYSTEMS_COURSE.lessons.filter((l) => l.type === "core");
  const currentCoreIndex = coreLessons.findIndex((l) => l.id === lessonId);
  const nextLesson = currentCoreIndex !== -1 ? coreLessons[currentCoreIndex + 1] : null;
  const isNextAvailable = nextLesson && progress.completedLessons.includes(lessonId);

  const { level, progress: levelFraction, next: nextLevel } = getLevelProgress(progress.completedLessons);

  const completedBefore = progress.completedLessons.filter((id) => id !== lessonId);
  const newlyUnlocked = getNewlyUnlocked(lessonId, completedBefore);
  const unlockedLessons = ENERGY_SYSTEMS_COURSE.lessons.filter((l) => newlyUnlocked.includes(l.id));

  const particles = Array.from({ length: 10 }, (_, i) => ({
    delay: i * 100,
    x: 8 + (i * 9) % 82,
    size: 5 + (i % 4) * 3,
    color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
  }));

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-hidden">
      <style>{STYLE}</style>

      {/* ── Hero — ivory + green ── */}
      <div
        className="relative flex flex-col items-center text-center pt-16 pb-10 px-6 overflow-hidden"
        style={{ background: "linear-gradient(180deg, hsl(155 25% 97%) 0%, hsl(44 18% 97%) 100%)" }}
      >
        {showParticles && particles.map((p, i) => <Particle key={i} {...p} />)}

        {/* Check */}
        <div className={`relative w-20 h-20 transition-all duration-500 ${phase >= 1 ? "scale-100 opacity-100" : "scale-60 opacity-0"}`}>
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, hsl(155 38% 30%) 0%, hsl(150 28% 42%) 100%)",
              boxShadow: "0 8px 32px rgba(20,80,40,0.25)",
            }}
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          {/* Expanding ring */}
          <div className={`absolute inset-0 rounded-full border-2 border-green-400/30 transition-all duration-700 ${phase >= 1 ? "scale-150 opacity-0" : "scale-100 opacity-100"}`} />
        </div>

        <div className={`mt-6 transition-all duration-500 delay-150 ${phase >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] mb-1.5" style={{ color: "hsl(155 38% 36%)" }}>
            Lesson complete
          </p>
          <h1 className="font-serif text-[24px] text-foreground leading-tight">
            {lesson.title}
          </h1>
        </div>
      </div>

      {/* ── Info cards ── */}
      <div className={`flex-1 overflow-y-auto px-4 pt-3 pb-10 space-y-3 transition-all duration-500 ${phase >= 2 ? "opacity-100" : "opacity-0"}`}>

        {/* Understanding progress — primary */}
        <div
          className="anim-fade-up rounded-2xl p-5"
          style={{ background: "hsl(155 35% 14%)", boxShadow: "0 4px 20px rgba(20,60,30,0.18)" }}
        >
          <p className="text-green-300/50 text-[10px] font-bold uppercase tracking-[0.18em] mb-3">Understanding</p>
          <div className="flex items-end justify-between mb-3">
            <span className="text-white font-semibold text-[17px]">{level}</span>
            {nextLevel && <span className="text-green-300/40 text-[12px]">→ {nextLevel}</span>}
          </div>
          <div className="h-[3px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{ width: `${levelFraction * 100}%`, background: "hsl(150 40% 54%)" }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-green-300/30 mt-1.5">
            {["Beginner", "Understanding", "System Thinker", "Advanced"].map((l) => (
              <span key={l} className={l === level ? "text-green-300/70 font-semibold" : ""}>
                {l === "System Thinker" ? "Thinker" : l.split(" ")[0]}
              </span>
            ))}
          </div>
        </div>

        {/* What you understand — serif pull-quote */}
        {completionCard && (
          <div className="anim-fade-up delay-100 bg-card border border-card-border rounded-2xl p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] mb-3 text-muted-foreground">Key insight</p>
            <blockquote className="font-serif text-[16px] text-foreground leading-relaxed italic">
              "{completionCard.text}"
            </blockquote>
          </div>
        )}

        {/* Newly unlocked — quiet */}
        {unlockedLessons.length > 0 && (
          <div className="anim-fade-up delay-200">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1 mb-2.5">Now available</p>
            {unlockedLessons.map((l) => (
              <div key={l.id} className="bg-card border border-card-border rounded-xl p-3.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg border border-green-200/70 bg-green-50 flex items-center justify-center flex-shrink-0 text-[13px]">
                  {l.type === "deep-dive" ? "↗" : "▶"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                    {l.type === "deep-dive" ? "Deep dive" : "Lesson"}
                  </p>
                  <p className="text-[13px] font-semibold text-foreground truncate">{l.title}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="anim-fade-up delay-300 pt-2 space-y-2.5">
          {isNextAvailable && nextLesson ? (
            <button
              onClick={() => navigate("lesson", nextLesson.id)}
              className="w-full py-[16px] rounded-xl font-semibold text-[14px] text-white active:scale-[0.97] transition-transform tap-highlight"
              style={{
                background: "linear-gradient(135deg, hsl(155 38% 26%) 0%, hsl(155 38% 32%) 100%)",
                boxShadow: "0 4px 16px rgba(20,80,40,0.2)",
              }}
            >
              Next lesson →
            </button>
          ) : (
            <button
              onClick={() => navigate("course", "energy-systems")}
              className="w-full py-[16px] rounded-xl font-semibold text-[14px] text-white active:scale-[0.97] transition-transform tap-highlight"
              style={{
                background: "linear-gradient(135deg, hsl(155 38% 26%) 0%, hsl(155 38% 32%) 100%)",
                boxShadow: "0 4px 16px rgba(20,80,40,0.2)",
              }}
            >
              Back to course
            </button>
          )}
          <button
            onClick={() => navigate("home")}
            className="w-full py-3.5 rounded-xl border border-border text-muted-foreground font-medium text-[13px] active:scale-[0.98] transition-transform tap-highlight"
          >
            Home
          </button>
        </div>

      </div>
    </div>
  );
}
