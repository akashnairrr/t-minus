"use client";
import { useLayoutEffect } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { watchFocusRing } from "@/lib/focusRing";
import { theme } from "./theme";

export default function Providers({ children }: { children: React.ReactNode }) {
  // before the first paint, so a button that takes focus as the page opens never flashes an outline
  useLayoutEffect(watchFocusRing, []);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
