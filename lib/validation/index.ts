import type { AnswerValidator } from "./types";
import { listValidator } from "./listValidator";

/**
 * The validator the game uses. It runs in the browser, because GitHub Pages
 * serves static files only. To move to AI checking later, write an
 * `aiValidator` that implements AnswerValidator and calls an API you host
 * (for example a serverless function that holds the model key), falling back
 * to the list validator first. Then return it here, e.g. when
 * process.env.NEXT_PUBLIC_ANSWER_VALIDATOR === "ai".
 */
export function getValidator(): AnswerValidator {
  switch (process.env.NEXT_PUBLIC_ANSWER_VALIDATOR) {
    // case "ai": return aiValidator;
    default:
      return listValidator;
  }
}
