import { Box, Container, Stack, Typography, Button } from "@mui/material";
import { profile } from "../data/profile.js";
import SocialLinks from "./SocialLinks.jsx";

// Full-viewport intro. Left-aligned, above the fold.
export default function Hero() {
  return (
    <Box
      component="section"
      id="top"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        pt: 12,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          spacing={3}
          sx={{
            maxWidth: 760,
            // Staggered entrance on load — each direct child fades up in turn.
            "& > *": { animation: "heroFadeUp 600ms ease-out both" },
            "& > *:nth-of-type(1)": { animationDelay: "80ms" },
            "& > *:nth-of-type(2)": { animationDelay: "200ms" },
            "& > *:nth-of-type(3)": { animationDelay: "320ms" },
            "& > *:nth-of-type(4)": { animationDelay: "440ms" },
            "& > *:nth-of-type(5)": { animationDelay: "560ms" },
            "@keyframes heroFadeUp": {
              from: { opacity: 0, transform: "translateY(16px)" },
              to: { opacity: 1, transform: "none" },
            },
            "@media (prefers-reduced-motion: reduce)": {
              "& > *": { animation: "none" },
            },
          }}
        >
          <Typography variant="caption" sx={{ color: "primary.main" }}>
            01. hi, my name is
          </Typography>

          <Box>
            <Typography
              variant="h1"
              sx={{
                display: "inline-block",
                // Mint→indigo gradient clipped to the text, slowly shimmering.
                background: (t) =>
                  `linear-gradient(90deg, ${t.palette.primary.main}, ${t.palette.secondary.main}, ${t.palette.primary.main})`,
                backgroundSize: "200% auto",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
                animation: "nameShimmer 8s ease-in-out infinite",
                "@keyframes nameShimmer": {
                  "0%": { backgroundPosition: "0% center" },
                  "100%": { backgroundPosition: "200% center" },
                },
                // Fallback: if background-clip:text is unsupported, show solid text
                // instead of an invisible (transparent) name.
                "@supports not ((-webkit-background-clip: text) or (background-clip: text))":
                  {
                    color: "text.primary",
                    WebkitTextFillColor: "initial",
                    background: "none",
                  },
                "@media (prefers-reduced-motion: reduce)": { animation: "none" },
              }}
            >
              {profile.name}
            </Typography>
            <Typography
              variant="h2"
              component="p"
              sx={{ color: "text.secondary", mt: 1 }}
            >
              {profile.tagline}
            </Typography>
          </Box>

          <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: 620 }}>
            {profile.valueProp}
          </Typography>

          <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
            <Button variant="outlined" color="primary" href="#projects">
              View my work →
            </Button>
            {profile.resumeUrl && (
              <Button
                variant="text"
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </Button>
            )}
          </Stack>

          <Box sx={{ mt: 2 }}>
            <SocialLinks />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
