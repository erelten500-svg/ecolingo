/* Core data layer — all course/lesson content and structure */

export type LessonStatus = "locked" | "unlocked" | "in-progress" | "completed";
export type UnderstandingLevel = "Beginner" | "Understanding" | "System Thinker" | "Advanced";

/**
 * A single card inside a lesson.
 *
 * Supported card types:
 *   - "text"       → A reading card. Uses `text` (and optional `subtext`).
 *   - "visual"     → A diagram. Uses `visualType` to pick a built-in component.
 *                    Optional `text` / `subtext` render as caption beneath.
 *   - "question"   → An interaction. Uses `interaction.question` and `options`.
 *   - "insight"    → A reflective response card after a question.
 *   - "completion" → The final card of a lesson.
 *
 * To add a new visual:
 *   1. Add the key to `VisualKey` below.
 *   2. Register a component for it in `src/components/VisualCard.tsx`.
 *   Unknown keys automatically render a clean placeholder.
 */
export type CardType =
  | "text"
  | "visual"
  | "question"
  | "insight"
  | "completion";

export type VisualKey =
  // Energy systems visuals
  | "sun-city"
  | "solar-panel"
  | "gap-chart"
  | "flow-diagram"
  | "day-night"
  | "storage-system"
  | "duck-curve"
  | "cost-curve"
  | "grid-balancing"
  | "solar-flow"
  | "demand-supply-gap"
  // Climate systems visuals
  | "sun-earth-heat-flow"
  | "atmosphere-trapping-heat"
  | "before-after-heat-trap";

export interface LessonCard {
  id: string;
  type: CardType;
  text: string;
  subtext?: string;
  visualType?: VisualKey;
  interaction?: {
    question: string;
    options: string[];
    correctIndex?: number;
  };
}

export interface Lesson {
  id: string;
  title: string;
  subtitle?: string;
  duration: number; // in minutes
  cards: LessonCard[];
  type: "core" | "deep-dive";
  unlockAfter?: string; // lesson id needed to unlock
  xpReward: number;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  emoji: string;
  color: string; // tailwind gradient
  lessons: Lesson[];
  isAvailable: boolean;
}

/* ─────────── Lesson Content ─────────── */

const lesson1Cards: LessonCard[] = [
  {
    id: "l1-c1",
    type: "text",
    text: "Clean energy sounds simple.",
  },
  {
    id: "l1-c2",
    type: "text",
    text: "Produce energy without emissions. Problem solved.",
    subtext: "That was the promise.",
  },
  {
    id: "l1-c3",
    type: "visual",
    visualType: "flow-diagram",
    text: "The simplest version of an energy system.",
    subtext: "Sun flows to panel, panel flows to power. Clean. Direct. Obvious.",
  },
  {
    id: "l1-c4",
    type: "text",
    text: "But energy systems were never just about production.",
    subtext: "They were about something harder.",
  },
  {
    id: "l1-c5",
    type: "visual",
    visualType: "sun-city",
    text: "Imagine a city that runs entirely on solar.",
  },
  {
    id: "l1-c6",
    type: "text",
    text: "During the day, energy is abundant.",
    subtext: "At sunset, it disappears.",
  },
  {
    id: "l1-c7",
    type: "visual",
    visualType: "day-night",
    text: "Solar follows the sun's schedule — not yours.",
    subtext: "Production peaks at noon and falls to zero overnight.",
  },
  {
    id: "l1-c8",
    type: "text",
    text: "But demand doesn't disappear with the sun.",
    subtext: "Lights, appliances, hospitals — they keep running.",
  },
  {
    id: "l1-c9",
    type: "text",
    text: "For the first time, a deeper question appears.",
  },
  {
    id: "l1-c10",
    type: "text",
    text: "Not how much energy we produce.",
    subtext: "But when it's available.",
  },
  {
    id: "l1-c11",
    type: "question",
    text: "What would you add to the system?",
    interaction: {
      question: "What would you add to the system?",
      options: ["More solar panels", "Storage batteries", "Lower demand"],
    },
  },
  {
    id: "l1-c12",
    type: "insight",
    text: "Each choice changes the system.",
    subtext: "None of them fully solves it.",
  },
  {
    id: "l1-c13",
    type: "text",
    text: "More solar increases supply.",
    subtext: "But not at the right time.",
  },
  {
    id: "l1-c14",
    type: "visual",
    visualType: "storage-system",
    text: "Storage is a bridge across time.",
    subtext: "But it adds enormous cost — and its own constraints.",
  },
  {
    id: "l1-c15",
    type: "text",
    text: "Energy systems are not about production.",
  },
  {
    id: "l1-c16",
    type: "text",
    text: "They are about synchronizing supply and demand.",
    subtext: "Across every moment of every day.",
  },
  {
    id: "l1-c17",
    type: "completion",
    text: "You now understand that clean energy does not automatically create a stable system.",
  },
];

const lesson2Cards: LessonCard[] = [
  {
    id: "l2-c1",
    type: "text",
    text: "Solar energy feels obvious.",
  },
  {
    id: "l2-c2",
    type: "text",
    text: "Sunlight turns into electricity.",
    subtext: "Clean. Abundant. Free.",
  },
  {
    id: "l2-c3",
    type: "visual",
    visualType: "cost-curve",
    text: "And it is getting radically cheaper every year.",
    subtext: "Solar is now the cheapest electricity source ever recorded.",
  },
  {
    id: "l2-c4",
    type: "text",
    text: "But energy systems are never that simple.",
    subtext: "The physics is simple. The system is not.",
  },
  {
    id: "l2-c5",
    type: "visual",
    visualType: "solar-panel",
    text: "Solar panels produce electricity instantly — only when sunlight exists.",
  },
  {
    id: "l2-c6",
    type: "text",
    text: "You don't control solar energy.",
    subtext: "You receive it.",
  },
  {
    id: "l2-c7",
    type: "text",
    text: "And that changes the entire system.",
    subtext: "From predictable to variable.",
  },
  {
    id: "l2-c8",
    type: "visual",
    visualType: "duck-curve",
    text: "This is the duck curve.",
    subtext: "Solar floods the grid midday. Then demand spikes at sunset — when solar is gone.",
  },
  {
    id: "l2-c9",
    type: "question",
    text: "When does solar energy stop?",
    interaction: {
      question: "When does solar energy stop?",
      options: ["At sunset", "When demand drops", "Randomly"],
      correctIndex: 0,
    },
  },
  {
    id: "l2-c10",
    type: "insight",
    text: "At sunset, production drops to zero. But demand doesn't.",
    subtext: "This is not a design flaw. It is the nature of solar.",
  },
  {
    id: "l2-c11",
    type: "visual",
    visualType: "gap-chart",
    text: "This is the gap.",
    subtext: "Between when energy is available and when it's needed.",
  },
  {
    id: "l2-c12",
    type: "text",
    text: "Solar doesn't just produce energy.",
    subtext: "It reshapes when energy exists.",
  },
  {
    id: "l2-c13",
    type: "text",
    text: "You're no longer thinking about electricity.",
  },
  {
    id: "l2-c14",
    type: "text",
    text: "You're thinking about time.",
    subtext: "And that is a fundamentally different problem.",
  },
  {
    id: "l2-c15",
    type: "completion",
    text: "You now understand how solar changes time in the system.",
  },
];

const lesson3Cards: LessonCard[] = [
  {
    id: "l3-c1",
    type: "text",
    text: "Storage sounds like the solution.",
  },
  {
    id: "l3-c2",
    type: "text",
    text: "If solar only works during the day, just store the energy.",
    subtext: "Use it when you need it.",
  },
  {
    id: "l3-c3",
    type: "visual",
    visualType: "storage-system",
    text: "Solar → Battery → City. Elegant in theory.",
  },
  {
    id: "l3-c4",
    type: "text",
    text: "But the moment you try to build it, the problems begin.",
    subtext: "Starting with the numbers.",
  },
  {
    id: "l3-c5",
    type: "text",
    text: "Batteries are expensive.",
    subtext: "Storing one hour of US electricity demand costs roughly $400 billion in lithium batteries.",
  },
  {
    id: "l3-c6",
    type: "text",
    text: "And batteries don't just sit there.",
    subtext: "They degrade. They have fire risk. They have geographic limits.",
  },
  {
    id: "l3-c7",
    type: "visual",
    visualType: "gap-chart",
    text: "Storage reshapes the gap — but doesn't close it.",
    subtext: "It shifts energy in time. The mismatch gets smaller. But it remains.",
  },
  {
    id: "l3-c8",
    type: "text",
    text: "Storage doesn't eliminate the problem.",
    subtext: "It transforms it.",
  },
  {
    id: "l3-c9",
    type: "question",
    text: "What does storage actually solve?",
    interaction: {
      question: "What does storage actually solve?",
      options: ["The production problem", "The timing problem", "The cost problem"],
      correctIndex: 1,
    },
  },
  {
    id: "l3-c10",
    type: "insight",
    text: "Storage solves the timing problem — at a price.",
    subtext: "You trade an energy problem for an economics problem.",
  },
  {
    id: "l3-c11",
    type: "text",
    text: "And economics is where most energy transitions get stuck.",
    subtext: "Not physics. Not technology. Money.",
  },
  {
    id: "l3-c12",
    type: "visual",
    visualType: "cost-curve",
    text: "But here is the critical trend.",
    subtext: "Battery costs are falling as fast as solar costs once did.",
  },
  {
    id: "l3-c13",
    type: "text",
    text: "Storage is not a solution.",
    subtext: "It is a shift in what the problem is.",
  },
  {
    id: "l3-c14",
    type: "text",
    text: "From an energy problem.",
    subtext: "To a time-and-cost problem.",
  },
  {
    id: "l3-c15",
    type: "completion",
    text: "You now understand why storage shifts the problem rather than solving it.",
  },
];

/* ─────────── Course Structure ─────────── */

export const ENERGY_SYSTEMS_COURSE: Course = {
  id: "energy-systems",
  title: "Energy Systems",
  subtitle: "Understanding how energy actually works",
  description:
    "From solar panels to the grid, from storage costs to system trade-offs — build a real mental model of how the world runs on energy.",
  emoji: "⚡",
  color: "from-amber-500 to-orange-600",
  isAvailable: true,
  lessons: [
    // Core path
    {
      id: "lesson-1",
      title: "The illusion of clean energy",
      subtitle: "Why production is not the problem",
      duration: 5,
      type: "core",
      xpReward: 50,
      cards: lesson1Cards,
    },
    {
      id: "lesson-2",
      title: "Solar, simple but not simple",
      subtitle: "When energy becomes a question of time",
      duration: 4,
      type: "core",
      unlockAfter: "lesson-1",
      xpReward: 50,
      cards: lesson2Cards,
    },
    {
      id: "lesson-3",
      title: "Storage, shifting the problem",
      subtitle: "What batteries actually change",
      duration: 5,
      type: "core",
      unlockAfter: "lesson-2",
      xpReward: 60,
      cards: lesson3Cards,
    },
    {
      id: "lesson-4",
      title: "Cost, the real constraint",
      subtitle: "Why economics shapes energy more than physics",
      duration: 5,
      type: "core",
      unlockAfter: "lesson-3",
      xpReward: 60,
      cards: [],
    },
    {
      id: "lesson-5",
      title: "The grid, the invisible system",
      subtitle: "The infrastructure nobody sees",
      duration: 6,
      type: "core",
      unlockAfter: "lesson-4",
      xpReward: 70,
      cards: [],
    },
    {
      id: "lesson-6",
      title: "Trade-offs, no perfect system",
      subtitle: "Why every energy source has a cost",
      duration: 5,
      type: "core",
      unlockAfter: "lesson-5",
      xpReward: 80,
      cards: [],
    },
    // Deep dives
    {
      id: "deep-duck-curve",
      title: "The duck curve",
      subtitle: "Why solar overproduction is a real problem",
      duration: 4,
      type: "deep-dive",
      unlockAfter: "lesson-2",
      xpReward: 40,
      cards: [],
    },
    {
      id: "deep-grid-instability",
      title: "Grid instability",
      subtitle: "What happens when supply and demand diverge",
      duration: 4,
      type: "deep-dive",
      unlockAfter: "lesson-2",
      xpReward: 40,
      cards: [],
    },
    {
      id: "deep-battery-limits",
      title: "Battery limits",
      subtitle: "Why storage is harder than it sounds",
      duration: 4,
      type: "deep-dive",
      unlockAfter: "lesson-3",
      xpReward: 40,
      cards: [],
    },
    {
      id: "deep-pumped-hydro",
      title: "Pumped hydro",
      subtitle: "The largest battery in the world",
      duration: 3,
      type: "deep-dive",
      unlockAfter: "lesson-3",
      xpReward: 35,
      cards: [],
    },
    {
      id: "deep-cheap-energy",
      title: "Why cheap energy wins",
      subtitle: "The economics of energy transition",
      duration: 4,
      type: "deep-dive",
      unlockAfter: "lesson-4",
      xpReward: 40,
      cards: [],
    },
    {
      id: "deep-nuclear",
      title: "Nuclear, stability vs risk",
      subtitle: "The misunderstood source",
      duration: 5,
      type: "deep-dive",
      unlockAfter: "lesson-4",
      xpReward: 45,
      cards: [],
    },
    {
      id: "deep-fossil",
      title: "Fossil fuels, why they still dominate",
      subtitle: "The inconvenient physics of energy density",
      duration: 4,
      type: "deep-dive",
      unlockAfter: "lesson-5",
      xpReward: 40,
      cards: [],
    },
    {
      id: "deep-wind",
      title: "Wind, power without control",
      subtitle: "Variable generation at scale",
      duration: 4,
      type: "deep-dive",
      unlockAfter: "lesson-5",
      xpReward: 40,
      cards: [],
    },
  ],
};

export const COMING_SOON_COURSES: Course[] = [
  {
    id: "financial-systems",
    title: "Financial Systems",
    subtitle: "How money actually moves",
    description: "From central banks to crypto — the invisible architecture of capital.",
    emoji: "🏦",
    color: "from-emerald-500 to-teal-600",
    isAvailable: false,
    lessons: [],
  },
  {
    id: "climate-systems",
    title: "Climate Systems",
    subtitle: "The physics of a warming planet",
    description: "Carbon cycles, feedback loops, and why small changes compound.",
    emoji: "🌍",
    color: "from-sky-500 to-blue-600",
    isAvailable: false,
    lessons: [],
  },
  {
    id: "food-systems",
    title: "Food Systems",
    subtitle: "From soil to table",
    description: "The global supply chain you eat from every day.",
    emoji: "🌾",
    color: "from-lime-500 to-green-600",
    isAvailable: false,
    lessons: [],
  },
];

export const DAILY_THOUGHTS = [
  {
    id: "dt-1",
    text: "Every energy source is a trade-off. The question is which trade-offs you can live with.",
    author: "Energy Systems",
  },
  {
    id: "dt-2",
    text: "The grid is the largest machine ever built by humans. Most people have never thought about it.",
    author: "Energy Systems",
  },
  {
    id: "dt-3",
    text: "Solar panels don't produce energy when you need it. They produce energy when the sun allows it.",
    author: "Energy Systems",
  },
  {
    id: "dt-4",
    text: "Storage doesn't solve the energy problem. It reshapes it.",
    author: "Energy Systems",
  },
  {
    id: "dt-5",
    text: "In energy, physics sets the limits. Economics decides what we build.",
    author: "Energy Systems",
  },
];
