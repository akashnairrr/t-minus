"use client";
import { createTheme } from "@mui/material/styles";
import { C, RADIUS } from "./colors";
import { QUIET } from "@/lib/focusRing";
import { DESKTOP, THUMB_CLASS } from "@/lib/scrollbar";

const font = "var(--font-text), sans-serif";

/** A charred card with a thin edge. */
const card = {
  backgroundColor: C.card,
  color: C.ink,
  border: `2px solid ${C.line}`,
  borderRadius: RADIUS + 2,
  boxShadow: "none",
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

/** A flat, bright button. */
const brightButton = (bg: string, hover: string, text: string) => ({
  color: text,
  backgroundColor: bg,
  "&:hover": { backgroundColor: hover },
});

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: C.ember, contrastText: C.onBright },
    secondary: { main: C.gold, contrastText: C.onBright },
    error: { main: C.bad, contrastText: C.onBright },
    success: { main: C.good, contrastText: C.onBright },
    info: { main: C.kicker, contrastText: C.onBright },
    background: { default: C.root, paper: C.card },
    text: { primary: C.ink, secondary: C.inkSoft },
  },
  shape: { borderRadius: RADIUS },
  typography: {
    fontFamily: font,
    fontSize: 16,
    body1: { fontSize: 17, lineHeight: 1.45 },
    body2: { fontSize: 15, lineHeight: 1.45 },
    h1: { fontWeight: 700, fontSize: 30, lineHeight: 1.12, letterSpacing: "-0.01em" },
    h2: { fontWeight: 700, fontSize: 22, lineHeight: 1.2 },
    button: { fontWeight: 700, fontSize: 18, letterSpacing: 0.4, textTransform: "none" },
    // Small spaced labels: kickers, part names, timer digits.
    label: { fontWeight: 700, fontSize: 13, lineHeight: 1.4, letterSpacing: 1 },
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
          // the focus outline: gold on the page, ember on cards (see MuiPaper)
          "--focus": C.gold,
          minHeight: "100dvh",
          WebkitTapHighlightColor: "transparent",
          color: C.text,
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
        ".MuiPaper-root a": { color: C.kicker },
        kbd: {
          fontFamily: font,
          fontWeight: 700,
          fontSize: "0.88em",
          padding: "1px 7px",
          borderRadius: 6,
          color: C.ink,
          backgroundColor: C.field,
          border: `2px solid ${C.fieldLine}`,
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
        "@keyframes gild": { from: { borderColor: C.line, boxShadow: "none" } },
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
      styleOverrides: { root: { backgroundImage: "none", "--focus": C.kicker, ...card } },
    },
    MuiButton: {
      defaultProps: { variant: "contained", disableElevation: true, disableRipple: true },
      styleOverrides: {
        root: {
          minHeight: 52,
          padding: "8px 20px",
          lineHeight: 1.2,
          borderRadius: RADIUS,
          border: `2px solid ${C.onBright}`,
          boxShadow: "none",
          transition: "transform 0.06s, background-color 0.12s",
          "&:hover, &.Mui-focusVisible": { boxShadow: "none" },
          "&:active, &.Mui-focusVisible:active": { transform: "translateY(2px)" },
          "&.Mui-disabled": {
            color: C.inkSoft,
            backgroundColor: C.inset,
            borderColor: C.insetLine,
            boxShadow: "none",
          },
        },
        sizeSmall: { minHeight: 40, padding: "4px 14px", fontSize: 15 },
      },
      variants: [
        { props: { color: "primary" }, style: brightButton(C.ember, C.emberHover, C.onBright) },
        { props: { color: "secondary" }, style: brightButton(C.gold, "#ffd06e", C.onBright) },
        { props: { color: "error" }, style: brightButton(C.bad, "#ff8a7c", C.onBright) },
      ],
    },
    MuiIconButton: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          width: 42,
          height: 42,
          padding: 0,
          borderRadius: RADIUS,
          color: C.text,
          backgroundColor: C.tile,
          border: `2px solid ${C.tileLine}`,
          boxShadow: "none",
          transition: "transform 0.06s",
          "&:hover": { borderColor: C.gold },
          "&:active": { transform: "translateY(2px)" },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontSize: 15,
          fontWeight: 500,
          color: C.ink,
          backgroundColor: C.field,
          border: `2px solid ${C.fieldLine}`,
          "&:hover, &.Mui-focusVisible": { backgroundColor: C.inset },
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
          backgroundColor: C.field,
          border: `2px solid ${C.fieldLine}`,
          borderRadius: RADIUS,
          "&.Mui-focused": { outline: `3px solid ${C.ember}`, outlineOffset: 2 },
        },
        input: { padding: "8px 14px", "&::placeholder": { color: C.inkSoft, opacity: 1 } },
      },
    },
    MuiOutlinedInput: { styleOverrides: { root: { minHeight: 40 }, notchedOutline: { border: 0 } } },
    MuiSelect: { styleOverrides: { select: { fontSize: 16, padding: "4px 32px 4px 12px" } } },
    MuiDialog: {
      styleOverrides: {
        container: { backgroundColor: "rgba(4, 3, 3, 0.82)" },
        paper: { margin: 16, width: "min(560px, 100%)", maxHeight: "calc(100dvh - 32px)" },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          fontSize: 26,
          lineHeight: 1.15,
          color: C.ink,
          padding: "18px 20px 10px",
        },
      },
    },
    MuiDialogContent: { styleOverrides: { root: { padding: "6px 20px 24px" } } },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontFamily: font,
          fontWeight: 500,
          fontSize: 14,
          padding: "6px 10px",
          color: C.ink,
          backgroundColor: C.card,
          border: `2px solid ${C.fieldLine}`,
          borderRadius: RADIUS,
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { height: 14, borderRadius: 3, backgroundColor: C.inset, border: `2px solid ${C.fieldLine}` },
      },
    },
  },
});
