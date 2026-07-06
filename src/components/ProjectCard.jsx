import { useState } from "react";
import {
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Box,
  Stack,
  Chip,
  Typography,
  IconButton,
  Button,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import { monoFontFamily } from "../theme/index.js";

// Gradient placeholder shown when a project has no image (or it fails to load).
// Theme-aware so it reads correctly in both dark and light mode.
function MediaFallback({ title }) {
  return (
    <Box
      sx={{
        height: 180,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: (t) =>
          t.palette.mode === "dark"
            ? "linear-gradient(135deg, #111827, #1f2a44)"
            : "linear-gradient(135deg, #e8eef5, #d4dce8)",
        color: "primary.main",
        fontFamily: monoFontFamily,
        fontSize: "1.75rem",
        fontWeight: 600,
      }}
    >
      {title.slice(0, 2).toUpperCase()}
    </Box>
  );
}

export default function ProjectCard({ project }) {
  const { title, description, image, tags, repoUrl, liveUrl } = project;
  const [imgError, setImgError] = useState(false);
  const showImage = image && !imgError;

  return (
    <Card
      variant="outlined"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        // Soft lift in light mode so white cards separate from the tinted page;
        // dark mode leans on the border instead.
        boxShadow: (t) =>
          t.palette.mode === "light" ? "0 8px 28px rgba(15,23,42,0.12)" : "none",
        transition:
          "transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease",
        "&:hover": {
          transform: "translateY(-4px)",
          borderColor: "primary.main",
          boxShadow: (t) =>
            t.palette.mode === "light" ? "0 18px 44px rgba(15,23,42,0.18)" : "none",
        },
      }}
    >
      {showImage ? (
        <CardMedia
          component="img"
          image={image}
          alt={`${title} preview`}
          onError={() => setImgError(true)}
          sx={{ height: 180, objectFit: "cover" }}
        />
      ) : (
        <MediaFallback title={title} />
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h5" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {description}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 1.5, flexWrap: "wrap", gap: 1 }}>
          {tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              variant="outlined"
              color="primary"
              sx={{ fontFamily: monoFontFamily, fontSize: "0.75rem" }}
            />
          ))}
        </Stack>
      </CardContent>

      {(repoUrl || liveUrl) && (
        <CardActions sx={{ px: 2, pb: 2 }}>
          {repoUrl && (
            <IconButton
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} source code`}
              size="small"
            >
              <GitHubIcon fontSize="small" />
            </IconButton>
          )}
          {liveUrl && (
            <Button
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              endIcon={<LaunchIcon />}
              size="small"
            >
              Live
            </Button>
          )}
        </CardActions>
      )}
    </Card>
  );
}
