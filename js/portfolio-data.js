const PORTFOLIO = {
  owner: {
    name: "Sarita Schneider",
    role: "Industrial Designer",
    email: "saritalschneider@gmail.com",
    phone: "+14439080221"
  },
  projects: [
    {
      slug: "diallock",
      title: "DialLock",
      year: "Spring 2024",
      duration: "6 Weeks",
      category: "Human-centered safety",
      shortDescription:
        "A low-tech PPE enforcement system integrated into a workshop light switch workflow.",
      summary:
        "DialLock addresses unsafe workshop habits by linking access to task lighting with retrieval of protective equipment. The mechanism fits into existing routines instead of adding another step users ignore.",
      challenge:
        "How might a home woodworker be nudged into safer behavior without surveillance or expensive connected devices?",
      outcome:
        "A weighted two-way locking mechanism prototype with sound-reactive LEDs and a refined ergonomic knob interface.",
      skills: ["Observation research", "Mechanism design", "Prototype fabrication", "Arduino basics"],
      coverPage: 4,
      pageRange: [4, 16]
    },
    {
      slug: "cascade-planter",
      title: "Cascade Planter",
      year: "Spring 2024",
      duration: "4 Weeks",
      category: "Sustainable living systems",
      shortDescription:
        "A modular ceramic planter concept to support in-home food growth in compact spaces.",
      summary:
        "Cascade Planter explores vertical modular growth with terracotta 3D-printing workflows. The form balances water transfer, manufacturability, and everyday care tasks in small homes.",
      challenge:
        "How might a modular planter help users in food deserts grow nutritious food with limited indoor space?",
      outcome:
        "A Rhino-developed, ceramic-ready form system tested through iterative 3D printing and process parameter tuning.",
      skills: ["Rhino 3D", "CMF exploration", "Additive manufacturing", "Form development"],
      coverPage: 17,
      pageRange: [17, 24]
    },
    {
      slug: "nothing-rover-1",
      title: "NOTHING rover(1)",
      year: "Fall 2024",
      duration: "6 Weeks",
      category: "Speculative mobility",
      shortDescription:
        "A lunar terrain rover concept extending Nothing's visual language into a new market.",
      summary:
        "This project translates Nothing's transparent, graphic-first consumer-electronics DNA into an all-terrain lunar vehicle concept with visible engineering and strong brand continuity.",
      challenge:
        "How might Nothing expand beyond consumer tech while preserving its signature design identity?",
      outcome:
        "A concept rover with coherent brand cues, terrain-driven form factors, and puncture-resistant all-terrain intent.",
      skills: ["Brand translation", "Concept design", "Visual systems", "Speculative storytelling"],
      coverPage: 25,
      pageRange: [25, 36]
    }
  ]
};

function getProject(slug) {
  return PORTFOLIO.projects.find((project) => project.slug === slug);
}

function getProjectIndex(slug) {
  return PORTFOLIO.projects.findIndex((project) => project.slug === slug);
}

function makePagePath(page) {
  const n = String(page).padStart(2, "0");
  return `assets/pages/page-${n}.jpg`;
}
