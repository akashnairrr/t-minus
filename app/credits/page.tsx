import type { Metadata } from "next";
import InfoPage, { H2 } from "@/components/InfoPage";
import { OWNER_NAME, REPO_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Credits" };

const OFL = "https://openfontlicense.org/open-font-license-official-text/";

const FONTS = [
  {
    name: "Press Start 2P",
    by: "CodeMan38",
    use: "the T-MINUS logo",
    url: "https://fonts.google.com/specimen/Press+Start+2P",
    copyright: "Copyright 2012 The Press Start 2P Project Authors, with Reserved Font Name “Press Start 2P”.",
  },
  {
    name: "Chakra Petch",
    by: "Cadson Demak",
    use: "everything else",
    url: "https://fonts.google.com/specimen/Chakra+Petch",
    copyright: "Copyright 2018 The Chakra Petch Project Authors.",
  },
];

const LIBRARIES: [string, string, string][] = [
  ["Next.js", "https://nextjs.org", "MIT"],
  ["React", "https://react.dev", "MIT"],
  ["MUI (Material UI)", "https://mui.com", "MIT"],
  ["Emotion", "https://emotion.sh", "MIT"],
  ["Zod", "https://zod.dev", "MIT"],
  ["Anthropic TypeScript SDK", "https://github.com/anthropics/anthropic-sdk-typescript", "Apache 2.0"],
];

export default function Credits() {
  return (
    <InfoPage title="Credits">
      <p>
        T-Minus was made by {OWNER_NAME}. The rocket, the scenery and the part icons are 3D models made in Blender for
        this game, and animated in code. Meltdown&apos;s Stowaways, power cell and blast are 3D models written in code
        and drawn with <a href="https://threejs.org">three.js</a> (MIT licence). The fire is a gas simulation written
        for the game.
      </p>

      <H2>Fonts</H2>
      <p>
        Both fonts come from Google Fonts and are licensed under the <a href={OFL}>SIL Open Font License 1.1</a>. They
        are bundled with the site.
      </p>
      <ul>
        {FONTS.map((f) => (
          <li key={f.name}>
            <a href={f.url}>
              <strong>{f.name}</strong>
            </a>{" "}
            by {f.by}, for {f.use}. {f.copyright}
          </li>
        ))}
      </ul>

      <H2>Sound and music</H2>
      <p>
        Every sound effect and the music are synthesised live in your browser with the Web Audio API. The game uses no
        audio files or samples.
      </p>

      <H2>Icons</H2>
      <p>
        The part icons, the button icons and the site icon were made for this game. The symbols next to endings and in
        shared results are standard emoji, drawn by your device&apos;s own emoji font.
      </p>

      <H2>Answer checking</H2>
      <p>
        Answers that aren&apos;t on a puzzle&apos;s list are judged by Claude Haiku, a model by{" "}
        <a href="https://www.anthropic.com">Anthropic</a>, through a Cloudflare Worker. How common each answer in the
        daily puzzle is was drafted from Wikipedia page view statistics published by the Wikimedia Foundation.
      </p>

      <H2>Software</H2>
      <ul>
        {LIBRARIES.map(([name, url, licence]) => (
          <li key={name}>
            <a href={url}>{name}</a>: {licence} licence
          </li>
        ))}
      </ul>
      <p>
        The game itself is open source under the MIT licence: <a href={REPO_URL}>source code on GitHub</a>.
      </p>
    </InfoPage>
  );
}
