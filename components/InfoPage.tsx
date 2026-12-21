"use client";
import Link from "next/link";
import { Box, Container, Paper, Typography } from "@mui/material";
import SiteFooter from "./SiteFooter";

/** Shell for the text pages (FAQ, privacy, terms, credits, 404): logo back to the game, a title, the text. */
export default function InfoPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 2, md: 4 }, display: "flex", flexDirection: "column", gap: 2.5 }}>
      <Box component="header" sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
        <Box
          component={Link}
          href="/"
          aria-label="T-Minus: back to the game"
          sx={{
            fontFamily: "var(--font-logo)",
            fontSize: { xs: 16, md: 20 },
            color: "#fbbf24",
            letterSpacing: 2,
            textDecoration: "none",
            textShadow: "3px 3px 0 #9c221c, 6px 6px 0 #2a0b14",
          }}
        >
          T-MINUS
        </Box>
        <Link href="/">← Back to the game</Link>
      </Box>
      <Paper
        component="main"
        sx={{
          p: { xs: 2.25, md: 3.5 },
          "& h2": { mt: 3.5, mb: 1 },
          "& p, & li": { color: "text.secondary", fontSize: 17, lineHeight: 1.55 },
          "& p": { my: 1.25 },
          "& ul": { pl: 3, my: 1 },
          "& li": { mb: 0.75 },
          "& strong": { color: "text.primary", fontWeight: 700 },
          "& code": { color: "text.primary" },
        }}
      >
        <Typography variant="h1" sx={{ fontSize: { xs: 30, md: 40 } }}>
          {title}
        </Typography>
        {updated && (
          <Typography variant="body2" component="p">
            Last updated {updated}
          </Typography>
        )}
        {children}
      </Paper>
      <SiteFooter />
    </Container>
  );
}

/** A section heading on an info page. */
export function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <Typography variant="h2" id={id}>
      {children}
    </Typography>
  );
}
