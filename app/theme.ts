"use client";
import { alpha, createTheme } from "@mui/material/styles";

// Night-sky glass: deep navy sky, soft see-through cards, warm amber accent.
const display = "var(--font-display), system-ui, sans-serif";
const body = "var(--font-body), system-ui, sans-serif";

const glass = {
  backgroundColor: "rgba(148, 163, 255, 0.06)",
  border: "1px solid rgba(255, 255, 255, 0.09)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
};

declare module "@mui/material/styles" {
  interface TypographyVariants {
    pixel: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    pixel?: React.CSSProperties;
  }
}
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    pixel: true;
  }
}

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#fbbf24", contrastText: "#1a1204" },
    secondary: { main: "#fb923c", contrastText: "#1a0d05" },
    error: { main: "#f87171", contrastText: "#1a0505" },
    success: { main: "#5eead4" },
    info: { main: "#93c5fd" },
    background: { default: "#050816", paper: "#0d1330" },
    text: { primary: "#eef2ff", secondary: "#9aa3c7" },
    divider: "rgba(255,255,255,0.09)",
  },
  shape: { borderRadius: 20 },
  typography: {
    fontFamily: body,
    fontSize: 15,
    body1: { fontSize: 16, lineHeight: 1.5 },
    body2: { fontSize: 14, lineHeight: 1.45 },
    h1: { fontFamily: display, fontWeight: 600, fontSize: 28, lineHeight: 1.15, letterSpacing: -0.5 },
    h2: { fontFamily: display, fontWeight: 600, fontSize: 20, lineHeight: 1.2 },
    button: { fontFamily: display, fontWeight: 600, fontSize: 16, textTransform: "none", letterSpacing: 0.2 },
    // Small spaced capitals for labels (kept under the old variant name).
    pixel: {
      fontFamily: body,
      fontWeight: 600,
      fontSize: 11,
      lineHeight: 1.5,
      letterSpacing: 1.6,
      textTransform: "uppercase",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { backgroundColor: "#03040c" },
        body: {
          minHeight: "100dvh",
          WebkitTapHighlightColor: "transparent",
          backgroundColor: "#050816",
          backgroundImage: [
            "radial-gradient(1px 1px at 12% 18%, rgba(255,255,255,0.8) 50%, transparent 51%)",
            "radial-gradient(1px 1px at 72% 9%, rgba(255,255,255,0.7) 50%, transparent 51%)",
            "radial-gradient(1.5px 1.5px at 38% 62%, rgba(255,255,255,0.6) 50%, transparent 51%)",
            "radial-gradient(1px 1px at 88% 44%, rgba(255,255,255,0.7) 50%, transparent 51%)",
            "radial-gradient(1px 1px at 22% 84%, rgba(255,255,255,0.5) 50%, transparent 51%)",
            "radial-gradient(1.5px 1.5px at 58% 28%, rgba(255,255,255,0.5) 50%, transparent 51%)",
            "radial-gradient(1px 1px at 94% 88%, rgba(255,255,255,0.6) 50%, transparent 51%)",
            "radial-gradient(ellipse 70% 50% at 80% -10%, rgba(99,102,241,0.28), transparent 70%)",
            "radial-gradient(ellipse 60% 45% at 0% 110%, rgba(251,146,60,0.14), transparent 70%)",
            "linear-gradient(180deg, #070b22 0%, #050816 60%, #03040c 100%)",
          ].join(", "),
          backgroundAttachment: "fixed",
        },
        "@keyframes pixelPulse": { "50%": { filter: "brightness(1.2)" } },
        "@keyframes pixelPop": { from: { transform: "translateX(-50%) scale(1.15)", opacity: 0 } },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: "none", ...glass } },
    },
    MuiButton: {
      defaultProps: { variant: "contained", disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, padding: "13px 28px" },
        sizeSmall: { padding: "7px 16px", fontSize: 13 },
      },
      variants: [{ props: { color: "primary" }, style: { boxShadow: `0 0 28px ${alpha("#fbbf24", 0.25)}` } }],
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          width: 40,
          height: 40,
          fontSize: 16,
          color: "#eef2ff",
          ...glass,
          "&:hover": { backgroundColor: "rgba(148, 163, 255, 0.14)" },
        },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontSize: 15, ...glass } },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          fontSize: 18,
          borderRadius: 14,
          ...glass,
          "&.Mui-focused": { borderColor: "#fbbf24" },
        },
        input: { padding: "12px 16px" },
      },
    },
    MuiSelect: {
      styleOverrides: { select: { fontSize: 15, padding: "6px 32px 6px 12px" } },
    },
    MuiDialog: {
      styleOverrides: {
        container: { backgroundColor: "rgba(3, 4, 12, 0.7)", backdropFilter: "blur(4px)" },
        paper: { margin: 16, width: "min(520px, 100%)", maxHeight: "calc(100dvh - 32px)", backgroundColor: "#0d1330" },
      },
    },
    MuiDialogTitle: {
      styleOverrides: { root: { fontFamily: display, fontWeight: 600, fontSize: 20, padding: "22px 24px 8px" } },
    },
    MuiDialogContent: { styleOverrides: { root: { padding: "8px 24px 24px" } } },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { fontSize: 13, backgroundColor: "#0d1330", border: "1px solid rgba(255,255,255,0.1)" },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { height: 8, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)" },
        bar: { borderRadius: 999 },
      },
    },
    MuiTableCell: { styleOverrides: { root: { fontSize: 15, padding: "4px 8px", borderBottom: "none" } } },
  },
});
