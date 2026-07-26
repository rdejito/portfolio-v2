// Projects — add/edit objects here; no JSX changes needed.
// image: path under /public (e.g. "/projects/foo.webp") or "" for gradient fallback.
// repoUrl / liveUrl: leave "" to hide that action button.

export const projects = [
  {
    title: "Personal Portfolio",
    description:
      "This site — a single-page portfolio built with React, Vite, and MUI, " +
      "featuring a dark-first theme with a light-mode toggle.",
    image: "/snapshot-portfolio.png",
    tags: ["React", "Vite", "MUI"],
    repoUrl: "https://github.com/rdejito/portfolio-v2",
    liveUrl: "https://portfolio-lovat-gamma-49.vercel.app/",
  },
  {
    title: "Pomodoro Timer",
    description:
      "A very simple pomodoro timer created with React + Vite + other packages.",
    image: "",
    tags: ["React", "Vite"],
    repoUrl: "https://github.com/rdejito/very-basic-pomodoro",
    liveUrl: "",
  },
];
