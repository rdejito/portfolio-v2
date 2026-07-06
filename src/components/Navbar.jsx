import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  useScrollTrigger,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useColorMode } from "../theme/color-mode-context.js";
import { NAV_LINKS } from "../data/nav-links.js";

export default function Navbar({ initials = "JD" }) {
  const { mode, toggle } = useColorMode();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 32 });

  const themeToggle = (
    <IconButton onClick={toggle} aria-label="Toggle color mode" color="inherit">
      {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
    </IconButton>
  );

  return (
    <AppBar
      position="fixed"
      elevation={0}
      color="transparent"
      sx={{
        bgcolor: scrolled ? "background.paper" : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: scrolled ? 1 : 0,
        borderColor: "divider",
        transition: "background-color 200ms ease, border-color 200ms ease",
      }}
    >
      <Toolbar sx={{ px: { xs: 2, md: 4 } }}>
        <Typography
          variant="caption"
          component="a"
          href="#top"
          sx={{
            fontSize: "1.125rem",
            fontWeight: 600,
            color: "primary.main",
            textDecoration: "none",
            flexGrow: 1,
          }}
        >
          {initials}
        </Typography>

        {/* Desktop nav */}
        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
          {NAV_LINKS.map((link) => (
            <Button
              key={link.href}
              href={link.href}
              sx={{
                color: "text.secondary",
                position: "relative",
                "&:hover": { color: "primary.main", backgroundColor: "transparent" },
                // Underline slides in from the left on hover.
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 8,
                  right: 8,
                  bottom: 6,
                  height: 2,
                  bgcolor: "primary.main",
                  transform: "scaleX(0)",
                  transformOrigin: "left",
                  transition: "transform 200ms ease",
                },
                // Underline shows on hover AND keyboard focus (a11y parity).
                "&:hover::after, &:focus-visible::after": { transform: "scaleX(1)" },
                "@media (prefers-reduced-motion: reduce)": {
                  "&::after": { transition: "none" },
                },
              }}
            >
              {link.label}
            </Button>
          ))}
          {themeToggle}
        </Box>

        {/* Mobile nav */}
        <Box sx={{ display: { xs: "flex", md: "none" }, alignItems: "center" }}>
          {themeToggle}
          <IconButton
            aria-label="Open navigation menu"
            color="inherit"
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Box>
      </Toolbar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <List sx={{ width: 220 }}>
          {NAV_LINKS.map((link) => (
            <ListItem key={link.href} disablePadding>
              <ListItemButton
                component="a"
                href={link.href}
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemText primary={link.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
