"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import { C, RADIUS } from "@/app/colors";
import { LIVES, type RoomView, type SeatView } from "@/lib/party/protocol";
import { backdropReady } from "@/lib/scene/backdrop";
import { cellSpot, HOLDING, stageLayout, type Spot } from "@/lib/party/stage";
import Avatar, { crewName } from "./Avatar";
import Boom from "./Boom";
import FuelCell from "./FuelCell";
import { drawScenery } from "./scenery";
import { preloadFire } from "@/lib/scene/blast";

/** A heart for each life, greyed once it is lost. */
function Lives({ lives }: { lives: number }) {
  return (
    <Box
      component="span"
      role="img"
      aria-label={`${lives} of ${LIVES} lives`}
      sx={{
        display: "table",
        mx: "auto",
        mt: "1px",
        px: 0.5,
        fontSize: { xs: 13, md: 16 },
        lineHeight: 1.2,
        letterSpacing: 1,
        whiteSpace: "nowrap",
        // on a plate of their own, so the deck's stripes never swallow them
        bgcolor: "rgba(14, 11, 11, 0.82)",
        borderRadius: `${RADIUS - 1}px`,
      }}
    >
      {Array.from({ length: LIVES }, (_, i) => (
        <Box key={i} component="span" sx={{ color: i < lives ? C.ember : C.fieldLine }}>
          ♥
        </Box>
      ))}
    </Box>
  );
}

/** The sky, deck and pads. Drawn again only when the room, the holder or the panel's size changes. */
function Sky(p: {
  width: number;
  height: number;
  count: number;
  mine: number;
  finale: boolean;
  holder: number;
  cell: Spot;
  heat: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { width, height, count, mine, finale, holder, heat } = p;
  const { x, y } = p.cell;
  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;
    let gone = false;
    const draw = () => {
      if (gone) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      const layout = stageLayout(width, height, count, mine, finale);
      drawScenery(g, width, height, { layout, heat, holder, cell: { x, y } });
    };
    draw();
    void backdropReady().then(draw);
    return () => {
      gone = true;
    };
  }, [width, height, count, mine, finale, holder, heat, x, y]);
  return <canvas ref={ref} aria-hidden style={{ position: "absolute", inset: 0, width, height }} />;
}

/** Two meteors that keep falling. Left out for players who ask for less motion. */
function Meteors() {
  return (
    <Box aria-hidden sx={{ "@media (prefers-reduced-motion: reduce)": { display: "none" } }}>
      {[
        { left: "88%", top: "4%", secs: 7, wait: 0 },
        { left: "40%", top: "10%", secs: 11, wait: 4 },
      ].map((m) => (
        <Box
          key={m.left}
          sx={{
            position: "absolute",
            left: m.left,
            top: m.top,
            width: 46,
            height: 4,
            borderRadius: 2,
            opacity: 0,
            rotate: "-36deg",
            background: "linear-gradient(to right, #ffe6aa, #ff8c32 30%, transparent)",
            boxShadow: "-2px 0 8px 2px rgba(255, 140, 50, 0.35)",
            animation: `party-meteor ${m.secs}s ${m.wait}s linear infinite`,
            "@keyframes party-meteor": {
              "0%": { translate: "0 0", opacity: 0 },
              "5%": { opacity: 1 },
              "35%": { translate: "-110px 80px", opacity: 0 },
              "100%": { translate: "-110px 80px", opacity: 0 },
            },
          }}
        />
      ))}
    </Box>
  );
}

/** A panel's size in CSS pixels, kept up to date. */
function useSize() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new ResizeObserver(([entry]) =>
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height }),
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return [ref, size] as const;
}

const at = (spot: Spot, z = Math.round(spot.y)) => ({
  position: "absolute" as const,
  left: spot.x,
  top: spot.y,
  zIndex: z,
});

interface Props {
  /** Nothing before there's a room: just the deck and the fuel cell. */
  state: RoomView | null;
  /** Milliseconds left on the turn, for the fuel cell's shake. */
  msLeft: number;
}

/** Who stands round the deck: everyone in the room, or during a match those playing it. */
function onDeck(state: RoomView | null) {
  if (!state) return { ring: [] as SeatView[], empty: 0, winner: undefined };
  const playing = state.phase !== "lobby";
  const all = playing ? state.seats.filter((s) => s.status !== "waiting") : state.seats;
  const winner = state.phase === "over" ? all.find((s) => s.id === state.winner) : undefined;
  return {
    ring: all.filter((s) => s !== winner),
    empty: state.phase === "lobby" ? Math.max(0, state.size - all.length) : 0,
    winner,
  };
}

/** Where the seats and the fuel cell stand. Worked out when the deck changes, not on every clock tick. */
function useDeck(width: number, height: number, count: number, mine: number, finale: boolean, holder: number) {
  return useMemo(() => {
    const layout = stageLayout(width, height, count, mine, finale);
    // in the middle, leaning toward whoever holds it; on an empty deck it stands there large
    const cell = count
      ? cellSpot(layout, holder)
      : { x: layout.ring.x, y: layout.ring.y + layout.face * 0.2, height: layout.face * 1.6 };
    return { layout, cell };
  }, [width, height, count, mine, finale, holder]);
}

/** The launch deck: everyone's face round it, with the fuel cell leaning toward whoever has it. */
export default function Stage({ state, msLeft }: Props) {
  const [ref, { width, height }] = useSize();
  // fetched up front, so the first clock to run out still gets its fireball
  useEffect(preloadFire, []);
  const { ring, empty, winner } = onDeck(state);
  const count = ring.length + empty;
  const mine = Math.max(
    0,
    ring.findIndex((s) => s.id === state?.you),
  );
  const finale = Boolean(winner);
  const holder = state?.phase === "playing" ? ring.findIndex((s) => s.id === state.turn?.seat) : -1;
  const { layout, cell } = useDeck(width, height, count, mine, finale, holder);
  const lives = ring.reduce((n, s) => n + s.lives, 0);
  // the sky catches fire as the lives run out
  const heat = state?.phase === "playing" ? 0.3 + 0.65 * (1 - lives / Math.max(1, ring.length * LIVES)) : 0.35;
  const urgency = state?.turn ? 1 - msLeft / (state.turn.seconds * 1000) : 0;
  const { face, seats } = layout;
  return (
    <Box ref={ref} sx={{ position: "absolute", inset: 0 }}>
      {width > 0 && (
        <>
          <Sky
            width={width}
            height={height}
            count={count}
            mine={mine}
            finale={finale}
            holder={holder}
            cell={cell}
            heat={heat}
          />
          <Meteors />
          <Box component="ul" aria-label="Players, clockwise" sx={{ m: 0, p: 0, listStyle: "none" }}>
            {ring.map((s, i) => (
              <Seat
                key={s.id}
                seat={s}
                spot={seats[i]}
                face={i === holder ? Math.round(face * HOLDING) : face}
                width={count > 6 ? 70 : 92}
                you={s.id === state!.you}
                holding={i === holder}
                phase={state!.phase}
                event={state!.event?.seat === s.id ? state!.event : null}
              />
            ))}
            {Array.from({ length: empty }, (_, i) => (
              <Box
                component="li"
                key={`empty-${i}`}
                aria-label="Empty seat"
                sx={{
                  ...at(seats[ring.length + i]),
                  width: face * 0.62,
                  height: face * 0.62,
                  translate: "-50% -100%",
                  borderRadius: "50%",
                  border: `2px dashed ${C.fieldLine}`,
                }}
              />
            ))}
            {winner && (
              <Box
                component="li"
                sx={{
                  ...at(layout.winner!, 999),
                  // the name hangs below the pad, like everyone's
                  translate: "-50% calc(-100% + 30px)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  filter: "drop-shadow(0 0 26px rgba(255, 193, 69, 0.85))",
                }}
              >
                <Avatar crew={winner.avatar} size={Math.round(face * 1.45)} title={crewName(winner.avatar)} />
                <Name gold>{winner.name}</Name>
              </Box>
            )}
          </Box>
          {!winner && (
            <Box
              sx={{
                ...at(cell, 1),
                translate: "-50% -100%",
                transition: "left 0.35s ease-in-out, top 0.35s ease-in-out",
              }}
            >
              <FuelCell urgency={urgency} height={Math.round(cell.height)} />
            </Box>
          )}
        </>
      )}
    </Box>
  );
}

/** A name on its plate, gold for the one who matters now. */
function Name({ children, gold, dim }: { children: React.ReactNode; gold?: boolean; dim?: boolean }) {
  return (
    <Typography
      noWrap
      component="span"
      sx={{
        display: "block",
        maxWidth: "100%",
        px: 0.75,
        fontSize: { xs: 12, md: 14 },
        fontWeight: 700,
        lineHeight: 1.5,
        borderRadius: `${RADIUS - 1}px`,
        border: `1.5px solid ${gold ? C.gold : C.line}`,
        bgcolor: gold ? C.gold : "rgba(14, 11, 11, 0.82)",
        color: gold ? C.onBright : dim ? C.muted : C.text,
      }}
    >
      {children}
    </Typography>
  );
}

function Seat({
  seat,
  spot,
  face,
  width,
  you,
  holding,
  phase,
  event,
}: {
  seat: SeatView;
  spot: Spot;
  face: number;
  width: number;
  you: boolean;
  holding: boolean;
  phase: RoomView["phase"];
  event: RoomView["event"];
}) {
  const out = seat.status === "out";
  const lobby = phase === "lobby";
  return (
    <Box
      component="li"
      sx={{
        position: "absolute",
        left: spot.x,
        top: spot.y - face + 4,
        zIndex: Math.round(spot.y) + 1,
        translate: "-50% 0",
        width,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Box
        // a new key on a wrong try or an accepted answer plays the animation again
        key={event?.n ?? 0}
        sx={{
          position: "relative",
          opacity: out || !seat.connected ? 0.45 : 1,
          filter: out ? "grayscale(1)" : holding ? "drop-shadow(0 0 12px rgba(255, 193, 69, 0.9))" : undefined,
          animation: event?.kind === "miss" ? "party-no 0.35s ease-in-out" : undefined,
          "@keyframes party-no": { "25%": { transform: "translateX(-6px)" }, "75%": { transform: "translateX(6px)" } },
        }}
      >
        <Avatar crew={seat.avatar} size={face} title={crewName(seat.avatar)} />
        {event?.kind === "timeout" && <Boom />}
      </Box>
      <Box sx={{ mt: 0.25, maxWidth: "100%", textAlign: "center" }}>
        <Name gold={holding || (lobby && you)}>{seat.name}</Name>
        {lobby ? (
          !seat.connected && (
            <Typography component="span" sx={{ fontSize: 11, color: C.muted }}>
              away
            </Typography>
          )
        ) : (
          <Lives lives={seat.lives} />
        )}
      </Box>
    </Box>
  );
}
