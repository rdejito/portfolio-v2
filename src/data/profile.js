// Real profile content for Rainiel Dejito.
// Edit freely — empty optional fields (resume, portrait, socials) hide their UI.

export const profile = {
  name: "Rainiel Dejito",
  tagline: "Building for the web, one project at a time.",
  valueProp:
    "A Computer Engineering Technology student and developer trainee at " +
    "Sun Asterisk, focused on building clean, functional web interfaces " +
    "with React and TypeScript. Early in the journey — and learning fast.",
  // Set to a path under /public (e.g. "/resume.pdf") to show the Resume button.
  resumeUrl: "",
  // Set to a path under /public (e.g. "/portrait.jpg"); empty shows initials.
  portraitUrl: "/portrait.jpg",
  email: "dejitoleiniar06@gmail.com",
  socials: {
    // Add these when on your personal machine — icons appear automatically.
    github: "https://github.com/rdejito",
    linkedin: "www.linkedin.com/in/rainiel-dejito-b60288394",
  },
};

export const about = [
  "I'm a Computer Engineering Technology student at CITE Technical Institute " +
    "and a Developer Trainee (DTS) at Sun Asterisk Software Development Inc., " +
    "where I'm learning to build real-world web applications with modern tools " +
    "like React, Next.js, and TypeScript.",
  "I'm early in my journey and honest about it — steadily sharpening my craft " +
    "and genuinely excited to grow with every project I take on.",
];

// Skills grouped into clusters. Empty clusters are omitted at render time.
export const skills = {
  Languages: ["HTML", "CSS", "JavaScript", "TypeScript"],
  "Frameworks & Libraries": ["React", "Next.js", "Nest.js"],
  Tools: ["VS Code", "Git", "Vite", "npm", "ESLint"],
};

// Vertical experience timeline (most recent first).
export const experience = [
  {
    period: "March 2026 — Present",
    role: "Developer Trainee (DTS)",
    org: "Sun Asterisk Software Development Inc.",
    blurb:
      "Training as a developer within a professional software team, building " +
      "web applications with React, Next.js, and TypeScript.",
  },
  {
    period: "August 2024 — Present",
    role: "Computer Engineering Technology Student",
    org: "CITE Technical Institute Inc.",
    blurb:
      "Pursuing a Diploma in Computer Engineering Technology, building a " +
      "foundation across software and hardware fundamentals.",
  },
];
