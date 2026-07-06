import { Box, Stack, Typography } from "@mui/material";
import Reveal from "./Reveal.jsx";
import { experience } from "../data/profile.js";

// Hand-built vertical timeline (dot + connector rail) — no @mui/lab dependency.
function TimelineEntry({ entry, isLast }) {
  return (
    <Stack direction="row" spacing={2}>
      {/* Rail: dot + connecting line */}
      <Stack alignItems="center" sx={{ width: 12 }}>
        <Box
          sx={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            bgcolor: "primary.main",
            mt: 0.5,
            flexShrink: 0,
          }}
        />
        {!isLast && (
          <Box sx={{ width: 2, flexGrow: 1, bgcolor: "divider", mt: 0.5 }} />
        )}
      </Stack>

      {/* Content */}
      <Stack spacing={0.5} sx={{ pb: isLast ? 0 : 4 }}>
        <Typography variant="caption" sx={{ color: "primary.main" }}>
          {entry.period}
        </Typography>
        <Typography sx={{ fontWeight: 600, color: "text.primary" }}>
          {entry.role} · {entry.org}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {entry.blurb}
        </Typography>
      </Stack>
    </Stack>
  );
}

export default function Experience() {
  if (experience.length === 0) return null;

  return (
    <Box>
      <Typography variant="h3" sx={{ mb: 3 }}>
        experience
      </Typography>
      {experience.map((entry, i) => (
        <Reveal key={`${entry.period}-${entry.role}`} delay={i * 90}>
          <TimelineEntry
            entry={entry}
            isLast={i === experience.length - 1}
          />
        </Reveal>
      ))}
    </Box>
  );
}
