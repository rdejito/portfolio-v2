import { Box } from "@mui/material";
import { useInView } from "../hooks/use-in-view.js";

// Fades + slides its children in when scrolled into view. `delay` (ms) enables
// staggering when several Reveals share a parent. Under reduced motion the
// underlying hook reports inView immediately, so content simply appears.
export default function Reveal({ children, delay = 0, y = 20, sx }) {
  const [ref, inView] = useInView();

  return (
    <Box
      ref={ref}
      sx={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : `translateY(${y}px)`,
        transition: `opacity 600ms ease-out ${delay}ms, transform 600ms ease-out ${delay}ms`,
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
