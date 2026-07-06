import { Stack, IconButton } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import { profile } from "../data/profile.js";

// Social icon row, reused by Hero and Contact. Links with no url are omitted.
export default function SocialLinks({ justifyContent = "flex-start", spacing = 1.5 }) {
  const items = [
    { key: "github", icon: <GitHubIcon />, href: profile.socials.github, label: "GitHub" },
    {
      key: "linkedin",
      icon: <LinkedInIcon />,
      href: profile.socials.linkedin,
      label: "LinkedIn",
    },
    {
      key: "email",
      icon: <EmailIcon />,
      href: profile.email ? `mailto:${profile.email}` : "",
      label: "Email",
    },
  ].filter((item) => item.href);

  return (
    <Stack direction="row" spacing={spacing} justifyContent={justifyContent}>
      {items.map((item) => (
        <IconButton
          key={item.key}
          href={item.href}
          target={item.key === "email" ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={item.label}
          sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
        >
          {item.icon}
        </IconButton>
      ))}
    </Stack>
  );
}
