"use client";
import { useEffect, useLayoutEffect } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { watchFocusRing } from "@/lib/focusRing";
import { floatingScrollbar } from "@/lib/scrollbar";
import { theme } from "./theme";

export default function Providers({ children }: { children: React.ReactNode }) {
  // before the first paint, so a button that takes focus as the page opens never flashes an outline
  useLayoutEffect(watchFocusRing, []);
  useEffect(floatingScrollbar, []);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
