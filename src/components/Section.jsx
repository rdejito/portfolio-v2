import { Box, Container, Stack, Typography } from "@mui/material";
import Reveal from "./Reveal.jsx";

// Reusable section shell: anchor id + sticky-nav scroll offset and vertical rhythm.
// The heading reveals on scroll; children manage their own (staggered) reveals.
export default function Section({ id, number, title, maxWidth = "lg", children }) {
  return (
    <Box
      component="section"
      id={id}
      sx={{ py: { xs: 8, md: 12 }, scrollMarginTop: "80px" }}
    >
      <Container maxWidth={maxWidth}>
        {title && (
          <Reveal>
            <Stack spacing={1} sx={{ mb: 6 }}>
              {number && (
                <Typography variant="caption" sx={{ color: "primary.main" }}>
                  {number}
                </Typography>
              )}
              <Typography variant="h2">{title}</Typography>
            </Stack>
          </Reveal>
        )}
        {children}
      </Container>
    </Box>
  );
}
