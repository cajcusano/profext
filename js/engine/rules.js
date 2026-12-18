// Rule-based diagnosis engine (v1).
// Turns the four answers (location, home type, rooms, signs) into a ranked diagnosis.
// Same contract as any future AI engine: async diagnose(input) -> result. See ./index.js.

import { getHomeType, getRoom, getSign } from "../data/options.js";
import { getPest } from "../data/pests.js";

const PRIORITY_ORDER = ["Critical", "High", "Medium", "Low"];

/** How strongly each sign points at each library pest. */
const SIGN_WEIGHTS = {
  droppings: { mice: 2, rats: 2, cockroaches: 2 },
  "dead-insect": { cockroaches: 1, ants: 1 },
  "dead-rodent": { mice: 2, rats: 2 },
  "live-sighting": { mice: 1, rats: 1, ants: 1, spiders: 1, cockroaches: 1 },
  smell: { rats: 2, mice: 1, cockroaches: 2 },
  sounds: { mice: 2, rats: 2 },
  damage: { mice: 2, rats: 2 },
  nests: { spiders: 2, mice: 1, ants: 1 },
  trails: { ants: 3, rats: 2, mice: 1 },
  bites: { spiders: 1 },
};

/** Names used in room data -> library slugs. */
const NAME_TO_SLUG = {
  mice: "mice",
  rats: "rats",
  ants: "ants",
  "carpenter ants": "ants",
  spiders: "spiders",
  cockroaches: "cockroaches",
};

/** Pests outside the library that warrant a licensed pro. */
const PRO_PESTS = ["Termites", "Bed bugs", "Bats", "Snakes", "Wasps"];

const highest = (list) => PRIORITY_ORDER.find((p) => list.includes(p)) ?? "Low";

/**
 * @param {{address?:string, city:string, state:string, country:string,
 *          homeType:string, rooms:string[], signs:string[]}} input
 */
export function diagnoseWithRules(input) {
  const rooms = input.rooms.map(getRoom).filter(Boolean);

  const scores = new Map();
  const bump = (slug, by, reason) => {
    const cur = scores.get(slug) ?? { score: 0, reasons: [] };
    cur.score += by;
    if (!cur.reasons.includes(reason)) cur.reasons.push(reason);
    scores.set(slug, cur);
  };

  const alsoPossible = new Set();
  for (const room of rooms) {
    for (const name of room.commonPests) {
      const slug = NAME_TO_SLUG[name.toLowerCase()];
      if (slug) bump(slug, 1, `Room: ${room.label}`);
      else if (!name.startsWith("Varies")) alsoPossible.add(name);
    }
  }
  for (const signId of input.signs) {
    const sign = getSign(signId);
    for (const [slug, w] of Object.entries(SIGN_WEIGHTS[signId] ?? {})) {
      if (sign) bump(slug, w, `Sign: ${sign.label}`);
    }
  }

  const ranked = [...scores.entries()]
    .map(([slug, v]) => ({ slug, ...v }))
    .sort((a, b) => b.score - a.score);
  const top = ranked[0]?.score || 1;
  const suspects = ranked.slice(0, 3).map((s) => ({
    slug: s.slug,
    name: getPest(s.slug)?.name ?? s.slug,
    score: s.score,
    strength: s.score / top,
    reasons: s.reasons,
  }));

  const home = getHomeType(input.homeType);
  const overallPriority = highest(rooms.map((r) => r.priority));

  const callAPro = [];
  const pro = [...alsoPossible].filter((p) => PRO_PESTS.includes(p));
  if (pro.length) {
    callAPro.push(
      `${pro.join(", ")} can also show up in these areas. If you suspect any of them, have a licensed pro confirm it.`,
    );
  }
  if (input.signs.includes("damage") && input.rooms.includes("walls")) {
    callAPro.push("Chewed wiring inside walls is a fire risk. Have an electrician look at it.");
  }
  if (suspects[0]?.slug === "rats" && overallPriority === "Critical") {
    callAPro.push("An established rat problem in walls or a crawl space is worth a professional inspection.");
  }

  const where = rooms.map((r) => r.label.toLowerCase()).join(", ");
  const lead = suspects[0];
  const summary = lead
    ? `From what you're seeing in the ${where}, ${lead.name.toLowerCase()} are the most likely culprit. Start by taking away food, water and shelter, then treat. That order is what makes the treatment stick.`
    : `Focus on the ${where}. Take away food, water and shelter first, then treat.`;

  return {
    engine: "rules-v1",
    overallPriority,
    rooms,
    suspects,
    alsoPossible: [...alsoPossible],
    homeConcerns: home?.concerns ?? [],
    homeAdvantages: home?.advantages ?? [],
    callAPro,
    summary,
  };
}

export const rulesEngine = {
  id: "rules-v1",
  diagnose: async (input) => diagnoseWithRules(input),
};
