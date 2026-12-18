# ProfExt

A personal pest-control pro for homeowners. ProfExt walks you through a four-step diagnosis (where you live, home type, which rooms, what signs you're seeing) and tells you what you're likely dealing with, why it's there, and what to do about it. A knowledge library covers mice, rats, ants, spiders and cockroaches, written in the voice of a 30-year exterminator: what to do, and why it works.

Rebuilt from an earlier version made in Anything, with a new design and a structure ready for AI-driven diagnosis.

## Run it

It's a static site with no build step. Serve the folder with any static server:

```bash
npx http-server -p 4173 -c-1
```

Then open http://localhost:4173. (Opening `index.html` directly from disk won't work, because browsers block ES modules on `file://`.)

## How it's organized

```
index.html          App shell (header, footer, view container)
css/app.css         All styles, light and dark
js/app.js           Hash routing and views (home, diagnose, results, library, pest guides, saved, about)
js/data/pests.js    Knowledge library content
js/data/options.js  Diagnosis options: home types, rooms, signs, and what each implies
js/engine/rules.js  Rule-based diagnosis engine (v1)
js/engine/index.js  Picks the engine the app uses
js/store.js         Saved diagnoses (on-device for now)
```

## Adding AI decisioning

Every page asks for a diagnosis through one call: `getEngine().diagnose(input)`. To add AI, write an engine with the same shape (`{ id, diagnose: async (input) => result }`) that calls a server route backed by Claude, return it from `js/engine/index.js`, and keep the rules engine as the fallback. The result shape is documented in `js/engine/rules.js`.

## Privacy

Saved diagnoses stay in the browser on the user's device. Nothing is sent to a server.

## Disclaimer

General guidance only, not a substitute for a licensed pest-control professional. Always follow product labels.
