import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Self-hosted fonts (weights used by the theme).
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/fira-code/400.css";
import "@fontsource/fira-code/500.css";
import "@fontsource/fira-code/600.css";
import App from "./App.jsx";
import { ColorModeProvider } from "./theme/color-mode.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ColorModeProvider>
      <App />
    </ColorModeProvider>
  </StrictMode>,
);
