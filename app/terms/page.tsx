import type { Metadata } from "next";
import Link from "next/link";
import InfoPage, { H2 } from "@/components/InfoPage";
import { CONTACT_EMAIL, CONTACT_LINK, OWNER_NAME, REPO_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use" };

export default function Terms() {
  return (
    <InfoPage title="Terms of use" updated="2 January 2027">
      <p>
        T-Minus is a free, non-commercial fan game made by {OWNER_NAME} as a hobby. By playing it you agree to these
        terms. They are short on purpose.
      </p>

      <H2>Playing</H2>
      <p>
        Play as much as you like, share your results, and tell your friends. There are no accounts, prizes or purchases.
        T-Minus is not affiliated with or endorsed by Anthropic, Cloudflare, GitHub or any space agency.
      </p>

      <H2>Meltdown</H2>
      <p>
        A Meltdown room is for you and the people you invite. Don&apos;t pick a nickname or type an answer that is
        abusive, hateful or someone else&apos;s personal information, and don&apos;t guess at room codes to get into a
        room you weren&apos;t invited to. Rooms aren&apos;t moderated. Leave one you don&apos;t like.
      </p>

      <H2>Flashing lights and movement</H2>
      <p>
        The launch, the explosions, a Meltdown blast and the best parts come with bright flashes, screen shake and fast
        movement. If those can affect you, turn on &ldquo;reduce motion&rdquo; in your device&apos;s settings before you
        play: the game then leaves out the flashes and the shake. See <Link href="/faq/#motion">the FAQ</Link>.
      </p>

      <H2>Fair use of the AI judge</H2>
      <p>
        Some answers are checked by an AI judge that costs real money per check. Use it by playing the game normally.
        Please don&apos;t:
      </p>
      <ul>
        <li>send requests to the judge with scripts, bots or anything other than the game itself;</li>
        <li>try to get round its rate limits, flood it, or slow it down for others;</li>
        <li>
          try to make it do anything other than judge answers, for example by typing instructions to the model as an
          answer;
        </li>
        <li>submit unlawful, hateful or personal information as answers.</li>
      </ul>
      <p>
        To keep the game running, AI checking may be limited, blocked for some addresses, or switched off at any time.
        The daily puzzle still works without it. Meltdown needs it for answers that aren&apos;t on its lists, and may be
        switched off too.
      </p>

      <H2>Answers and verdicts</H2>
      <p>
        The answer lists and the AI judge both make mistakes. A verdict is final for that run or match, but if you think
        one is wrong, <Link href="/feedback/">send feedback</Link> and the list may be fixed for future games.
      </p>

      <H2>Provided as is</H2>
      <p>
        The game is provided &ldquo;as is&rdquo;, without warranties of any kind. It may change, break, lose your stats
        (they live only in your browser), or go offline without notice. To the extent the law allows, {OWNER_NAME} is
        not liable for any loss arising from using it.
      </p>

      <H2>Code and content</H2>
      <p>
        The game&apos;s code is open source under the MIT licence on <a href={REPO_URL}>GitHub</a>. Fonts and other
        third-party parts keep their own licences; see the <Link href="/credits/">credits</Link>.
      </p>

      <H2>Privacy</H2>
      <p>
        What the game stores and sends is described in the <Link href="/privacy/">privacy policy</Link>.
      </p>

      <H2>Changes and contact</H2>
      <p>
        These terms may be updated; the date at the top shows the latest version. Questions:{" "}
        <a href={CONTACT_LINK}>{CONTACT_EMAIL}</a>.
      </p>
    </InfoPage>
  );
}
