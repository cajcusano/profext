// ProfExt app shell: hash routing + views.
// Views are plain functions that return HTML strings. Content lives in ./data, decisions in ./engine.

import { categories, pests, getPest, getCategory, pestsInCategory } from "./data/pests.js";
import { homeTypes, rooms, signs, getHomeType, getRoom, getSign } from "./data/options.js";
import { getEngine } from "./engine/index.js";
import { listSaved, saveDiagnosis, deleteSaved, getLast, setLast } from "./store.js";

{
  const $view = document.getElementById("view");
  const $toast = document.getElementById("toast");

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const blankForm = () => ({ address: "", city: "", state: "", country: "", homeType: "", rooms: [], signs: [] });

  // App state that should survive a reload of the page (wizard progress, current answers).
  let state = { step: 0, form: blankForm(), current: null };

  const hot = window.claude?.hot;
  hot?.snapshot?.(() => state);

  function toast(msg) {
    $toast.textContent = msg;
    $toast.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => ($toast.hidden = true), 2600);
  }

  const go = (name) => {
    if (location.hash === "#" + name) render();
    else location.hash = name;
  };

  // ---------- Shared bits ----------

  const houseSvg = () => `
<svg class="house" viewBox="0 0 520 430" role="group" aria-label="House cross-section. Choose a room to start a diagnosis there.">
  <rect class="grass" x="0" y="318" width="520" height="12"/>
  <rect class="soil" x="0" y="330" width="520" height="100"/>
  <polygon class="shell" points="70,150 245,40 420,150"/>
  <rect class="shell" x="80" y="150" width="330" height="180"/>
  <rect class="shell" x="410" y="205" width="100" height="125"/>
  <polygon class="shell" points="405,205 515,205 515,190 410,175"/>
  ${roomShape("attic", `<polygon points="130,140 245,68 360,140"/>`, 200, 124)}
  ${roomShape("bedroom", `<rect x="92" y="160" width="150" height="70"/>`, 167, 200)}
  ${roomShape("bathroom", `<rect x="262" y="160" width="136" height="70"/>`, 330, 200)}
  ${roomShape("living-room", `<rect x="92" y="244" width="150" height="76"/>`, 167, 287)}
  ${roomShape("kitchen", `<rect x="262" y="244" width="136" height="76"/>`, 330, 287)}
  ${roomShape("walls", `<rect x="244" y="160" width="16" height="160"/>`, 0, 0, true)}
  ${roomShape("garage", `<rect x="420" y="215" width="80" height="105"/>`, 460, 272)}
  ${roomShape("basement", `<rect x="92" y="340" width="306" height="62"/>`, 245, 376)}
  ${roomShape("crawlspace", `<rect x="414" y="340" width="94" height="44"/>`, 461, 367, false, "Crawl space")}
  <line x1="252" y1="150" x2="290" y2="22" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="294" y="26">Inside walls</text>
</svg>`;

  function roomShape(id, shape, x, y, noLabel = false, label) {
    const r = getRoom(id);
    const name = label || r.label;
    return `<g class="rm" data-room="${id}" tabindex="0" role="button" aria-label="Start a diagnosis in the ${esc(name.toLowerCase())}">${shape}${
      noLabel ? "" : `<text x="${x}" y="${y}" text-anchor="middle">${esc(name)}</text>`
    }</g>`;
  }

  const pestCard = (p) => `
<a class="card" href="#pest-${p.slug}">
  <span class="tag">${esc(getCategory(p.category).name)}</span>
  <h3>${esc(p.name)}</h3>
  <p class="muted" style="margin:0 0 8px">${esc(p.tagline)}</p>
  <p class="small" style="margin:0"><b>Look for:</b> ${esc(p.quickSigns)}</p>
</a>`;

  // ---------- Views ----------

  const views = {
    home() {
      return `
<section class="hero band"><div class="wrap">
  <div>
    <h1>Find the pest, find the source, fix it for good.</h1>
    <p class="lead">Answer four quick questions and get the same reasoning a 30-year exterminator would walk you through on the phone: what you're likely dealing with, why it's there, and exactly what to do about it.</p>
    <div class="row">
      <a class="btn" href="#diagnose">Start a diagnosis</a>
      <a class="btn ghost" href="#library">Browse pest guides</a>
    </div>
  </div>
  <div>${houseSvg()}<p class="hint">Tap the room where you're seeing them to jump in.</p></div>
</div></section>

<section class="band"><div class="wrap">
  <h2>How the diagnosis works</h2>
  <p class="muted" style="max-width:40em">Every question narrows down the source. Pros don't start with poison; they start with where you live and where the pests are showing up.</p>
  <div class="steps" style="margin-top:20px">
    <div><b>Where you live</b>Climate and region change which pests are active and when.</div>
    <div><b>Your home</b>Apartments, condos and houses each have their own entry points.</div>
    <div><b>Which rooms</b>Location tells you what they're after: food, water, warmth or shelter.</div>
    <div><b>What you've seen</b>Droppings, sounds and trails point to the specific pest.</div>
  </div>
</div></section>

<section class="band" style="background:var(--panel)"><div class="wrap">
  <h2>The pro approach</h2>
  <p class="muted" style="max-width:40em">Every pest needs the same three things. Take them away first, and whatever you treat with works faster and stays working.</p>
  <div class="pillars">
    <div><b>Food</b>Seal it, sweep it, store it. Crumbs and pet food feed a colony.</div>
    <div><b>Water</b>Fix drips and dry out damp spots. Roaches and ants follow moisture.</div>
    <div><b>Shelter</b>Seal gaps and cut clutter. A 1/4 inch hole is a front door for a mouse.</div>
  </div>
</div></section>

<section class="band"><div class="wrap">
  <div class="copy-row"><h2>Knowledge library</h2><a class="btn ghost" href="#library">See all guides</a></div>
  <div class="grid">${pests.map(pestCard).join("")}</div>
</div></section>`;
    },

    diagnose() {
      const f = state.form;
      const titles = ["Where do you live?", "What type of home?", "Where are you seeing them?", "What signs are you seeing?"];
      const whys = [
        "This helps us understand local pest patterns, climate factors, and regional treatment approaches.",
        "Different home types have different entry points, shared spaces, and pest patterns. This helps us narrow down the source.",
        "Pick every area where you've noticed activity. Each one gets its own diagnosis, because what draws pests to a kitchen is different from an attic.",
        "Pick everything you've noticed. Signs are how a pro tells mice from rats, or sugar ants from roaches.",
      ];
      const s = state.step;
      let body = "";
      if (s === 0) {
        body = `<div class="fields">
          <label class="f full">Street address <span class="opt">(optional)</span><input type="text" id="f-address" autocomplete="street-address" value="${esc(f.address)}"></label>
          <label class="f">City<input type="text" id="f-city" autocomplete="address-level2" value="${esc(f.city)}"></label>
          <label class="f">State or province<input type="text" id="f-state" autocomplete="address-level1" value="${esc(f.state)}"></label>
          <label class="f">Country<input type="text" id="f-country" autocomplete="country-name" value="${esc(f.country)}"></label>
        </div><p class="small muted" style="margin-top:10px">City and country are required. Your answers stay on this device.</p>`;
      } else if (s === 1) {
        body = `<div class="choices">${homeTypes
          .map((h) => choice("home", h.id, h.label, h.description, f.homeType === h.id))
          .join("")}</div>`;
      } else if (s === 2) {
        body = `<div class="choices">${rooms
          .map((r) => choice("room", r.id, r.label, r.description, f.rooms.includes(r.id)))
          .join("")}</div><p class="small muted" style="margin-top:10px">${f.rooms.length} selected</p>`;
      } else {
        body = `<div class="choices">${signs
          .map((g) => choice("sign", g.id, g.label, g.description, f.signs.includes(g.id)))
          .join("")}</div><p class="small muted" style="margin-top:10px">${f.signs.length} selected</p>`;
      }
      return `
<section class="band"><div class="wizard">
  <div class="progress" aria-hidden="true">${[0, 1, 2, 3].map((i) => `<span class="${i <= s ? "on" : ""}"></span>`).join("")}</div>
  <p class="small muted">Step ${s + 1} of 4</p>
  <h1>${titles[s]}</h1>
  <p class="why">${whys[s]}</p>
  ${body}
  <div class="nav-steps">
    <button class="btn ghost" data-act="back" ${s === 0 ? "disabled" : ""}>Back</button>
    <button class="btn" data-act="next" id="next" ${canAdvance() ? "" : "disabled"}>${s === 3 ? "See my diagnosis" : "Next"}</button>
  </div>
</div></section>`;
    },

    results() {
      const input = state.current || getLast();
      if (!input) {
        return emptyState("No diagnosis yet", "Answer four quick questions and we'll tell you what you're likely dealing with.", "#diagnose", "Start a diagnosis");
      }
      // Result is filled in asynchronously by the engine (see afterRender).
      return `<section class="band"><div class="wrap" id="results-root"><p class="muted">Working out your diagnosis…</p></div></section>`;
    },

    library(filter = "") {
      const q = filter.toLowerCase();
      const list = pests.filter((p) => !q || [p.name, p.tagline, p.quickSigns, p.scientific].join(" ").toLowerCase().includes(q));
      return `
<section class="hero band"><div class="wrap" style="grid-template-columns:minmax(0,1fr)">
  <div>
    <h1>Knowledge library</h1>
    <p class="lead">Learn to identify pests, understand their behavior, and use the right tools and techniques to get rid of them safely. The key is understanding why they're there and what they need to survive.</p>
    <label class="f" style="max-width:520px">Search the guides<input type="search" id="lib-q" placeholder="Try droppings, trails, webs…" value="${esc(filter)}"></label>
  </div>
</div></section>
<section class="band"><div class="wrap" id="lib-results">${libraryList(list, q)}</div></section>`;
    },

    saved() {
      const items = listSaved();
      if (!items.length) {
        return emptyState("Nothing saved yet", "When you save a diagnosis, it shows up here so you can come back to it. Saved diagnoses stay on this device.", "#diagnose", "Start a diagnosis");
      }
      return `
<section class="band"><div class="wrap" style="max-width:860px">
  <h1>Saved diagnoses</h1>
  <p class="muted">Stored on this device only.</p>
  ${items
    .map((d) => {
      const where = [d.input.city, d.input.state, d.input.country].filter(Boolean).join(", ");
      const date = new Date(d.savedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
      return `<div class="saved-item">
        <div><h3 style="margin:0 0 4px">${esc(d.input.rooms.map((r) => getRoom(r)?.label).filter(Boolean).join(", "))}</h3>
        <p class="small muted" style="margin:0">${esc(getHomeType(d.input.homeType)?.label ?? "")} · ${esc(where)} · saved ${esc(date)}</p></div>
        <div class="row"><button class="btn" data-open="${esc(d.id)}">Open</button><button class="btn ghost" data-del="${esc(d.id)}">Delete</button></div>
      </div>`;
    })
    .join("")}
</div></section>`;
    },

    about() {
      return `
<section class="hero band"><div class="wrap" style="grid-template-columns:minmax(0,1fr)"><div style="max-width:44em">
  <h1>A pest pro in your pocket</h1>
  <p class="lead">ProfExt is built on 30 years of professional exterminator experience: the same explanations a pro gives family over the phone when something's scratching in the walls two hours away.</p>
</div></div></section>
<section class="band"><div class="wrap" style="max-width:860px">
  <h2>Why it explains the "why"</h2>
  <p>The biggest thing an exterminator brings isn't the chemicals. It's knowing how rodents and insects behave: where they nest, what they're hunting for, and how they move through a house. Once you understand that, you can cut the problem off at the source instead of chasing it around with a spray can.</p>
  <p>So every guide here tells you what to do and why it works, in the order a pro would do it.</p>
  <h2 style="margin-top:28px">When to call a professional</h2>
  <ul class="plain">
    <li>You suspect termites, bed bugs, bats, wasps or snakes.</li>
    <li>You've found chewed wiring.</li>
    <li>Activity keeps coming back after two to three weeks of steady treatment.</li>
    <li>Anyone in the home is at higher risk from bites, droppings or chemicals.</li>
  </ul>
</div></section>`;
    },
  };

  function choice(kind, id, label, desc, on) {
    return `<button type="button" class="choice" data-${kind}="${id}" aria-pressed="${on}"><b>${esc(label)}</b><small>${esc(desc)}</small></button>`;
  }

  function emptyState(title, text, href, cta) {
    return `<section class="band"><div class="wrap" style="max-width:720px"><div class="empty"><h2>${title}</h2><p class="muted">${text}</p><a class="btn" href="${href}">${cta}</a></div></div></section>`;
  }

  function libraryList(list, q) {
    if (!list.length) return `<p class="muted">No guides match that yet. Try another word, or <a href="#diagnose">run a diagnosis</a>.</p>`;
    if (q) return `<div class="grid">${list.map(pestCard).join("")}</div>`;
    return categories
      .map(
        (c) => `<div style="margin-bottom:40px">
      <h2>${esc(c.name)}</h2>
      <p class="muted" style="max-width:44em">${esc(c.description)}</p>
      <p class="why" style="max-width:44em"><b>Identification is key.</b> ${esc(c.insight)}</p>
      <div class="grid">${pestsInCategory(c.id).map(pestCard).join("")}</div>
    </div>`,
      )
      .join("");
  }

  function pestView(p) {
    const sections = [
      ["identify", "How to identify", kv(p.identification)],
      ["habitat", "Where they live", kv(p.habitat)],
      ["behavior", "Behavior", kv(p.behavior)],
      ["droppings", "Droppings and signs", kv(p.droppings)],
      [
        "treat",
        "How to treat",
        `<p class="strategy">${esc(p.treatment.strategy)}</p>
         <ol class="steps-list">${p.treatment.steps.map((s) => `<li><span>${esc(s)}</span></li>`).join("")}</ol>
         <div class="kv"><div><h4>Placement</h4><p>${esc(p.treatment.placement)}</p></div><div><h4>Best baits</h4><p>${esc(p.treatment.bait)}</p></div></div>`,
      ],
      [
        "materials",
        "Materials needed",
        `<div class="kv">${[
          ["Traps and baits", p.materials.traps],
          ["Sealing", p.materials.sealants],
          ["Storage and cleaning", p.materials.storage],
        ]
          .map(([h, items]) => `<div><h4>${h}</h4><ul class="plain">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`)
          .join("")}</div>
         <p style="margin-top:14px"><b>Where to buy:</b> ${esc(p.materials.where)}</p>
         <button class="btn ghost" data-copy-list="${p.slug}">Copy shopping list</button>`,
      ],
      ["safety", "Safety", kv(p.safety)],
    ];
    const others = pests.filter((x) => x.category === p.category && x.slug !== p.slug);
    return `
<section class="guide-head band"><div class="wrap">
  <p style="margin:0 0 6px"><a href="#library">Library</a> · ${esc(getCategory(p.category).name)}</p>
  <h1>${esc(p.name)}</h1>
  <p class="lead" style="font-size:18px;max-width:40em"><i>${esc(p.scientific)}</i>. ${esc(p.tagline)}. Everything you need to identify, understand and get rid of them, the way a pro would.</p>
</div></section>
<nav class="secnav" aria-label="Sections">${sections.map(([id, t]) => `<a href="#pest-${p.slug}" data-jump="${id}">${t}</a>`).join("")}</nav>
<div class="band" style="padding-block:0"><div class="wrap">
  ${sections.map(([id, t, html]) => `<section class="sec" id="s-${id}"><h2 style="font-size:24px">${t}</h2><div>${html}</div></section>`).join("")}
  ${others.length ? `<div style="padding-block:32px"><h2 style="font-size:24px">Also in ${esc(getCategory(p.category).name.toLowerCase())}</h2><div class="grid">${others.map(pestCard).join("")}</div></div>` : ""}
</div></div>`;
  }

  const LABELS = { distinguishing: "How to tell them apart", preferred: "Preferred spots", nesting: "Where they nest", materials: "Nest materials", signs: "Signs of a nest", activity: "When they're active", territory: "Range", social: "Social life", reproduction: "Breeding", appearance: "What they look like", quantity: "How many", location: "Where you'll find them", freshness: "Fresh or old?", handling: "Handling", cleanup: "Cleanup", disposal: "Disposal", disinfection: "Disinfecting", disease: "Health risks", size: "Size" };
  const kv = (obj) =>
    `<div class="kv">${Object.entries(obj)
      .map(([k, v]) => `<div><h4>${esc(LABELS[k] ?? k)}</h4><p>${esc(v)}</p></div>`)
      .join("")}</div>`;

  async function fillResults() {
    const root = document.getElementById("results-root");
    const input = state.current || getLast();
    if (!root || !input) return;
    const r = await getEngine().diagnose(input);
    const where = [input.address, input.city, input.state, input.country].filter(Boolean).join(", ");
    root.innerHTML = `
<div class="verdict">
  <div>
    <span class="prio ${r.overallPriority}">${r.overallPriority} priority</span>
    <h1 style="margin-top:14px">${r.suspects[0] ? `Most likely: ${esc(r.suspects[0].name.toLowerCase())}` : "Here's where to focus"}</h1>
    <p style="font-size:18px">${esc(r.summary)}</p>
    <div class="row" style="margin-top:16px">
      <button class="btn" data-act="save">Save this diagnosis</button>
      <button class="btn ghost" data-act="restart">Start over</button>
    </div>
  </div>
  <div class="summary-box">
    <h3>Your situation</h3>
    <dl>
      <dt>Location</dt><dd>${esc(where)}</dd>
      <dt>Home</dt><dd>${esc(getHomeType(input.homeType)?.label ?? "")}</dd>
      <dt>Rooms</dt><dd>${esc(r.rooms.map((x) => x.label).join(", "))}</dd>
      <dt>Signs</dt><dd>${esc(input.signs.map((s) => getSign(s)?.label).filter(Boolean).join(", ") || "None picked")}</dd>
    </dl>
  </div>
</div>

${r.suspects.length ? `<div style="margin-top:36px"><h2>Likely suspects</h2><p class="muted">Ranked by how well the rooms and signs you picked fit each pest. Tap one for the full treatment guide.</p>
  ${r.suspects
    .map(
      (s) => `<a class="suspect" href="#pest-${s.slug}"><div class="top"><span>${esc(s.name)}</span><span class="muted small">Open guide</span></div>
      <div class="bar"><i style="width:${Math.round(s.strength * 100)}%"></i></div>
      <ul class="chips">${s.reasons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></a>`,
    )
    .join("")}</div>` : ""}

${r.callAPro.length ? `<div class="alert" style="margin-top:28px"><h3>When to call a pro</h3><ul class="plain">${r.callAPro.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}

<h2 style="margin-top:40px">Room by room</h2>
<div class="grid">${r.rooms
      .map(
        (room) => `<div class="card"><div class="copy-row"><h3 style="margin:0">${esc(room.label)}</h3><span class="prio ${room.priority}">${room.priority}</span></div>
      <p class="small muted" style="margin:12px 0 4px">Why pests like it here</p><ul class="chips">${room.risks.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <p class="small muted" style="margin:12px 0 4px">Usual suspects</p><ul class="chips">${room.commonPests.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`,
      )
      .join("")}</div>

<h2 style="margin-top:40px">Your home type</h2>
<div class="cols2">
  <div class="card"><h3>Watch out for</h3><ul class="plain">${r.homeConcerns.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
  <div class="card"><h3>Working in your favor</h3><ul class="plain">${r.homeAdvantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
</div>

<p class="why" style="margin-top:32px"><b>Pro tip.</b> The most effective pest control combines understanding their behavior with eliminating what attracts them. Focus on removing food, water and shelter first.</p>`;
  }

  // ---------- Wizard logic ----------

  function canAdvance() {
    const f = state.form;
    return [f.city.trim() && f.country.trim(), f.homeType, f.rooms.length > 0, true][state.step];
  }

  function readFields() {
    if (state.step !== 0) return;
    for (const k of ["address", "city", "state", "country"]) {
      const el = document.getElementById("f-" + k);
      if (el) state.form[k] = el.value;
    }
  }

  function toggle(list, id) {
    const i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1);
    else list.push(id);
  }

  // ---------- Router ----------

  function render() {
    const route = (location.hash || "#home").slice(1);
    let html;
    if (route.startsWith("pest-")) {
      const p = getPest(route.slice(5));
      html = p ? pestView(p) : emptyState("Guide not found", "That pest guide doesn't exist yet.", "#library", "Back to the library");
    } else {
      html = (views[route] || views.home)();
    }
    $view.innerHTML = html;
    document.querySelectorAll("[data-nav]").forEach((a) =>
      a.toggleAttribute("aria-current", route === a.dataset.nav || (a.dataset.nav === "library" && route.startsWith("pest-")) || (a.dataset.nav === "diagnose" && route === "results")),
    );
    document.querySelectorAll("[aria-current]").forEach((a) => a.setAttribute("aria-current", "page"));
    if (route !== render.last) window.scrollTo(0, 0);
    render.last = route;
    if (route === "results") fillResults();
  }

  // ---------- Events ----------

  $view.addEventListener("input", (e) => {
    if (e.target.id?.startsWith("f-")) {
      readFields();
      document.getElementById("next").disabled = !canAdvance();
    }
    if (e.target.id === "lib-q") {
      const q = e.target.value;
      const list = pests.filter((p) => !q || [p.name, p.tagline, p.quickSigns, p.scientific].join(" ").toLowerCase().includes(q.toLowerCase()));
      document.getElementById("lib-results").innerHTML = libraryList(list, q.toLowerCase());
    }
  });

  function startAtRoom(id) {
    state.form = blankForm();
    state.form.rooms = [id];
    state.step = 0;
    go("diagnose");
  }

  $view.addEventListener("keydown", (e) => {
    const g = e.target.closest?.(".rm");
    if (g && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      startAtRoom(g.dataset.room);
    }
  });

  $view.addEventListener("click", async (e) => {
    const t = e.target.closest("button, [data-room], [data-jump]");
    if (!t) return;
    const d = t.dataset;

    if (d.room) return startAtRoom(d.room);
    if (d.jump) {
      e.preventDefault();
      document.getElementById("s-" + d.jump)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (d.home) {
      state.form.homeType = d.home;
      return render();
    }
    if (d.sign) {
      toggle(state.form.signs, d.sign);
      return render();
    }

    if (d.act === "next") {
      readFields();
      if (!canAdvance()) return;
      if (state.step < 3) {
        state.step++;
        return render();
      }
      state.current = structuredClone(state.form);
      setLast(state.current);
      return go("results");
    }
    if (d.act === "back") {
      readFields();
      state.step = Math.max(0, state.step - 1);
      return render();
    }
    if (d.act === "save") {
      const input = state.current || getLast();
      if (input && saveDiagnosis(input)) toast("Saved. Find it under Saved.");
      else toast("Couldn't save on this device.");
      return;
    }
    if (d.act === "restart") {
      state = { step: 0, form: blankForm(), current: null };
      return go("diagnose");
    }
    if (d.open) {
      const item = listSaved().find((x) => x.id === d.open);
      if (item) {
        state.current = item.input;
        setLast(item.input);
        go("results");
      }
      return;
    }
    if (d.del) {
      deleteSaved(d.del);
      toast("Deleted.");
      return render();
    }
    if (d.copyList) {
      const p = getPest(d.copyList);
      const text = [`${p.name} shopping list`, ...p.materials.traps, ...p.materials.sealants, ...p.materials.storage].map((x, i) => (i ? "- " + x : x)).join("\n");
      try {
        await navigator.clipboard.writeText(text);
        toast("Shopping list copied.");
      } catch {
        toast("Couldn't copy here. Select the list and copy it instead.");
      }
    }
  });

  // Room choices in the wizard use data-room too, so handle them before the house handler fires.
  $view.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest("button.choice[data-room]");
      if (!t) return;
      e.stopImmediatePropagation();
      toggle(state.form.rooms, t.dataset.room);
      render();
    },
    true,
  );

  addEventListener("hashchange", render);

  const start = (data) => {
    if (data && data.form) state = { ...state, ...data };
    render();
  };
  if (hot?.ready) hot.ready(start);
  else start(hot?.data ?? {});
}
