"use client";
import { createTheme } from "@mui/material/styles";
import { C } from "./colors";
import { QUIET } from "@/lib/focusRing";
import { DESKTOP, THUMB_CLASS } from "@/lib/scrollbar";

const display = "var(--font-display), sans-serif";
const body = "var(--font-body), sans-serif";

/** A cream card with a thick outline, standing on a hard drop. */
const card = {
  backgroundColor: C.cream,
  color: C.ink,
  border: `3px solid ${C.ink}`,
  borderRadius: 16,
  boxShadow: `0 6px 0 ${C.drop}`,
} as const;

declare module "@mui/material/styles" {
  interface TypographyVariants {
    label: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    label?: React.CSSProperties;
  }
}
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    label: true;
  }
}

/** A chunky arcade button that sinks onto its drop when pressed. */
const arcadeButton = (bg: string, hover: string, text: string) => ({
  color: text,
  backgroundColor: bg,
  "&:hover": { backgroundColor: hover },
});

export const theme = createTheme({
  // Cards are light, so the theme is too; the dark page sets its own text colours.
  palette: {
    mode: "light",
    primary: { main: C.orange, contrastText: C.ink },
    secondary: { main: C.gold, contrastText: C.ink },
    error: { main: C.bad, contrastText: C.cream },
    success: { main: C.good, contrastText: C.cream },
    info: { main: C.berry, contrastText: C.cream },
    background: { default: C.root, paper: C.cream },
    text: { primary: C.ink, secondary: C.inkSoft },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: body,
    fontSize: 16,
    body1: { fontSize: 17, lineHeight: 1.45 },
    body2: { fontSize: 15, lineHeight: 1.45 },
    h1: { fontFamily: display, fontWeight: 800, fontSize: 30, lineHeight: 1.12, letterSpacing: "-0.025em" },
    h2: { fontFamily: display, fontWeight: 800, fontSize: 22, lineHeight: 1.2, letterSpacing: "-0.015em" },
    button: { fontFamily: display, fontWeight: 700, fontSize: 18, letterSpacing: 0.3, textTransform: "none" },
    // Small spaced labels: kickers, part names, timer digits.
    label: { fontFamily: display, fontWeight: 700, fontSize: 13, lineHeight: 1.4, letterSpacing: 1 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        // one look for everyone: "only" also stops browsers that darken pages by themselves in dark mode
        html: { colorScheme: "only light" },
        [`@media ${DESKTOP}`]: {
          "*": { scrollbarWidth: "none" },
          "*::-webkit-scrollbar": { display: "none" },
        },
        // the scrollbar that shows while scrolling (lib/scrollbar.ts)
        [`.${THUMB_CLASS}`]: {
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 2000,
          width: 8,
          borderRadius: 999,
          backgroundColor: C.scroll,
          forcedColorAdjust: "none",
          opacity: 0,
          pointerEvents: "none",
          touchAction: "none",
          transition: "opacity 0.25s",
          "&[data-on]": { opacity: 1, pointerEvents: "auto" },
        },
        body: {
          // the focus outline: gold on the dark page, berry on cream (see MuiPaper)
          "--focus": C.gold,
          minHeight: "100dvh",
          WebkitTapHighlightColor: "transparent",
          color: C.cream,
          backgroundColor: C.root,
        },
        // no outline until the player moves around with the keyboard (lib/focusRing.ts)
        [`html[${QUIET}] body, html[${QUIET}] .MuiPaper-root`]: { "--focus": "transparent" },
        // Buttons turn off MUI's ripple, which also drops its focus style, so draw one for keyboard focus.
        // Text fields already light up when focused; tabindex=-1 is a dialog's own focus target.
        "*:focus-visible:not(input, textarea, .MuiInputBase-input, [tabindex='-1'])": {
          outline: "3px solid var(--focus)",
          outlineOffset: 3,
        },
        a: { color: C.gold },
        ".MuiPaper-root a": { color: C.berry },
        kbd: {
          fontFamily: body,
          fontWeight: 700,
          fontSize: "0.88em",
          padding: "1px 7px",
          borderRadius: 6,
          color: C.ink,
          backgroundColor: "#ffffff",
          border: `2px solid ${C.ink}`,
          borderBottomWidth: 3,
          whiteSpace: "nowrap",
        },
        "@keyframes nudge": { "50%": { transform: "scale(1.03)" } },
        "@keyframes fade": { "50%": { opacity: 0.45 } },
        "@keyframes captionPop": { from: { transform: "translateX(-50%) scale(1.3)", opacity: 0 } },
        // A landing part (lib/scene/landing.ts). `--land` is the time until it hits; these all fire on that beat.
        "@keyframes hush": {
          "28%, 97%": { filter: "brightness(0.2)" },
          "100%": { filter: "none" },
        },
        "@keyframes stamp": {
          "0%": { transform: "scale(2.4) rotate(-6deg)", opacity: 0 },
          "55%": { transform: "scale(0.92)", opacity: 1 },
          "100%": { transform: "none", opacity: 1 },
        },
        "@keyframes reveal": { from: { opacity: 0 } },
        "@keyframes knock": { "18%": { transform: "translateY(6px)" }, "50%": { transform: "translateY(-2px)" } },
        "@keyframes gild": { from: { backgroundColor: C.cream } },
        // For players who ask their device for less motion. The scene has its own switch (lib/scene/scene.ts).
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            animationDuration: "0.01ms !important",
            animationDelay: "0s !important",
            animationIterationCount: "1 !important",
            transitionDuration: "0.01ms !important",
          },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: "none", "--focus": C.berry, ...card } },
    },
    MuiButton: {
      defaultProps: { variant: "contained", disableElevation: true, disableRipple: true },
      styleOverrides: {
        root: {
          minHeight: 52,
          padding: "8px 20px",
          lineHeight: 1.2,
          borderRadius: 12,
          border: `3px solid ${C.ink}`,
          boxShadow: `0 4px 0 ${C.ink}`,
          transition: "transform 0.06s, box-shadow 0.06s, background-color 0.12s",
          // MUI flattens a focused button, but it should keep its drop
          "&:hover, &.Mui-focusVisible": { boxShadow: `0 4px 0 ${C.ink}` },
          "&:active, &.Mui-focusVisible:active": { transform: "translateY(4px)", boxShadow: `0 0 0 ${C.ink}` },
          "&.Mui-disabled": {
            color: "#8a6a55",
            backgroundColor: C.sandLine,
            borderColor: "#8a6a55",
            boxShadow: "none",
          },
        },
        sizeSmall: { minHeight: 40, padding: "4px 14px", fontSize: 15 },
      },
      variants: [
        { props: { color: "primary" }, style: arcadeButton(C.orange, "#ff7340", C.ink) },
        { props: { color: "secondary" }, style: arcadeButton(C.gold, "#ffd06e", C.ink) },
        { props: { color: "error" }, style: arcadeButton(C.bad, "#d5303a", C.cream) },
      ],
    },
    MuiIconButton: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          width: 42,
          height: 42,
          padding: 0,
          borderRadius: 12,
          color: C.ink,
          backgroundColor: C.cream,
          border: `3px solid ${C.ink}`,
          boxShadow: `0 4px 0 ${C.drop}`,
          transition: "transform 0.06s, box-shadow 0.06s",
          "&:hover": { backgroundColor: "#ffffff" },
          "&:active": { transform: "translateY(4px)", boxShadow: "none" },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontSize: 15,
          fontWeight: 500,
          color: C.ink,
          backgroundColor: "#ffffff",
          border: `2px solid ${C.ink}`,
          "&:hover, &.Mui-focusVisible": { backgroundColor: C.sand },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          minHeight: 52,
          fontSize: 18,
          fontWeight: 500,
          color: C.ink,
          backgroundColor: "#ffffff",
          border: `3px solid ${C.ink}`,
          borderRadius: 12,
          "&.Mui-focused": { outline: `3px solid ${C.orange}`, outlineOffset: 2 },
        },
        input: { padding: "8px 14px", "&::placeholder": { color: C.inkSoft, opacity: 1 } },
      },
    },
    MuiOutlinedInput: { styleOverrides: { root: { minHeight: 40 }, notchedOutline: { border: 0 } } },
    MuiSelect: { styleOverrides: { select: { fontSize: 16, padding: "4px 32px 4px 12px" } } },
    MuiDialog: {
      styleOverrides: {
        container: { backgroundColor: "rgba(18, 6, 15, 0.8)" },
        paper: { margin: 16, width: "min(560px, 100%)", maxHeight: "calc(100dvh - 32px)" },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: display,
          fontWeight: 800,
          fontSize: 26,
          lineHeight: 1.15,
          letterSpacing: "-0.025em",
          color: C.ink,
          padding: "18px 20px 10px",
        },
      },
    },
    MuiDialogContent: { styleOverrides: { root: { padding: "6px 20px 24px" } } },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontFamily: body,
          fontWeight: 500,
          fontSize: 14,
          padding: "6px 10px",
          color: C.ink,
          backgroundColor: C.cream,
          border: `2px solid ${C.ink}`,
          borderRadius: 8,
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { height: 16, borderRadius: 999, backgroundColor: C.sandLine, border: `3px solid ${C.ink}` },
      },
    },
  },
});
