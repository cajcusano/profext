// The diagnosis engine the app uses.
//
// To add AI decisioning later: write an engine with the same shape
// ({ id, diagnose: async (input) => result }) that calls a server route backed by Claude,
// return it here, and keep rulesEngine as the fallback when the AI call fails.
// Pages only ever call getEngine().diagnose(input), so nothing else needs to change.

import { rulesEngine } from "./rules.js";

export function getEngine() {
  return rulesEngine;
}
