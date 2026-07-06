import { createContext, useContext } from "react";

// Shared context + hook for the color mode. Kept separate from the provider
// component so the provider file only exports a component (fast-refresh rule).
export const ColorModeContext = createContext({ mode: "dark", toggle: () => {} });

export function useColorMode() {
  return useContext(ColorModeContext);
}
