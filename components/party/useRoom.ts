"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ClientMessage, FeedbackKind, JoinError, RoomView, ServerMessage } from "@/lib/party/protocol";

/** The party rooms live in the same Worker as the judge. */
export const SERVER_URL = (process.env.NEXT_PUBLIC_JUDGE_URL ?? "").replace(/\/$/, "");

/** Keeps the connection open through phone networks that drop quiet ones. */
const PING_MS = 25_000;
/** The one seat this browser can take back: the last room it sat in. */
const SEAT_KEY = "tminus:party:seat";
const tokenFor = (code: string) => {
  const seat = load<{ code: string; token: string }>(SEAT_KEY);
  return seat?.code === code ? seat.token : null;
};
export const ME_KEY = "tminus:party:me";

export function load<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

export function save(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or switched off: the seat just can't be taken back after a reload
  }
}

export type Link = "connecting" | "open" | "lost" | "no-room" | "replaced";

export interface Feedback {
  turn: number;
  kind: FeedbackKind;
  text?: string;
}

/** One room's live connection: what it looks like now, and how to speak to it. */
export function useRoom(code: string) {
  const [state, setState] = useState<RoomView | null>(null);
  /** When the clock runs out by this device's time. */
  const [deadline, setDeadline] = useState(0);
  const [link, setLink] = useState<Link>("connecting");
  const [error, setError] = useState<JoinError | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const socket = useRef<WebSocket | null>(null);

  useEffect(() => {
    let over = false;
    let tries = 0;
    let retry: ReturnType<typeof setTimeout>;
    let ping: ReturnType<typeof setInterval>;
    let rejoining = false;
    /** The room as a stranger sees it, kept back while this browser asks for its old seat. */
    let held: RoomView | null = null;

    const show = (next: RoomView) => {
      setState(next);
      setDeadline(Date.now() + (next.turn?.msLeft ?? 0));
      setLink("open");
    };

    const connect = () => {
      const ws = new WebSocket(`${SERVER_URL.replace(/^http/, "ws")}/party/ws?room=${code}`);
      socket.current = ws;
      ws.onopen = () => {
        const token = tokenFor(code);
        rejoining = Boolean(token);
        if (token) ws.send(JSON.stringify({ type: "join", name: "", avatar: 0, token } satisfies ClientMessage));
        ping = setInterval(() => ws.readyState === WebSocket.OPEN && ws.send("ping"), PING_MS);
      };
      ws.onmessage = (e) => {
        if (e.data === "pong") return;
        const msg = JSON.parse(String(e.data)) as ServerMessage;
        tries = 0;
        if (msg.type === "state") {
          if (rejoining) held = msg.state;
          else show(msg.state);
        } else if (msg.type === "joined") {
          rejoining = false;
          save(SEAT_KEY, { code, token: msg.token });
          setError(null);
        } else if (msg.type === "feedback") {
          setFeedback({ turn: msg.turn, kind: msg.kind, text: msg.text });
        } else if (msg.code === "no-room" || msg.code === "replaced") {
          over = true;
          if (msg.code === "no-room" && tokenFor(code)) save(SEAT_KEY, null);
          setLink(msg.code);
        } else if (rejoining) {
          // the old seat has gone: ask for a name again
          rejoining = false;
          save(SEAT_KEY, null);
          if (held) show(held);
        } else {
          setError(msg.code);
        }
      };
      ws.onclose = () => {
        clearInterval(ping);
        if (over) return;
        setLink("lost");
        retry = setTimeout(connect, Math.min(8000, 500 * 2 ** tries++));
      };
    };
    connect();
    return () => {
      over = true;
      clearTimeout(retry);
      clearInterval(ping);
      socket.current?.close();
    };
  }, [code]);

  const send = useCallback((msg: ClientMessage) => {
    if (socket.current?.readyState !== WebSocket.OPEN) return false;
    if (msg.type === "join") setError(null);
    if (msg.type === "answer") setFeedback(null);
    if (msg.type === "leave") save(SEAT_KEY, null);
    socket.current.send(JSON.stringify(msg));
    return true;
  }, []);

  return { state, deadline, link, error, feedback, send };
}
