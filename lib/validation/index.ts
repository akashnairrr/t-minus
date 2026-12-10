import type { AnswerValidator } from "./types";
import { listValidator } from "./listValidator";
import { makeAiValidator } from "./aiValidator";

const JUDGE_URL = process.env.NEXT_PUBLIC_JUDGE_URL;
let validator: AnswerValidator | undefined;

/**
 * The validator the game uses. With NEXT_PUBLIC_JUDGE_URL set at build time
 * (the address of the judge Worker in worker/), answers the hand-made list
 * doesn't accept are also checked by Claude. Without it, the list alone decides.
 */
export function getValidator(): AnswerValidator {
  validator ??= JUDGE_URL ? makeAiValidator(JUDGE_URL) : listValidator;
  return validator;
}

/** True when answers may go to the AI judge, so checks can take a moment. */
export const usesJudge = Boolean(JUDGE_URL);
