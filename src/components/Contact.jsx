import { useState } from "react";
import { Box, Stack, Typography, TextField, Button } from "@mui/material";
import Section from "./Section.jsx";
import SocialLinks from "./SocialLinks.jsx";
import Reveal from "./Reveal.jsx";
import { profile } from "../data/profile.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: "", email: "", message: "" };

// mailto-based contact form (zero backend). On submit it validates, then opens
// the visitor's mail client with the message prefilled.
export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!EMAIL_RE.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    // Clear the form once the mail client has been handed the message.
    setForm(EMPTY);
    setErrors({});
  };

  return (
    <Section id="contact" number="05." title="get in touch" maxWidth="sm">
      <Reveal>
      <Stack spacing={3} sx={{ textAlign: "center" }}>
        <Typography variant="body1" sx={{ color: "text.secondary" }}>
          Have a project or just want to say hi? My inbox is always open.
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2.5}>
            <TextField
              label="Name"
              value={form.name}
              onChange={handleChange("name")}
              error={Boolean(errors.name)}
              helperText={errors.name}
              fullWidth
              required
            />
            <TextField
              label="Email"
              type="email"
              value={form.email}
              onChange={handleChange("email")}
              error={Boolean(errors.email)}
              helperText={errors.email}
              fullWidth
              required
            />
            <TextField
              label="Message"
              value={form.message}
              onChange={handleChange("message")}
              error={Boolean(errors.message)}
              helperText={errors.message}
              fullWidth
              required
              multiline
              minRows={4}
            />
            <Button type="submit" variant="contained" color="primary" fullWidth>
              Send message →
            </Button>
          </Stack>
        </Box>

        <Box sx={{ mt: 2 }}>
          <SocialLinks justifyContent="center" spacing={2} />
        </Box>
      </Stack>
      </Reveal>
    </Section>
  );
}
