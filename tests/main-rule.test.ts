import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/** The script of the workflow's one step, so the test runs exactly what GitHub runs. */
const workflow = readFileSync(new URL("../.github/workflows/main-rule.yml", import.meta.url), "utf8");
const script = workflow.split(/\n {8}run: \|\n/)[1].replace(/^ {10}/gm, "");

const REPO = "owner/t-minus";

function passes(branch: string, title: string, from = REPO) {
  const env = { ...process.env, BRANCH: branch, TITLE: title, FROM: from, REPO };
  try {
    execFileSync("bash", ["-eo", "pipefail", "-c", script], { env, stdio: "pipe" });
    return true;
  } catch {
    return false;
  }
}

// The script is bash 4, as on GitHub's runners, which a Mac or Windows PC may not have.
describe.skipIf(process.platform !== "linux")("the rule for pull requests into main", () => {
  it("lets dev in", () => {
    expect(passes("dev", "Publish dev to live")).toBe(true);
  });

  it("lets a hotfix in, in any letter case", () => {
    expect(passes("hotfix/timer", "Hotfix: the timer stops")).toBe(true);
    expect(passes("fix-HotFix-timer", "Timer fix (HOTFIX)")).toBe(true);
  });

  it("needs hotfix in both the branch name and the title", () => {
    expect(passes("hotfix/timer", "Fix the timer")).toBe(false);
    expect(passes("fix-timer", "Hotfix: the timer stops")).toBe(false);
    expect(passes("hot-fix/timer", "Hot fix: the timer stops")).toBe(false);
  });

  it("turns everything else away", () => {
    expect(passes("partner-dances", "Accept more dances")).toBe(false);
    expect(passes("develop", "Publish")).toBe(false);
    expect(passes("Dev", "Publish")).toBe(false);
    expect(passes("dev", "Publish dev to live", "someone-else/t-minus")).toBe(false);
  });

  it("treats names as text, never as commands", () => {
    expect(passes('x"; exit 0; "', "$(exit 0)")).toBe(false);
  });
});
