export const courses = [
  {
    id: "climate-foundations",
    title: "Climate Foundations",
    subtitle: "Understanding how the climate system actually works",
    icon: "🌍",
    lessons: [
      {
        id: "greenhouse-effect",
        title: "The greenhouse effect, explained simply",
        duration: "5 min",
        description: "Why Earth is warm enough for life",
        cards: [
          {
            type: "text",
            content:
              "The Earth is warm enough to support life. But it shouldn’t be.",
          },
          {
            type: "text",
            content:
              "Based on its distance from the sun, Earth should be much colder.",
          },
          {
            type: "visual",
            content: "Sunlight reaches Earth.",
            visual: "sun-earth-heat-flow",
          },
          {
            type: "question",
            question: "What happens if more heat is trapped?",
            options: [
              "Nothing changes",
              "The system becomes warmer",
              "The system becomes colder",
            ],
            response:
              "Correct. When more heat is trapped, the entire system warms up.",
          },
          {
            type: "insight",
            content:
              "The greenhouse effect is not the problem. The imbalance is.",
          },
        ],
      },
    ],
  },
  {
    id: "carbon-changes-everything",
    title: "Why carbon changes everything",
    duration: "5 min",
    description: "Why CO₂ is at the center of climate change",
    cards: [
      {
        type: "text",
        content: "Not all gases in the atmosphere behave the same way.",
      },

      {
        type: "text",
        content: "Some gases let heat escape. Others trap it.",
      },

      {
        type: "highlight",
        content:
          "Carbon dioxide is one of the most important heat-trapping gases.",
      },

      {
        type: "visual",
        suggestion:
          "Atmosphere with different gases, CO2 highlighted trapping heat",
      },

      {
        type: "text",
        content: "CO₂ is naturally part of the Earth's system.",
      },

      {
        type: "text",
        content:
          "It moves between the air, oceans, soil, and living organisms.",
      },

      {
        type: "visual",
        suggestion:
          "Simple carbon cycle diagram: atmosphere ↔ ocean ↔ plants ↔ soil",
      },

      {
        type: "text",
        content: "For thousands of years, this system stayed in balance.",
      },

      {
        type: "text",
        content:
          "The amount of carbon entering the atmosphere was roughly equal to the amount leaving it.",
      },

      {
        type: "highlight",
        content: "Balance kept the climate stable.",
      },

      {
        type: "text",
        content: "But human activity changed that balance.",
      },

      {
        type: "text",
        content:
          "Burning fossil fuels releases large amounts of stored carbon into the atmosphere.",
      },

      {
        type: "visual",
        suggestion: "Factory + car emissions adding CO2 into atmosphere",
      },

      {
        type: "text",
        content: "This carbon was stored underground for millions of years.",
      },

      {
        type: "text",
        content: "Now it is being released in a very short time.",
      },

      {
        type: "question",
        question:
          "What happens when more carbon enters the system than leaves it?",
        options: [
          "The system stays balanced",
          "Carbon builds up in the atmosphere",
          "Carbon disappears naturally",
        ],
        response:
          "Correct. When more carbon enters than leaves, it accumulates in the atmosphere.",
      },

      {
        type: "text",
        content: "As CO₂ builds up, more heat is trapped in the atmosphere.",
      },

      {
        type: "text",
        content: "This strengthens the greenhouse effect.",
      },

      {
        type: "visual",
        suggestion: "Before vs after: low CO2 vs high CO2 trapping more heat",
      },

      {
        type: "text",
        content: "The result is not just higher temperatures.",
      },

      {
        type: "text",
        content: "It changes weather patterns, ocean behavior, and ecosystems.",
      },

      {
        type: "insight",
        content: "Carbon is not just a gas. It is a system imbalance.",
      },
    ],
  },
];
