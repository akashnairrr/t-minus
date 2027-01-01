"use client";
import { Box, Typography } from "@mui/material";
import { C } from "@/app/colors";
import { LIVES, type RoomView, type SeatView } from "@/lib/party/protocol";
import Avatar, { crewName } from "./Avatar";
import Boom from "./Boom";
import FuelCell from "./FuelCell";

/** Where seat `i` of `n` sits, clockwise from the top, as percentages of the square. */
function spot(i: number, n: number, radius: number) {
  const a = (i / n) * Math.PI * 2;
  return { left: `${50 + radius * Math.sin(a)}%`, top: `${50 - radius * Math.cos(a)}%` };
}

const centred = { position: "absolute", translate: "-50% -50%" } as const;

/** Two hearts, and the final life that turns red when it is all that's left. */
export function Lives({ lives }: { lives: number }) {
  const last = lives === 1;
  return (
    <Box
      component="span"
      role="img"
      aria-label={last ? "final life" : `${lives} of ${LIVES} lives`}
      sx={{ display: "block", fontSize: 12, lineHeight: 1.2, letterSpacing: 1, whiteSpace: "nowrap" }}
    >
      {[0, 1].map((i) => (
        <Box key={i} component="span" sx={{ color: i < lives - 1 ? C.ember : C.insetLine }}>
          ♥
        </Box>
      ))}
      <Box component="span" sx={{ color: last ? C.red : lives ? C.gold : C.insetLine, ml: 0.25 }}>
        ★
      </Box>
    </Box>
  );
}

interface Props {
  state: RoomView;
  /** Milliseconds left on the turn, for the fuel cell's shake. */
  msLeft: number;
}

/** Everyone round the circle, with the fuel cell by whoever has it. */
export default function Circle({ state, msLeft }: Props) {
  const playing = state.phase === "playing";
  // during a match the circle is the players in it; those waiting are listed below it
  const seats = playing || state.phase === "over" ? state.seats.filter((s) => s.status !== "waiting") : state.seats;
  const empty = state.phase === "lobby" ? state.size - seats.length : 0;
  const n = seats.length + empty;
  const holder = seats.findIndex((s) => s.id === state.turn?.seat);
  const event = state.event;
  const urgency = state.turn ? 1 - msLeft / (state.turn.seconds * 1000) : 0;

  return (
    <Box
      component="ul"
      aria-label="Players, clockwise"
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: 520,
        aspectRatio: "1",
        mx: "auto",
        p: 0,
        m: 0,
        listStyle: "none",
      }}
    >
      {seats.map((s, i) => (
        <Seat
          key={s.id}
          seat={s}
          at={spot(i, n, 39)}
          you={s.id === state.you}
          holding={i === holder}
          waitingRoom={state.phase === "lobby"}
          event={event?.seat === s.id ? event : null}
        />
      ))}
      {Array.from({ length: empty }, (_, i) => (
        <Box
          component="li"
          key={`empty-${i}`}
          aria-label="Empty seat"
          sx={{
            ...centred,
            ...spot(seats.length + i, n, 39),
            width: { xs: 44, md: 60 },
            height: { xs: 44, md: 60 },
            borderRadius: "50%",
            border: `2px dashed ${C.tileLine}`,
          }}
        />
      ))}
      {playing && holder >= 0 && (
        <Box
          component="li"
          sx={{ ...centred, ...spot(holder, n, 19), transition: "left 0.35s ease-in-out, top 0.35s ease-in-out" }}
        >
          <FuelCell urgency={urgency} />
        </Box>
      )}
      {playing && (
        <Box component="li" sx={{ ...centred, left: "50%", top: "50%", textAlign: "center" }}>
          <Typography variant="label" component="p" sx={{ color: C.muted }}>
            ROUND {state.round}
          </Typography>
        </Box>
      )}
    </Box>
  );
}

function Seat({
  seat,
  at,
  you,
  holding,
  waitingRoom,
  event,
}: {
  seat: SeatView;
  at: { left: string; top: string };
  you: boolean;
  holding: boolean;
  waitingRoom: boolean;
  event: RoomView["event"];
}) {
  const out = seat.status === "out";
  return (
    <Box
      component="li"
      sx={{ ...centred, ...at, width: 84, display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <Box
        // a new key on a wrong try or an accepted answer plays the animation again
        key={event?.n ?? 0}
        sx={{
          position: "relative",
          borderRadius: "50%",
          p: "2px",
          border: `3px solid ${holding ? C.gold : you ? C.fieldLine : "transparent"}`,
          bgcolor: holding ? C.inset : "transparent",
          opacity: out || !seat.connected ? 0.4 : 1,
          filter: out ? "grayscale(1)" : undefined,
          "& svg": { width: { xs: 40, md: 58 }, height: { xs: 40, md: 58 } },
          animation: event?.kind === "miss" ? "party-no 0.35s ease-in-out" : undefined,
          "@keyframes party-no": { "25%": { transform: "translateX(-5px)" }, "75%": { transform: "translateX(5px)" } },
        }}
      >
        <Avatar crew={seat.avatar} title={crewName(seat.avatar)} />
        {event?.kind === "timeout" && <Boom />}
      </Box>
      <Typography
        noWrap
        sx={{
          maxWidth: "100%",
          fontSize: { xs: 12, md: 15 },
          fontWeight: 700,
          lineHeight: 1.3,
          color: you ? C.gold : C.text,
        }}
      >
        {seat.name}
      </Typography>
      {waitingRoom && !out ? (
        <Typography sx={{ fontSize: 11, color: C.muted, lineHeight: 1.2 }}>
          {!seat.connected ? "away" : you ? "you" : "ready"}
        </Typography>
      ) : out ? (
        <Typography sx={{ fontSize: 11, color: C.bad, fontWeight: 700, lineHeight: 1.2 }}>OUT</Typography>
      ) : (
        <Lives lives={seat.lives} />
      )}
    </Box>
  );
}
