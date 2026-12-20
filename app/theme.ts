"use client";
import { createTheme, darken, lighten, type Theme } from "@mui/material/styles";

const PX = 3; // pixel size for borders and bevels
const display = "var(--font-display), sans-serif";
const body = "var(--font-body), monospace";

/** Stepped border with a light top-left bevel and dark bottom-right bevel. */
const pixelBox = (bg: string, hi = lighten(bg, 0.12), lo = darken(bg, 0.5), edge = "#000") => ({
  backgroundColor: bg,
  boxShadow: [
    `inset ${PX}px ${PX}px 0 0 ${hi}`,
    `inset -${PX}px -${PX}px 0 0 ${lo}`,
    `0 -${PX}px 0 0 ${edge}`,
    `0 ${PX}px 0 0 ${edge}`,
    `-${PX}px 0 0 0 ${edge}`,
    `${PX}px 0 0 0 ${edge}`,
  ].join(", "),
});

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

const buttonBevel = (theme: Theme, color: "primary" | "secondary" | "error") => {
  const main = theme.palette[color].main;
  return {
    color: theme.palette[color].contrastText,
    backgroundColor: main,
    boxShadow: `inset ${PX}px ${PX}px 0 0 ${lighten(main, 0.45)}, inset -${PX}px -${PX}px 0 0 ${darken(main, 0.35)}, 0 0 0 ${PX}px #000, 0 6px 0 0 #000`,
    "&:hover": { backgroundColor: lighten(main, 0.08) },
    "&:active": {
      transform: "translateY(4px)",
      boxShadow: `inset ${PX}px ${PX}px 0 0 ${lighten(main, 0.45)}, inset -${PX}px -${PX}px 0 0 ${darken(main, 0.35)}, 0 0 0 ${PX}px #000, 0 2px 0 0 #000`,
    },
  };
};

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#fbbf24", contrastText: "#1a0d05" },
    secondary: { main: "#ff7a1f", contrastText: "#ffffff" },
    error: { main: "#ef4444", contrastText: "#ffffff" },
    success: { main: "#4ade80" },
    info: { main: "#38bdf8" },
    background: { default: "#0b0712", paper: "#1a1329" },
    text: { primary: "#f3ead7", secondary: "#a79bb8" },
  },
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: body,
    fontSize: 16,
    body1: { fontSize: 18, lineHeight: 1.35 },
    body2: { fontSize: 15, lineHeight: 1.35 },
    h1: { fontFamily: display, fontWeight: 700, fontSize: 24, lineHeight: 1.2, letterSpacing: 0.5 },
    h2: { fontFamily: display, fontWeight: 700, fontSize: 19, lineHeight: 1.25 },
    button: { fontFamily: display, fontWeight: 700, fontSize: 16, letterSpacing: 1.5, textTransform: "uppercase" },
    // Small spaced labels: kickers, part names, timer digits.
    label: { fontFamily: display, fontWeight: 600, fontSize: 13, lineHeight: 1.4, letterSpacing: 1.5 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          minHeight: "100dvh",
          WebkitFontSmoothing: "none",
          WebkitTapHighlightColor: "transparent",
          background:
            "radial-gradient(ellipse at 50% 120%, #4a1230 0%, transparent 60%), radial-gradient(ellipse at 50% -20%, #1b1035 0%, transparent 55%), #0b0712",
          // CRT scanlines
          "&::after": {
            content: '""',
            position: "fixed",
            inset: 0,
            pointerEvents: "none",
            background: "repeating-linear-gradient(to bottom, rgba(0,0,0,0.18) 0 1px, transparent 1px 3px)",
            zIndex: 2000,
          },
        },
        // Buttons turn off MUI's ripple, which also drops its focus style, so draw one for keyboard focus.
        // Text fields already light up when focused; tabindex=-1 is a dialog's own focus target.
        "*:focus-visible:not(input, textarea, .MuiInputBase-input, [tabindex='-1'])": {
          outline: "3px solid #38bdf8",
          outlineOffset: 3,
        },
        a: { color: "#38bdf8" },
        kbd: {
          fontFamily: body,
          fontSize: "0.9em",
          padding: "1px 6px",
          backgroundColor: "#241a38",
          boxShadow: "inset 0 -2px 0 #0c0814, 0 0 0 1px #3b3355",
          whiteSpace: "nowrap",
        },
        "@keyframes pixelPulse": { "50%": { filter: "brightness(1.25)" } },
        "@keyframes pixelPop": { from: { transform: "translateX(-50%) scale(1.4)" } },
        // part quality fanfare (see ResolvedCard and PartsTrack)
        "@keyframes tierPop": {
          "0%": { transform: "scale(0.4)", opacity: 0 },
          "60%": { transform: "scale(1.25)", opacity: 1 },
          "100%": { transform: "scale(1)" },
        },
        "@keyframes tierGlowGood": {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(56,189,248,0)" },
          "40%": { boxShadow: "0 0 14px 2px rgba(56,189,248,0.55)" },
        },
        "@keyframes tierGlowBest": {
          "0%,100%": { boxShadow: "0 0 0 3px #ffd84a, 0 0 10px 2px rgba(255,216,74,0.35)" },
          "50%": { boxShadow: "0 0 0 3px #fff3b0, 0 0 26px 8px rgba(255,216,74,0.75)" },
        },
        "@keyframes tierShine": { from: { backgroundPosition: "-200% 0" }, to: { backgroundPosition: "200% 0" } },
        "@keyframes tierTwinkle": {
          "0%,100%": { opacity: 0, transform: "scale(0.3)" },
          "50%": { opacity: 1, transform: "scale(1)" },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: "none", ...pixelBox("#1a1329", "#2e2346", "#0c0814") } },
    },
    MuiButton: {
      defaultProps: { variant: "contained", disableElevation: true, disableRipple: true },
      styleOverrides: {
        root: { padding: "14px 18px", transition: "transform 0.05s" },
        sizeSmall: { padding: "8px 12px", fontSize: 13 },
      },
      variants: [
        { props: { color: "primary" }, style: ({ theme }) => buttonBevel(theme, "primary") },
        { props: { color: "secondary" }, style: ({ theme }) => buttonBevel(theme, "secondary") },
        { props: { color: "error" }, style: ({ theme }) => buttonBevel(theme, "error") },
      ],
    },
    MuiIconButton: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          borderRadius: 0,
          width: 40,
          height: 40,
          fontFamily: display,
          fontWeight: 700,
          fontSize: 17,
          color: "#f3ead7",
          ...pixelBox("#1a1329", "#2e2346", "#0c0814"),
          "&:active": { transform: "translateY(2px)" },
          "&:hover": { backgroundColor: "#241a38" },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          fontSize: 16,
          backgroundColor: "#1e3a5f",
          boxShadow: `0 0 0 ${PX}px #000`,
          "&:hover": { backgroundColor: "#28508a" },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          fontSize: 21,
          backgroundColor: "#07040c",
          boxShadow: `0 0 0 ${PX}px #000, inset ${PX}px ${PX}px 0 0 #000`,
          "&.Mui-focused": { boxShadow: `0 0 0 ${PX}px #fbbf24, inset ${PX}px ${PX}px 0 0 #000` },
        },
        input: { padding: "8px 12px" },
      },
    },
    MuiSelect: {
      styleOverrides: { select: { fontSize: 16, padding: "2px 28px 2px 8px" } },
    },
    MuiDialog: {
      styleOverrides: {
        container: { backgroundColor: "rgba(5, 2, 10, 0.78)" },
        paper: { margin: 16, width: "min(560px, 100%)", maxHeight: "calc(100dvh - 32px)" },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: display,
          fontWeight: 700,
          fontSize: 20,
          letterSpacing: 1,
          color: "#fbbf24",
          padding: "20px 22px 8px",
        },
      },
    },
    MuiDialogContent: { styleOverrides: { root: { padding: "8px 22px 24px" } } },
    MuiTooltip: {
      styleOverrides: { tooltip: { fontFamily: body, fontSize: 15, backgroundColor: "#000", borderRadius: 0 } },
    },
    MuiLinearProgress: {
      styleOverrides: { root: { height: 20, backgroundColor: "#241a33", boxShadow: `0 0 0 ${PX}px #000` } },
    },
    MuiTableCell: { styleOverrides: { root: { fontSize: 16, padding: "2px 6px", borderBottom: "none" } } },
  },
});
