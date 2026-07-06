import { Box, Stack, Chip, Typography, Divider } from "@mui/material";
import Section from "./Section.jsx";
import Experience from "./Experience.jsx";
import Reveal from "./Reveal.jsx";
import { skills } from "../data/profile.js";
import { monoFontFamily } from "../theme/index.js";

// Skills clusters — empty clusters are omitted.
function SkillCluster({ label, items }) {
  return (
    <Box sx={{ flex: 1, minWidth: 180 }}>
      <Typography sx={{ fontWeight: 600, mb: 2 }}>{label}</Typography>
      <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
        {items.map((item) => (
          <Chip
            key={item}
            label={item}
            variant="outlined"
            sx={{
              fontFamily: monoFontFamily,
              fontSize: "0.8125rem",
              "&:hover": { borderColor: "primary.main", color: "primary.main" },
            }}
          />
        ))}
      </Stack>
    </Box>
  );
}

export default function Skills() {
  const clusters = Object.entries(skills).filter(([, items]) => items.length > 0);

  return (
    <Section id="skills" number="04." title="what I work with">
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={4}
        sx={{ mb: 6, flexWrap: "wrap" }}
      >
        {clusters.map(([label, items], i) => (
          <Reveal key={label} delay={i * 80} sx={{ flex: 1, minWidth: 180 }}>
            <SkillCluster label={label} items={items} />
          </Reveal>
        ))}
      </Stack>

      <Divider sx={{ my: 6 }} />

      <Experience />
    </Section>
  );
}
