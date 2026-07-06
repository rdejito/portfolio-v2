import { Stack, Typography, Avatar, Box } from "@mui/material";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { profile, about } from "../data/profile.js";
import { initialsOf } from "../utils/initials.js";

export default function About() {
  return (
    <Section id="about" number="02." title="about">
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={6}
        alignItems={{ xs: "flex-start", md: "center" }}
      >
        <Reveal sx={{ flex: 1 }}>
          <Stack spacing={2}>
            {about.map((para, i) => (
              <Typography
                key={i}
                variant="body1"
                sx={{ color: "text.secondary" }}
              >
                {para}
              </Typography>
            ))}
          </Stack>
        </Reveal>

        <Reveal delay={120} sx={{ flexShrink: 0, mx: { xs: "auto", md: 0 } }}>
          {" "}
          <Box
            sx={{
              display: "flex",
              justifyContent: { xs: "center", md: "flex-start" },
            }}
          >
            <Avatar
              src={profile.portraitUrl || undefined}
              alt={`Portrait of ${profile.name}`}
              sx={{
                width: 240,
                height: 240,
                border: "2px solid",
                borderColor: "primary.main",
                fontSize: "3rem",
                bgcolor: "background.paper",
                color: "primary.main",
                // Soft accent halo for a bit of depth.
                boxShadow: (t) => `0 12px 40px ${t.palette.primary.main}33`,
                transition: "transform 250ms ease, box-shadow 250ms ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: (t) => `0 18px 50px ${t.palette.primary.main}4d`,
                },
              }}
            >
              {initialsOf(profile.name)}
            </Avatar>
          </Box>
        </Reveal>
      </Stack>
    </Section>
  );
}
