import { Box, Container, Divider, Typography } from "@mui/material";
import { profile } from "../data/profile.js";

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 8 }}>
      <Divider />
      <Container maxWidth="lg">
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", textAlign: "center", py: 4 }}
        >
          Built with React + MUI · © 2026 {profile.name}
        </Typography>
      </Container>
    </Box>
  );
}
