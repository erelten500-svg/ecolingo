/* Completion screen — emotional, celebratory, informative */
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "./navigation";
import { UserProgress, getNewlyUnlocked, getLevelProgress } from "../data/progress";
import { ENERGY_SYSTEMS_COURSE } from "../data/courses";

interface CompletionProps {
  lessonId: string;
  progress: UserProgress;
}

/* Floating particles for celebration */
function Particle({ delay, x, size, color }: { delay: number; x: number; size: number; color: string }) {
  return (
    <div
      className="absolute bottom-0 rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        width: size,
        height: size,
        backgroundColor: color,
        opacity: 0,
        animation: `floatUp 2s ease-out ${delay}ms forwards`,
      }}
    />
  );
}

/* CSS for floating particles — injected once */
const PARTICLE_STYLE = `
@keyframes floatUp {
  0%   { opacity: 0; transform: translateY(0) scale(0); }
  20%  { opacity: 0.9; transform: translateY(-40px) scale(1); }
  80%  { opacity: 0.6; }
  100% { opacity: 0; transform: translateY(-160px) scale(0.4); }
}
`;

const PARTICLE_COLORS = [
  "#818cf8", "#c084fc", "#34d399", "#fbbf24", "#60a5fa", "#f472b6",
];

export function Completion({ lessonId, progress }: CompletionProps) {
  const navigate = useNavigate();
  const lesson = ENERGY_SYSTEMS_COURSE.lessons.find((l) => l.id === lessonId);
  const [phase, setPhase] = useState(0); // 0=hidden, 1=check, 2=info
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 80);
    const t2 = setTimeout(() => setShowParticles(true), 200);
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

  // Newly unlocked
  const completedBefore = progress.completedLessons.filter((id) => id !== lessonId);
  const newlyUnlocked = getNewlyUnlocked(lessonId, completedBefore);
  const unlockedLessons = ENERGY_SYSTEMS_COURSE.lessons.filter((l) => newlyUnlocked.includes(l.id));

  // Particles data
  const particles = Array.from({ length: 14 }, (_, i) => ({
    delay: i * 80,
    x: 10 + (i * 6) % 80,
    size: 6 + (i % 4) * 3,
    color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
  }));

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-hidden">
      <style>{PARTICLE_STYLE}</style>

      {/* ── Hero celebration section ── */}
      <div className="relative flex flex-col items-center text-center pt-16 pb-8 px-6 overflow-hidden"
           style={{ background: "linear-gradient(180deg, #f5f3ff 0%, hsl(36 20% 96%) 100%)" }}>
        {/* Particles */}
        {showParticles && particles.map((p, i) => (
          <Particle key={i} {...p} />
        ))}

        {/* Animated check */}
        <div className={`relative w-24 h-24 transition-all duration-500 ${phase >= 1 ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}>
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-2xl shadow-emerald-300/40">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          {/* Glow ring */}
          <div className={`absolute inset-0 rounded-full border-4 border-emerald-300/40 transition-all duration-700 ${phase >= 1 ? "scale-150 opacity-0" : "scale-100 opacity-100"}`} />
        </div>

        <div className={`mt-6 transition-all duration-500 delay-200 ${phase >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-[0.2em] mb-1">
            Lesson complete
          </p>
          <h1 className="font-serif text-[26px] text-foreground leading-tight">
            {lesson.title}
          </h1>
        </div>
      </div>

      {/* ── Scrollable info ── */}
      <div className={`flex-1 overflow-y-auto px-4 pt-2 pb-10 space-y-4 transition-all duration-600 ${phase >= 2 ? "opacity-100" : "opacity-0"}`}>

        {/* XP card */}
        <div className="anim-fade-up bg-gradient-to-br from-primary to-violet-700 rounded-2xl p-5 flex items-center justify-between shadow-lg shadow-primary/20">
          <div>
            <p className="text-white/60 text-[11px] font-bold uppercase tracking-widest mb-1">XP earned</p>
            <p className="text-white text-4xl font-bold tracking-tight anim-count">+{lesson.xpReward}</p>
          </div>
          <div className="text-right">
            <p className="text-white/50 text-xs mb-0.5">Total XP</p>
            <p className="text-white/90 text-xl font-bold">{progress.totalXP}</p>
          </div>
        </div>

        {/* Understanding progress */}
        <div className="anim-fade-up delay-100 bg-card border border-card-border rounded-2xl p-4 shadow-sm">
          <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3">Understanding</p>
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-foreground text-sm">{level}</span>
            {nextLevel && <span className="text-xs text-muted-foreground">→ {nextLevel}</span>}
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-violet-500 rounded-full transition-all duration-1000"
              style={{ width: `${levelFraction * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-muted-foreground mt-1.5">
            {["Beginner", "Understanding", "System Thinker", "Advanced"].map((l) => (
              <span key={l} className={l === level ? "font-semibold text-foreground" : ""}>{l.split(" ")[0]}</span>
            ))}
          </div>
        </div>

        {/* What you understand */}
        {completionCard && (
          <div className="anim-fade-up delay-200 bg-indigo-50 border border-indigo-100 rounded-2xl p-4">
            <p className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest mb-2">You now understand</p>
            <p className="font-serif text-[16px] text-foreground leading-relaxed italic">
              "{completionCard.text}"
            </p>
          </div>
        )}

        {/* Newly unlocked */}
        {unlockedLessons.length > 0 && (
          <div className="anim-fade-up delay-300 space-y-2">
            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest px-1">Newly unlocked</p>
            {unlockedLessons.map((l) => (
              <div key={l.id} className="bg-card border border-amber-200/60 rounded-2xl p-3.5 flex items-center gap-3 shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0 text-base">
                  {l.type === "deep-dive" ? "🔍" : "▶️"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold text-amber-700 uppercase tracking-wide">
                    {l.type === "deep-dive" ? "Deep dive" : "Lesson"} unlocked
                  </p>
                  <p className="text-sm font-semibold text-foreground truncate">{l.title}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="anim-fade-up delay-400 pt-2 space-y-2.5">
          {isNextAvailable && nextLesson ? (
            <button
              onClick={() => navigate("lesson", nextLesson.id)}
              className="w-full py-[17px] rounded-2xl bg-gradient-to-r from-primary to-violet-600 text-white font-semibold text-[15px] shadow-lg shadow-primary/20 active:scale-[0.97] transition-transform tap-highlight"
            >
              Next lesson →
            </button>
          ) : (
            <button
              onClick={() => navigate("course", "energy-systems")}
              className="w-full py-[17px] rounded-2xl bg-gradient-to-r from-primary to-violet-600 text-white font-semibold text-[15px] shadow-lg shadow-primary/20 active:scale-[0.97] transition-transform tap-highlight"
            >
              Back to course
            </button>
          )}
          <button
            onClick={() => navigate("home")}
            className="w-full py-3.5 rounded-2xl border border-border text-muted-foreground font-medium text-sm active:scale-[0.98] transition-transform tap-highlight"
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
