import { GlobalStyles } from "@mui/material";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { profile } from "./data/profile.js";
import { initialsOf } from "./utils/initials.js";

// Ambient gradient glows layered over the base background — accent (primary) and
// secondary blobs at three corners so color is present across the whole scroll
// (background-attachment: fixed keeps them anchored to the viewport). Light mode
// runs bolder because a light base swallows subtle color.
const bodyBackground = (theme) => {
  if (theme.palette.mode === "dark") {
    return (
      "radial-gradient(1100px 600px at 10% -8%, rgba(100,255,218,0.14), transparent 60%)," +
      "radial-gradient(1000px 560px at 100% 4%, rgba(124,147,255,0.14), transparent 55%)," +
      "radial-gradient(900px 700px at 50% 108%, rgba(100,255,218,0.08), transparent 55%)," +
      "#0a0e1a"
    );
  }
  return (
    "radial-gradient(1200px 640px at 8% -6%, rgba(13,148,124,0.34), transparent 58%)," +
    "radial-gradient(1050px 620px at 98% 6%, rgba(91,110,225,0.30), transparent 56%)," +
    "radial-gradient(950px 760px at 50% 106%, rgba(13,148,124,0.20), transparent 55%)," +
    "linear-gradient(180deg, #dbe6f3, #e6ecf5)"
  );
};

// Smooth anchor scrolling + ambient background. Motion disabled under reduced-motion.
const globalStyles = (
  <GlobalStyles
    styles={(theme) => ({
      html: { scrollBehavior: "smooth" },
      body: {
        background: bodyBackground(theme),
        backgroundAttachment: "fixed",
        minHeight: "100vh",
      },
      "@media (prefers-reduced-motion: reduce)": {
        html: { scrollBehavior: "auto" },
      },
    })}
  />
);

export default function App() {
  return (
    <>
      {globalStyles}
      <Navbar initials={initialsOf(profile.name)} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
