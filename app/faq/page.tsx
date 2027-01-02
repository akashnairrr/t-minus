import type { Metadata } from "next";
import Link from "next/link";
import InfoPage, { H2 } from "@/components/InfoPage";
import { FEEDBACK_URL } from "@/lib/site";
import { SHORTCUTS, STANDARD_KEYS } from "@/lib/shortcuts";
import { TIER_LABEL } from "@/lib/scoring";

export const metadata: Metadata = { title: "FAQ" };

export default function Faq() {
  return (
    <InfoPage title="Frequently asked questions">
      <p>
        The basics are in <strong>How to play</strong> (the <strong>?</strong> button in the game). This page covers the
        rest.
      </p>

      <H2>When does the next puzzle come out?</H2>
      <p>
        Every day at <strong>midnight India time</strong> (00:00 IST, UTC+5:30), the same puzzle for everyone. The
        countdown under your result shows how long that is from now, wherever you are. You get one launch per puzzle.
      </p>

      <H2 id="meltdown">How does Meltdown work?</H2>
      <p>
        <Link href="/meltdown/">Meltdown</Link> is for 2 to 6 friends, each on their own phone or computer. One person
        makes a private room and sends the link or the five-letter code. A leaking power cell goes clockwise, and
        whoever holds it answers the prompt. Everyone in a round gets the same one.
      </p>
      <ul>
        <li>The clock starts at 10 seconds and loses a second each round, down to 4.</li>
        <li>A Flight-ready answer adds 1 second to your next turn only, and a Starship-grade one adds 2.</li>
        <li>Everyone has three lives, and loses one only when the clock runs out. Wrong tries are free.</li>
        <li>No answer can be used twice in a match. The last player standing wins.</li>
        <li>
          If you drop out, your clock still runs. Open the same link in the same browser to get your seat back. Leaving
          the match puts you out of it.
        </li>
        <li>Anyone who joins during a match watches it and plays in the next one.</li>
      </ul>
      <p>Its prompts are separate from the daily puzzle&apos;s, so a match spoils nothing.</p>

      <H2>Why was my answer rejected?</H2>
      <ul>
        <li>
          <strong>Already used.</strong> Each answer can only be used once per run, or once per match in Meltdown, even
          if it fits a later prompt.
        </li>
        <li>
          <strong>A typo.</strong> Close misspellings aren&apos;t accepted, but you&apos;ll see a &ldquo;Did you mean
          …?&rdquo; suggestion. Pick it to use the right spelling.
        </li>
        <li>
          <strong>Too broad or not quite right.</strong> &ldquo;Bird&rdquo; won&apos;t do for &ldquo;Name a bird of
          prey&rdquo;; it has to be a specific thing that fits the prompt.
        </li>
        <li>
          <strong>Time ran out.</strong> When the clock hits zero in the daily puzzle, whatever is in the box gets one
          last check, but there&apos;s no &ldquo;Did you mean …?&rdquo; at that point, so a typo won&apos;t count.
        </li>
        <li>
          <strong>It&apos;s ruled out.</strong> Some prompts rule something out, like &ldquo;Name something with wheels
          that isn&apos;t a vehicle&rdquo;. Every kind of what&apos;s ruled out is turned down too, so a bus or a
          bicycle won&apos;t do there.
        </li>
      </ul>
      <p>
        Capitals, accents, punctuation, &ldquo;the&rdquo; at the start and simple plurals don&apos;t matter. If you
        think a right answer was rejected, <Link href="/feedback/">tell us</Link>.
      </p>

      <H2>How are answers checked?</H2>
      <p>
        First against a hand-made list: in your browser for the daily puzzle, and on our server for Meltdown. An answer
        the list doesn&apos;t know goes to an AI judge (Claude Haiku), which can accept real answers the list missed. It
        reads each prompt the way a fair player would, and holds anything the prompt rules out. While it thinks
        you&apos;ll see &ldquo;Checking…&rdquo; and <strong>the clock stops</strong>, so a slow check costs you no time.
        See the <Link href="/privacy/">privacy policy</Link> for what is sent.
      </p>

      <H2>What if the AI judge is down?</H2>
      <p>
        The game carries on. If the judge doesn&apos;t answer within 6 seconds, is busy, or is switched off, your answer
        is checked against the list alone, exactly as if the judge didn&apos;t exist. You may see an answer rejected
        that the judge would have accepted; try another.
      </p>
      <p>
        In Meltdown the turn starts over instead, and nobody loses a life. If it happens twice in one turn, the power
        cell moves on.
      </p>

      <H2>What decides how good a part is?</H2>
      <p>
        On every part, how obscure your answer is: the obvious answer builds a <strong>{TIER_LABEL[1]}</strong> part, a
        less common one a <strong>{TIER_LABEL[2]}</strong> part, and a rare one a <strong>{TIER_LABEL[3]}</strong> part.
        Rarity comes from our estimate of how many players would think of it. The AI judge rates the answers it accepts
        the same way.
      </p>

      <H2>What happens if I reload or leave mid-prompt?</H2>
      <p>
        In the daily puzzle, your run is saved as you play, but the clock keeps running while you&apos;re away. If time
        runs out before you come back, that part is missing.
      </p>

      <H2>How do streaks and stats work?</H2>
      <p>
        Your streak counts days in a row you launched; missing a day resets it to zero. Stats are kept only in this
        browser, so they don&apos;t follow you to another device, and clearing your browser data or using a private
        window loses them.
      </p>

      <H2>Does sharing spoil the answers?</H2>
      <p>No. The shared text shows one coloured square per part and your ending, never your answers.</p>

      <H2 id="keyboard">Can I play with just a keyboard?</H2>
      <p>
        Yes, everything works without a mouse. After each step the next button is already selected, so you can keep
        pressing <kbd>Enter</kbd>.
      </p>
      <ul>
        {STANDARD_KEYS.map(([keys, what]) => (
          <li key={keys}>
            <kbd>{keys}</kbd> {what}
          </li>
        ))}
        {SHORTCUTS.map((s) => (
          <li key={s.action}>
            {s.keys.map((k, i) => (
              <span key={k}>
                {i > 0 && " or "}
                <kbd>{k.toUpperCase()}</kbd>
              </span>
            ))}{" "}
            {s.label}
          </li>
        ))}
      </ul>
      <p>
        The single-letter shortcuts are off while a prompt is counting down or being answered, so typing ahead never
        mutes the game. They work in the daily puzzle only, not in Meltdown.
      </p>

      <H2>Can I turn the sound down or off?</H2>
      <p>
        Yes: the speaker button opens the volume slider and the switches for sound effects (or press <kbd>S</kbd> in the
        daily puzzle) and music (or press <kbd>M</kbd>). The game remembers your choice.
      </p>

      <H2 id="motion">Can I turn off the flashes and shaking?</H2>
      <p>
        Yes. Turn on your device&apos;s own setting for less motion and the game follows it: no screen shake, bright
        flashes, meteors or streaking stars. It&apos;s called <strong>Reduce motion</strong> on iPhone, iPad and Mac,{" "}
        <strong>Remove animations</strong> on Android, and <strong>Animation effects</strong> (switch it off) on
        Windows.
      </p>

      <H2 id="feedback">How do I report a bug or suggest an answer?</H2>
      <p>
        Use the <Link href="/feedback/">feedback page</Link>, or open an issue on <a href={FEEDBACK_URL}>GitHub</a>.
        Wrongly rejected answers and category ideas are very welcome.
      </p>
    </InfoPage>
  );
}
