import type { Metadata } from "next";
import Link from "next/link";
import InfoPage, { H2 } from "@/components/InfoPage";
import { CONTACT_EMAIL, CONTACT_LINK, OWNER_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy" };

/** Set when the build counts visits (see app/layout.tsx). */
const COUNTS_VISITS = Boolean(process.env.NEXT_PUBLIC_CF_BEACON_TOKEN);

export default function Privacy() {
  return (
    <InfoPage title="Privacy policy" updated="2 January 2027">
      <p>
        T-Minus is a free daily word game, with a mode for friends called Meltdown, run by {OWNER_NAME}. There are no
        accounts, no ads, no cookies and nothing that tracks you. The game keeps a few anonymous counts, described
        below. This page lists everything it stores or sends.
      </p>

      <H2>What your browser stores</H2>
      <p>
        The game keeps its data in your browser&apos;s local storage, on your device. None of it is sent to us, except
        what Meltdown needs to seat you in a room.
      </p>
      <ul>
        <li>
          <strong>Your runs</strong> (<code>tminus:v3:run:&lt;puzzle number&gt;</code>): the puzzle, how far you got,
          the answer accepted for each part, how good each part was, and the answers you used. Runs more than a week old
          are deleted automatically.
        </li>
        <li>
          <strong>Your stats</strong> (<code>tminus:v3:stats</code>): games played, escapes, your current and best
          streak, the last puzzle you played, how far each run got and how often you reached each ending.
        </li>
        <li>
          <strong>Your settings</strong> (<code>tminus:v3:settings</code>): the volume, sound effects and music on or
          off, and whether you have seen How to play.
        </li>
        <li>
          <strong>Meltdown</strong> (<code>tminus:party:me</code> and <code>tminus:party:seat</code>): the nickname and
          Stowaway you last picked, and a random key for the last room you sat in, so you can get your seat back after a
          reload. The game sends these only to Meltdown rooms.
        </li>
      </ul>
      <p>
        To delete all of it, clear this site&apos;s data in your browser settings. Your stats and streak can&apos;t be
        recovered after that, and they don&apos;t move between devices or browsers. A private window forgets them when
        it closes.
      </p>

      <H2>Answers sent to the AI judge</H2>
      <p>
        This is how the daily puzzle works; Meltdown has its own part below. Every answer is first checked in your
        browser against the puzzle&apos;s own answer list. Only when the list doesn&apos;t accept an answer does the
        game send it to the answer judge: a small server on Cloudflare (a Cloudflare Worker) that asks Anthropic&apos;s
        Claude Haiku model whether the answer fits the prompt.
      </p>
      <ul>
        <li>
          <strong>What the game sends:</strong> the answer you typed (60 characters at most), the puzzle&apos;s id and
          the prompt number. Nothing else: no name, account, device id or stats.
        </li>
        <li>
          <strong>What the judge sends to Anthropic:</strong> the category, the prompt and its rules, some example
          answers and your answer. It does not send your IP address or anything else that identifies you.
        </li>
        <li>
          <strong>Cached verdicts:</strong> each verdict is stored in Cloudflare Workers KV for 180 days, keyed by
          puzzle, prompt and answer, so everyone who gives the same answer gets the same verdict. The cache does not
          record who sent an answer.
        </li>
        <li>
          <strong>Your IP address</strong> is used only to rate-limit checks (20 a minute per connection), so one person
          can&apos;t run up the bill. The judge does not log answers or IP addresses.
        </li>
      </ul>
      <p>
        Please don&apos;t type personal information as an answer. When AI checking is switched off, nothing is sent and
        answers are only checked against the list in your browser.
      </p>
      <p>
        Cloudflare and Anthropic handle this data under their own policies:{" "}
        <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare privacy policy</a>,{" "}
        <a href="https://www.anthropic.com/legal/privacy">Anthropic privacy policy</a>.
      </p>

      <H2>Meltdown</H2>
      <p>
        In Meltdown you play with other people through a room on the same Cloudflare server. There are still no
        accounts.
      </p>
      <ul>
        <li>
          <strong>What the others see:</strong> your nickname, your Stowaway, your lives, whether you&apos;re connected
          and the answers that are accepted. Anyone who has the room&apos;s code or link can join it and see these, so
          share it only with people you want there. The others see that a try missed, but not what you typed.
        </li>
        <li>
          <strong>What the room keeps:</strong> each player&apos;s nickname, Stowaway, lives and key, and the answers
          used in the match. The room is deleted about 10 minutes after the last player disconnects.
        </li>
        <li>
          <strong>Judging:</strong> every answer you send goes to the room, which checks it against the prompt&apos;s
          list. One that isn&apos;t on the list goes to Claude Haiku the same way as above, without your nickname, and
          its verdict is cached for 180 days without saying who typed it.
        </li>
        <li>
          <strong>Your IP address</strong> is used only to limit how many rooms one connection can make or join.
        </li>
      </ul>
      <p>Please don&apos;t use your full name or anything personal as a nickname or an answer.</p>

      <H2>Anonymous counts</H2>
      <p>
        To see which puzzles are too hard and what the judge costs, the same server counts how the prompts of the daily
        puzzle end. When a prompt ends, the game sends the puzzle&apos;s id, the prompt number and one of three words:
        accepted by the list, accepted by the judge, or out of time. The server also counts how many answers it checked
        and how many it already had a verdict for. The counts never include your answer, your IP address or anything
        else about you, and Cloudflare deletes them after three months. Your IP address is used only to limit how many
        counts one connection can add (30 a minute).
      </p>

      {COUNTS_VISITS && (
        <>
          <H2>Visits</H2>
          <p>
            To count visits, each page loads a small script from Cloudflare Web Analytics. It reports which page was
            opened (the address of a Meltdown room holds its code), the site you came from and how fast the page loaded,
            and Cloudflare works out your country, browser and kind of device. It sets no cookies, stores nothing on
            your device and doesn&apos;t follow you over time or across sites. We see only totals. Many ad blockers stop
            the script, and the game works the same without it.
          </p>
        </>
      )}

      <H2>Hosting</H2>
      <p>
        The site is a set of static files served by GitHub Pages or Cloudflare. Whichever serves it may log
        visitors&apos; IP addresses for security, and the address of a Meltdown invite contains the room&apos;s code;
        see the{" "}
        <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">
          GitHub privacy statement
        </a>{" "}
        and the Cloudflare privacy policy above. The fonts are served with the site, so your browser doesn&apos;t
        contact Google Fonts.
      </p>

      <H2>Sharing your result</H2>
      <p>
        <strong>Share result</strong> copies a short summary (coloured squares and your ending, no answers) to your
        clipboard or opens your device&apos;s share menu. Where you post it is up to you; nothing is sent to us.
        <strong>Invite friends</strong> in Meltdown does the same with the room&apos;s link.
      </p>

      <H2>Feedback</H2>
      <p>
        The <Link href="/feedback/">feedback page</Link> sends what you write, what it&apos;s about, which game
        it&apos;s about and, only if you fill it in, how to reach you. Our Cloudflare server adds the number of the
        day&apos;s puzzle if it&apos;s about that, and puts the message in a private Google Sheet that only we read. It
        does not pass on or store your IP address, which is used only to limit messages (3 a minute per connection). We
        use the message to fix and improve the game, and your contact details only to answer you.
      </p>
      <p>
        If you email us instead, the same goes for your email. Issues on GitHub are public: anyone can read them and see
        your GitHub name. Google handles the sheet under the{" "}
        <a href="https://policies.google.com/privacy">Google privacy policy</a>.
      </p>

      <H2>Your data and your choices</H2>
      <p>
        We keep no accounts or profiles, and a Meltdown nickname goes when its room does. Nothing we store about your
        play can be traced back to you, so there is normally nothing for us to look up, correct or delete. Your IP
        address reaches Cloudflare and GitHub, as it does with any website you visit, because their servers need it to
        answer you and to stop abuse. Those servers, Anthropic&apos;s and Google&apos;s may be outside your country. If
        you sent us feedback, you can ask us to delete it; tell us roughly when you sent it and what it said.
      </p>

      <H2>Children</H2>
      <p>
        The game is not aimed at children under 13, and it never asks for a real name or an age. Meltdown asks for a
        nickname, which should be made up. Contact details on the feedback page are optional; children should leave them
        out.
      </p>

      <H2>Changes and contact</H2>
      <p>
        If this policy changes, the date at the top changes with it. Questions:{" "}
        <a href={CONTACT_LINK}>{CONTACT_EMAIL}</a>. See also the <Link href="/terms/">terms of use</Link>.
      </p>
    </InfoPage>
  );
}
