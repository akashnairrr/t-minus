"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Box, Button, InputBase, Typography } from "@mui/material";
import { C, RADIUS } from "@/app/colors";
import {
  FEEDBACK_GAMES,
  FEEDBACK_KINDS,
  MAX_CONTACT,
  MAX_MESSAGE,
  sendFeedback,
  type FeedbackGame,
  type FeedbackKind,
  type FeedbackResult,
} from "@/lib/feedback";
import { CONTACT_EMAIL, CONTACT_LINK } from "@/lib/site";
import { LineIcon, PartIcon } from "./icons";

const KIND_ICON = { answer: "check", bug: "bug", idea: "idea", other: "chat" } as const;

const field = { fontFamily: "inherit", fontWeight: 700, fontSize: 17, color: C.ink, display: "block", mb: 1 } as const;

/** A radio button drawn as a tile. */
const choice = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 0.75,
  px: 1,
  borderRadius: `${RADIUS}px`,
  border: `2px solid ${C.fieldLine}`,
  bgcolor: C.field,
  fontWeight: 700,
  fontSize: 16,
  lineHeight: 1.15,
  textAlign: "center",
  color: C.ink,
  cursor: "pointer",
  transition: "background-color 0.12s",
  "&:hover": { bgcolor: C.inset },
  "&:has(:checked)": { bgcolor: C.gold, borderColor: C.gold, color: C.onBright },
  "&:has(:focus-visible)": { outline: "3px solid var(--focus)", outlineOffset: 3 },
} as const;
const radio = { position: "absolute", inset: 0, opacity: 0, margin: 0, cursor: "pointer" } as const;

/** The feedback page's form: which game, what it's about, the message, and a way to answer if the player wants one. */
export default function FeedbackForm() {
  const [kind, setKind] = useState<FeedbackKind>("answer");
  const [game, setGame] = useState<FeedbackGame | null>(null);
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"writing" | "no-game" | "empty" | "sending" | FeedbackResult>("writing");
  const games = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  // the form is gone once it's sent, so move the keyboard and screen readers to what replaced it
  useEffect(() => {
    if (state === "sent") done.current?.focus();
  }, [state]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    if (!game) {
      setState("no-game");
      games.current?.focus();
      return;
    }
    if (!message.trim()) {
      setState("empty");
      box.current?.focus();
      return;
    }
    setState("sending");
    setState(await sendFeedback({ kind, game, message: message.trim(), contact: contact.trim(), website }));
  }

  if (state === "sent")
    return (
      <Box sx={{ py: 3, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <Box sx={{ animation: "stamp 0.32s ease-out both" }}>
          <PartIcon part="nav" size={112} />
        </Box>
        <Typography variant="h2" ref={done} tabIndex={-1} sx={{ outline: "none" }}>
          Message received
        </Typography>
        <p>Thank you! We read every one.{contact.trim() && " If it needs an answer, you'll hear from us."}</p>
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1.5, mt: 1 }}>
          <Button component={Link} href="/" sx={{ "&&": { color: C.onBright, textDecoration: "none" } }}>
            Back to the game
          </Button>
          <Button
            color="secondary"
            onClick={() => {
              setMessage("");
              setState("writing");
            }}
          >
            Send another
          </Button>
        </Box>
      </Box>
    );

  const hint = FEEDBACK_KINDS.find((k) => k.id === kind)!.hint;
  const left = MAX_MESSAGE - message.length;
  return (
    <Box component="form" onSubmit={send} noValidate>
      <p>Found a wrong answer, a bug, or something you love? Tell us.</p>

      <Box component="fieldset" aria-describedby="game-note" sx={{ border: 0, p: 0, m: 0, mt: 2.5, minWidth: 0 }}>
        <Box component="legend" sx={{ ...field, p: 0 }}>
          Which game?
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.25 }}>
          {FEEDBACK_GAMES.map((g, i) => (
            <Box component="label" key={g.id} sx={{ ...choice, minHeight: 52 }}>
              <input
                type="radio"
                name="game"
                required
                value={g.id}
                ref={i ? undefined : games}
                checked={game === g.id}
                onChange={() => {
                  setGame(g.id);
                  if (state === "no-game") setState("writing");
                }}
                style={radio}
              />
              {g.label}
            </Box>
          ))}
        </Box>
        <Box id="game-note">
          {state === "no-game" && (
            <Box
              component="span"
              role="alert"
              sx={{ display: "block", mt: 0.75, color: C.bad, fontWeight: 700, fontSize: 15 }}
            >
              Pick a game first.
            </Box>
          )}
        </Box>
      </Box>

      <Box component="fieldset" sx={{ border: 0, p: 0, m: 0, mt: 3, minWidth: 0 }}>
        <Box component="legend" sx={{ ...field, p: 0 }}>
          What&apos;s it about?
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" }, gap: 1.25 }}>
          {FEEDBACK_KINDS.map((k) => (
            <Box component="label" key={k.id} sx={{ ...choice, flexDirection: "column", minHeight: 84 }}>
              <input
                type="radio"
                name="kind"
                value={k.id}
                checked={kind === k.id}
                onChange={() => setKind(k.id)}
                style={radio}
              />
              <LineIcon name={KIND_ICON[k.id]} size={26} />
              {k.label}
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Box component="label" htmlFor="message" sx={field}>
          Your message
        </Box>
        <InputBase
          id="message"
          multiline
          minRows={5}
          maxRows={14}
          fullWidth
          value={message}
          inputRef={box}
          placeholder={hint}
          onChange={(e) => {
            setMessage(e.target.value);
            if (state !== "sending") setState("writing");
          }}
          slotProps={{
            input: {
              maxLength: MAX_MESSAGE,
              required: true,
              "aria-invalid": state === "empty",
              "aria-describedby": "message-note",
            },
          }}
          sx={{ p: 0, "& textarea": { py: 1.5, px: 1.75, lineHeight: 1.45 } }}
        />
        <Box id="message-note" sx={{ mt: 0.75, minHeight: 22, fontSize: 15, color: C.inkSoft }}>
          {state === "empty" ? (
            <Box component="span" role="alert" sx={{ color: C.bad, fontWeight: 700 }}>
              Write a few words first.
            </Box>
          ) : (
            left <= 200 && `${left} characters left`
          )}
        </Box>
      </Box>

      <Box sx={{ mt: 1.5 }}>
        <Box component="label" htmlFor="contact" sx={field}>
          Email, if you&apos;d like an answer{" "}
          <Box component="span" sx={{ fontWeight: 400, color: C.inkSoft }}>
            (optional)
          </Box>
        </Box>
        <InputBase
          id="contact"
          type="email"
          autoComplete="email"
          fullWidth
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          slotProps={{ input: { maxLength: MAX_CONTACT } }}
        />
      </Box>

      {/* out of sight and out of the tab order: only bots should fill it in */}
      <Box aria-hidden="true" sx={{ position: "absolute", left: -9999, width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Leave this empty
          <input
            tabIndex={-1}
            autoComplete="off"
            data-1p-ignore
            data-lpignore="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </Box>

      <Box role="alert">
        {(state === "failed" || state === "slow") && (
          <Box
            sx={{
              mt: 2.5,
              px: 2,
              py: 0.5,
              borderRadius: `${RADIUS}px`,
              border: `2px solid ${C.bad}`,
              bgcolor: C.field,
            }}
          >
            <p>
              {state === "slow" ? (
                "That's a lot of messages at once. Wait a minute, then send this one again."
              ) : (
                <>
                  Your message didn&apos;t get through. It&apos;s still here, so try again, or email it to{" "}
                  <a
                    href={`${CONTACT_LINK}?subject=${encodeURIComponent("T-Minus feedback")}&body=${encodeURIComponent(message)}`}
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </>
              )}
            </p>
          </Box>
        )}
      </Box>

      <Button type="submit" fullWidth sx={{ mt: 3 }} disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </Button>
      <Box component="p" sx={{ "&&": { fontSize: 15 } }}>
        We get what you write here and nothing else about you. See the <Link href="/privacy/">privacy policy</Link>.
      </Box>
    </Box>
  );
}
