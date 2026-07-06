import { Box, Typography } from "@mui/material";
import Section from "./Section.jsx";
import ProjectCard from "./ProjectCard.jsx";
import Reveal from "./Reveal.jsx";
import { projects } from "../data/projects.js";

// Responsive card grid via CSS grid (version-safe, no MUI Grid API coupling).
export default function Projects() {
  return (
    <Section id="projects" number="03." title="things I've built">
      {projects.length === 0 ? (
        <Typography sx={{ color: "text.secondary", textAlign: "center" }}>
          More coming soon.
        </Typography>
      ) : (
        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
          }}
        >
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 90} sx={{ height: "100%" }}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </Box>
      )}
    </Section>
  );
}
