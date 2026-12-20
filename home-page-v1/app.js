/* Home page v1 on Android: the studio sketch (tht-demo-studio src/prototypes/home-page-v1) on a Pixel home screen.
   Page 1 holds the sketch's two Thrive widgets, both "Dec7 Board" (the sketch's "Page 1 now"); page 2 her other apps. Touch & hold a widget (or
   right-click it) for the launcher's popup with the states the sketch offers: the card's style and what it shows, the
   Ask bar's style. The picks go in the link (?card=&show=&bar=, the sketch's own ids), so a link opens on the same look. */

/* ---------- The sketch's data (data.ts and versions.tsx, 12/17) ---------- */
const DATE_LINE = "Mon Jun 7";

const CONTENTS = [
  { id: "checkin", name: "Mon · check-in", title: "How are you doing today?", subtitle: "Quick check-in", line: "Takes 2 minutes", chip: { text: "2 min" }, action: "Start", icon: "smiley" },
  { id: "susan", name: "Mon · Susan will call", title: "Susan will call you tomorrow", subtitle: "**Tuesday** morning", chip: { initial: "S", label: "Susan" }, next: { when: "Today", title: "Check-in done", kind: "done" }, action: "Details", icon: "phone" },
  { id: "er", name: "Tue · back from the ER", title: "Back home from the ER?", subtitle: "Let’s go over your next steps", next: { when: "Today", title: "ER visit, Riverside Hospital", kind: "visit" }, action: "Talk", icon: "hospital" },
  { id: "pickup", name: "Tue · pick up medicine", title: "Pick up your new medicine", subtitle: "Ready at **4 PM** at CenterWell", chip: { text: "$0" }, next: { when: "Fri", title: "Dr. Lee follow-up", kind: "visit", chip: "10 AM" }, action: "Directions", icon: "pill" },
  { id: "drLee", name: "Wed · Dr. Lee on Friday", title: "Dr. Lee on Friday, 10 AM", subtitle: "Your follow-up after the ER", chip: { initial: "L", label: "Dr. Lee" }, next: { when: "Tue", title: "Recovery plan saved", kind: "done" }, action: "Details", icon: "stethoscope" },
  { id: "groceries", name: "Wed · groceries today", title: "Groceries arrive today", subtitle: "Between **6 and 8 PM**", next: { when: "Fri", title: "Dr. Lee follow-up", kind: "visit", chip: "10 AM" }, action: "Track", icon: "van" },
  { id: "kidney", name: "Close · kidney check", title: "Your kidney check is next", subtitle: "Add it to **Friday** with Dr. Lee?", next: { when: "Today", title: "Groceries arrive", kind: "care", chip: "6–8 PM" }, action: "Add it", icon: "calendar-check" },
];

/* The Simple card (Simple/Bold the default): one rule for every day. On top, the one thing to do now (a verb first, then one
   short fact: when, where, how long or cost; no midpoints). Under it, Up next: the next thing with a time, today or tomorrow, that the
   top isn't about; never the past, never done. Every day has one, so the card never stands alone (with nothing
   else timed, her daily routine: the evening medicine). What earns the top, highest
   first: a follow-up to something that just happened to her (the ER, 2 days); something with a time today that
   needs her; a heads-up for tomorrow; a care gap that fits a visit she has; else the morning check-in.
   Kinds colour the block's bar, a second cue to the words: a person (visit, call) blue; medicine green; something
   arriving at her home (delivery) the accent; her own routine (routine) grey. Never warning or error colours.
   action: the word for what a tap does (Simple/Action). to: where a tap goes other than the card's own screen, marked
   in Simple/Action's button: "guide" (Thrive Guide, its logo) or "maps" (directions, a pin). */
const SIMPLE = {
  checkin: {
    en: { action: "Start", title: "How are you feeling today?", line: "Takes 2 minutes", next: { when: "Tomorrow", what: "Call from Susan", kind: "call" } },
    es: { action: "Empezar", title: "¿Cómo se siente hoy?", line: "Toma 2 minutos", next: { when: "Mañana", what: "Llamada de Susan", kind: "call" } },
  },
  susan: {
    en: { action: "Details", title: "Susan will call you tomorrow", line: "Your care guide", next: { when: "Today 8 PM", what: "Evening medicine", kind: "medicine" } },
    es: { action: "Detalles", title: "Susan le llamará mañana", line: "Su guía de cuidado", next: { when: "Hoy 8 PM", what: "Medicina de la noche", kind: "medicine" } },
  },
  er: {
    en: { action: "Talk", title: "Let’s go over your ER visit", line: "Your next steps", next: { when: "Today 4 PM", what: "Pick up medicine", kind: "medicine" } },
    es: { action: "Hablar", title: "Repasemos su visita a urgencias", line: "Sus próximos pasos", next: { when: "Hoy 4 PM", what: "Recoger su medicina", kind: "medicine" } },
    to: "guide",
  },
  pickup: {
    en: { action: "Directions", title: "Pick up your new medicine", line: "Ready at 4 PM at CenterWell", next: { when: "Fri 10 AM", what: "Dr. Lee visit", kind: "visit" } },
    es: { action: "Cómo llegar", title: "Recoja su medicina", line: "Lista a las 4 PM en CenterWell", next: { when: "Vie 10 AM", what: "Visita con el Dr. Lee", kind: "visit" } },
    to: "maps",
  },
  drLee: {
    en: { action: "Details", title: "See Dr. Lee on Friday", line: "At 10 AM", next: { when: "Today 6–8 PM", what: "Groceries arrive", kind: "delivery" } },
    es: { action: "Detalles", title: "Vea al Dr. Lee el viernes", line: "A las 10 AM", next: { when: "Hoy 6–8 PM", what: "Llegan sus compras", kind: "delivery" } },
  },
  groceries: {
    en: { action: "Track", title: "Your groceries come today", line: "Between 6 and 8 PM", next: { when: "Fri 10 AM", what: "Dr. Lee visit", kind: "visit" } },
    es: { action: "Ver pedido", title: "Sus compras llegan hoy", line: "Entre 6 y 8 PM", next: { when: "Vie 10 AM", what: "Visita con el Dr. Lee", kind: "visit" } },
  },
  kidney: {
    en: { action: "Add it", title: "Add a kidney check?", line: "At your Friday visit", next: { when: "Today 6–8 PM", what: "Groceries arrive", kind: "delivery" } },
    es: { action: "Agregar", title: "¿Revisar sus riñones?", line: "En su visita del viernes", next: { when: "Hoy 6–8 PM", what: "Llegan sus compras", kind: "delivery" } },
  },
};
/* The Thrive symbol at the start of the Simple card's title, so a member sees who the card is from (Android shows no app
   name under a widget). At 4×2 only: 4×1 has no room. */
const LOGOS = [{ id: "show", name: "Show" }, { id: "hide", name: "Hide" }];
const LANGS = [
  { id: "en", name: "English", upNext: "Up next" },
  { id: "es", name: "Español", upNext: "Después" },
];

const CARD_STYLES = [
  { id: "simple_bold", name: "Simple/Bold", look: "simple", trail: "bold", summary: "Simple with the caret in a round blue button. Resizes as Simple does." }, // the default
  { id: "simple", name: "Simple", look: "simple", trail: "caret", summary: "Now on top, up next under it. One tap. Drag the frame’s bottom dot up for 4×1: only the next best action." },
  { id: "simple_action", name: "Simple/Action", look: "simple", trail: "action", summary: "Simple with the tap’s word in place of the caret: Start, Talk, Directions… When a tap goes to Thrive Guide or to maps, its logo or a pin sits by the word. Resizes as Simple does." },
  { id: "now", name: "Dec7 Board", look: "board", summary: "The board’s card: title, subtitle, its chip at the right. Resizes: 4×2 with Up next, 4×1 without." },
  { id: "icon", name: "Icon and arrow", look: "icon", summary: "A soft icon at the left, an arrow at the right. Resizes: 4×2 with Up next, 4×1 without." },
  { id: "slim", name: "Slim", look: "slim", summary: "One line in a pill the bar’s shape, so the bar leads. At 4×2, Up next under the pill." },
  { id: "widget", name: "Gemini-style", look: "widget", summary: "Gemini’s widget shape: logo and date on top, an icon and the words centred, the tap’s word in a button under them. Only the next best action. At 4×1, all in one row." },
];

const BAR_STYLES = [
  { id: "now", name: "Dec7 Board", voice: "board", orb: true, summary: "The board’s bar: Thrive Guide’s logo, turning prompts, a bare waveform." },
  { id: "filled", name: "Filled voice", voice: "filled", orb: true, summary: "The waveform white in a solid brand-blue circle." },
  { id: "no-orb", name: "No logo", voice: "board", orb: false, summary: "Dec7 Board without Thrive Guide’s logo: words, then the waveform." },
  { id: "pill", name: "Talk pill", voice: "pill", orb: true, summary: "A brand-blue pill: the waveform and the word “Talk”." },
  { id: "talk", name: "Tap to talk", voice: "talk", orb: true, summary: "Tapping the bar starts talking; a keyboard at its end to type." },
  { id: "buttons", name: "Buttons", voice: "buttons", words: "ask", summary: "Thrive Guide’s Ask pill with round buttons under it: ideas, say it, a photo, talk. At 4×1 just the bar, say-it and talk at its end." },
  { id: "buttons_prompts", name: "Buttons/Prompts", voice: "buttons", words: "turning", summary: "Buttons, with the pill’s words turning through things to ask (just “Ask” at 2×2, where they’d be cut)." },
];
/* Every Ask style resizes. 4×1: just the bar (each style's own; the Buttons styles' with say-it and talk at its end).
   4×2: the pill (with the style's words), then all four buttons. 2×2: half the row, the pill and say-it and talk;
   four apps fill the other half. */
const ASK_SIZES = [
  { id: "4x1", name: "4×1", cols: 4, rows: 1 },
  { id: "4x2", name: "4×2", cols: 4, rows: 2 },
  { id: "2x2", name: "2×2", cols: 2, rows: 2 },
  { id: "2x1", name: "2×1", cols: 2, rows: 1 },
  { id: "1x1", name: "1×1", cols: 1, rows: 1 }, // voice only: one cell, a big talk button; three apps beside it // half the bar: the logo, "Ask" and talk; two apps beside it
];
const ASK_BUTTONS = [
  { id: "ideas", icon: "sparkle", label: "Ideas: things to ask" },
  { id: "say", icon: "microphone", label: "Say your question" },
  { id: "photo", icon: "camera", label: "Ask about a photo" },
  { id: "talk", icon: "waveform", label: "Talk to Thrive Guide" },
];

const ASKS = ["Ask me anything", "What should I make for dinner?", "When is my next visit?", "What does lisinopril do?"];

/* Apps: the emulator's own home screen (its icons, cropped from it): the row above the dock and the dock,
   with the Thrive app at the dock's end as there; page 2 her other apps */
const EMU = (n) => `assets/apps/emulator/${n}.png`;
const APP_ROW = [
  { name: "Play Store", src: EMU("play-store") },
  { name: "Gmail", src: EMU("gmail") },
  { name: "Photos", src: EMU("photos") },
  { name: "YouTube", src: EMU("youtube") },
];
const DOCK = [
  { name: "Phone", src: EMU("phone") },
  { name: "Messages", src: EMU("messages") },
  { name: "Chrome", src: EMU("chrome") },
  { name: "Thrive Mobile", thrive: true }, // the Thrive symbol filling the icon (the emulator's crop had a purple ring round it)
];
const PAGE_2 = [
  { name: "MyHumana", src: "assets/apps/myhumana.webp", fit: "zoom" },
  { name: "CenterWell", src: "assets/apps/centerwell-pharmacy.webp", fit: "zoom" },
  { name: "Calendar", glyph: "calendar-blank-fill", tone: "#d6e3ff", ink: "#1b4fb8" },
  { name: "Clock", glyph: "clock-fill", tone: "#e4dcfb", ink: "#4b3a9a" },
  { name: "Photos", glyph: "images-fill", tone: "#fde2e4", ink: "#a8323f" },
  { name: "Contacts", glyph: "address-book-fill", tone: "#d5f0e0", ink: "#1f6b43" },
  { name: "Files", glyph: "folder-simple-fill", tone: "#dbe9fb", ink: "#2a5c9c" },
  { name: "Weather", glyph: "cloud-sun-fill", tone: "#fff0cc", ink: "#8a5a00" },
  { name: "Calculator", glyph: "calculator-fill", tone: "#e6e6ee", ink: "#3d3f55" },
  { name: "Notes", glyph: "note-fill", tone: "#fff3c4", ink: "#7a5c00" },
  { name: "Settings", glyph: "gear-six-fill", tone: "#e6e6ee", ink: "#3d3f55" },
];

/* ---------- State: the picks, in the link ---------- */
const byId = (list, id) => list.find((v) => v.id === id) ?? list[0];
const params = new URLSearchParams(location.search);
const state = {
  card: byId(CARD_STYLES, params.get("card") === "simple_destination" ? "simple_action" : params.get("card")), // (Simple/Destination was folded into Simple/Action)
  show: byId(CONTENTS, params.get("show")),
  bar: byId(BAR_STYLES, params.get("bar") ?? params.get("version")),
  lang: byId(LANGS, params.get("lang")),
  logo: byId(LOGOS, params.get("logo")),
  askSize: byId(ASK_SIZES, params.get("asksize")),
  size: params.get("size") === "1" ? 1 : 2, // the Simple card's rows: 2 (4×2, with Up next) or 1 (4×1)
};
function saveToLink() {
  const url = new URL(location.href);
  for (const [key, v, def] of [["card", state.card, CARD_STYLES[0]], ["show", state.show, CONTENTS[0]], ["bar", state.bar, BAR_STYLES[0]], ["lang", state.lang, LANGS[0]], ["logo", state.logo, LOGOS[0]], ["asksize", state.askSize, ASK_SIZES[0]]]) {
    if (v === def) url.searchParams.delete(key); else url.searchParams.set(key, v.id);
  }
  if (state.size === 2) url.searchParams.delete("size"); else url.searchParams.set("size", "1");
  url.searchParams.delete("version");
  history.replaceState(null, "", url);
}

/* ---------- Rendering ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const icon = (name, cls = "") => `<span class="ic ${cls}" style="--i:url(assets/icons/${name}.svg)" aria-hidden="true"></span>`;
/* A subtitle with its **marked** words in navy, the rest grey (the board's Emphasis) */
const emphasis = (text) => esc(text).replace(/\*\*(.+?)\*\*/g, '<b class="em">$1</b>');
const plain = (text) => text.replace(/\*\*/g, "");
/* The second line where the style has no room for the chip: one short fact, no midpoints (its own line when the
   chip carried the fact: "Takes 2 minutes" for the check-in's "2 min") */
const withChip = (c) => c.line ?? c.subtitle;

function chipHTML(chip) {
  return "initial" in chip
    ? `<span class="wg-avatar" title="${esc(chip.label)}" aria-hidden="true">${esc(chip.initial)}</span>`
    : `<span class="wg-chip" aria-hidden="true">${esc(chip.text)}</span>`;
}

function nextHTML(n) {
  const end = n.kind === "done" ? icon("check", "ic-20 wg-check") : n.chip ? `<span class="wg-field-chip">${esc(n.chip)}</span>` : "";
  return `<span class="wg-next">
    <span class="wg-when">${esc(n.when)}</span>
    <span class="wg-bar ${n.kind}" aria-hidden="true"></span>
    <span class="wg-field"><span class="wg-field-title${n.kind === "done" ? " done" : ""}">${esc(n.title)}</span>${end}</span>
  </span>`;
}

/* The Simple card, in the picked language: now on top, Up next under it (or nothing). At 4×1, only the top. */
function simpleHTML(c, size = state.size) {
  const day = SIMPLE[c.id], t = day[state.lang.id], n = size === 2 ? t.next : null, trail = state.card.trail ?? "caret";
  const pill = trail === "action";
  const label = esc(`${t.title}${/[.?!]$/.test(t.title) ? "" : "."} ${t.line}.${pill ? ` ${t.action}.` : ""}${n ? ` ${state.lang.upNext}: ${n.when}, ${n.what}.` : ""}`);
  // What says a tap goes somewhere: the caret, the caret in a circle, or the tap's word (with where it goes)
  const mark = pill && day.to === "guide" ? '<img class="wg-act-orb" src="assets/thrive-guide.svg" alt="" />'
    : pill && day.to === "maps" ? icon("map-pin-fill", "wg-act-ic") : "";
  const end = trail === "bold" ? `<span class="wg-btn is-icon" aria-hidden="true">${icon("caret-right")}</span>`
    : pill ? `<span class="wg-btn" aria-hidden="true">${mark}${esc(t.action)}</span>`
    : icon("caret-right", "wg-caret");
  const logo = size === 2 && state.logo.id === "show";
  return `<button type="button" class="wg wg-card wg-simple${size === 1 ? " is-1x" : ""}${pill ? " has-pill" : ""}${logo ? " has-logo" : ""}" lang="${state.lang.id}" aria-label="${logo ? "Thrive. " : ""}${label}">
    <span class="wg-top"><span class="wg-text"><span class="wg-title">${logo ? '<img class="wg-logo" src="assets/thrive-symbol.svg" alt="" />' : ""}${esc(t.title)}</span><span class="wg-sub">${esc(t.line)}</span></span>${end}</span>
    ${n ? `<span class="wg-next"><span class="wg-bar ${n.kind}" aria-hidden="true"></span><span class="wg-when">${esc(n.when)}</span><span class="wg-what">${esc(n.what)}</span></span>` : ""}
  </button>`;
}

/* Every style resizes, 4×1 and 4×2, and lays itself out for the size it's at: at 4×1 only the next best action (one
   line of title, one of subtitle; Gemini-style in a row), at 4×2 everything it has (Up next, Gemini-style's header). */
function cardHTML(look, c, size = state.size) {
  if (look === "simple") return simpleHTML(c);
  const one = size === 1, sz = one ? " is-1x" : "";
  const label = esc(`${c.title}${/[.?!]$/.test(c.title) ? "" : "."} ${plain(withChip(c))}${c.next ? `. ${c.next.when}: ${c.next.title}${c.next.chip ? `, ${c.next.chip}` : ""}` : ""}`);
  if (look === "slim") {
    // (at 4×2 with no Up next the subtitle says what the chip would, so the pill keeps its arrow)
    const end = c.chip && "text" in c.chip && (one || c.next) ? chipHTML(c.chip) : icon("caret-right", "ic-20 wg-caret");
    const row = `${icon(c.icon, "ic-20")}<span class="wg-slim-title">${esc(c.title)}</span>${end}`;
    // 4×2: the same line in its pill, Up next under it
    if (!one) return `<button type="button" class="wg wg-card wg-slim-2${c.next ? "" : " no-next"}" aria-label="${label}"><span class="wg-slim wg-slim-row">${row}</span>${c.next ? nextHTML(c.next) : `<span class="wg-sub wg-slim-more">${emphasis(withChip(c))}</span>`}</button>`; // no Up next: its subtitle, so the card isn't half empty
    return `<button type="button" class="wg wg-card wg-slim" aria-label="${label}">${row}</button>`;
  }
  if (look === "widget") {
    // Only the next best action: no block under it. The tap's word in the shared button, under the words.
    const label = esc(`${c.title}${/[.?!]$/.test(c.title) ? "" : "."} ${plain(withChip(c))}. ${c.action}.`);
    return `<button type="button" class="wg wg-card wg-tall${sz}" aria-label="${label}">
      <span class="wg-tall-top"><img src="assets/thrive-symbol.svg" alt="" /><span class="wg-tall-date">${DATE_LINE.replace(/^\w+ /, "")}</span></span>
      <span class="wg-tall-main">${icon(`${c.icon}-fill`)}<span class="wg-title">${esc(c.title)}</span><span class="wg-sub">${emphasis(withChip(c))}</span></span>
      <span class="wg-btn wg-tall-btn" aria-hidden="true">${esc(c.action)}</span>
    </button>`;
  }
  const lead = look === "icon" ? `<span class="wg-lead">${icon(c.icon)}</span>` : "";
  // The board keeps its chip at the right (else an arrow); the other styles fold a short chip into the subtitle
  const subtitle = look === "board" ? c.subtitle : withChip(c);
  const trailing = look === "board" && c.chip ? chipHTML(c.chip)
    : icon("caret-right", "wg-caret");
  return `<button type="button" class="wg wg-card${sz}" aria-label="${label}">
    <span class="wg-top">${lead}<span class="wg-text"><span class="wg-title">${esc(c.title)}</span><span class="wg-sub">${emphasis(subtitle)}</span></span>${trailing}</span>
    ${c.next && !one ? nextHTML(c.next) : ""}
  </button>`;
}

const ORB = '<img class="wg-orb" src="assets/thrive-guide.svg" alt="" />';
const ORB_STRONG = '<img class="wg-orb" src="assets/thrive-guide-strong.svg" alt="" />'; // the Ask pill's (purple): the stronger logo, so it holds on the tint // Thrive Guide's logo (Figma guideSymbol/primary)
/* 2×1, every style: a tile that fills its two cells. At the left, Thrive Guide's logo over "Ask" (a tap types a
   question); at the right, the talk button at an app icon's size (a tap talks), so voice leads. */
function askHalfHTML() {
  return `<div class="wg wg-ask-tile">
    <button type="button" class="wg-ask-tile-open" aria-label="Ask Thrive Guide">${ORB_STRONG}<span class="wg-ask-tile-word" aria-hidden="true">Ask</span></button>
    <button type="button" class="wg-ask-tile-talk" aria-label="Talk to Thrive Guide">${icon("waveform")}</button>
  </div>`;
}
/* 1×1, every style: voice mode only. One cell is too small to type into, so the whole tile is the talk button:
   Thrive Guide's logo where an app's icon would be, so it says whose it is, with the talk button's waveform as a badge
   at its corner, so it says what a tap does; the word under it, like an app's name. */
function askVoiceHTML() {
  return `<button type="button" class="wg wg-voice" aria-label="Talk to Thrive Guide">
    <span class="wg-voice-btn" aria-hidden="true"><img src="assets/thrive-guide-strong.svg" alt="" /><span class="wg-voice-badge">${icon("waveform")}</span></span><span class="wg-voice-word" aria-hidden="true">Talk</span>
  </button>`;
}
function askHTML(bar) {
  if (state.askSize.id === "1x1") return askVoiceHTML();
  if (state.askSize.id === "2x1") return askHalfHTML();
  if (bar.voice === "buttons" || state.askSize.rows === 2) return askButtonsHTML(bar, state.askSize);
  if (bar.voice === "talk") {
    return `<div class="wg wg-ask">
      <button type="button" class="wg-ask-open" aria-label="Talk to Thrive Guide">${ORB}<span class="wg-talk-words">Tap to talk</span>${icon("waveform", "wg-talk-wave")}</button>
      <span class="wg-divider" aria-hidden="true"></span>
      <button type="button" class="wg-talk" aria-label="Type a question">${icon("keyboard", "wg-keyboard")}</button>
    </div>`;
  }
  const end = bar.voice === "pill" ? `${icon("waveform", "ic-20")}<span>Talk</span>` : icon("waveform");
  return `<div class="wg wg-ask${bar.orb ? "" : " no-orb"}">
    <button type="button" class="wg-ask-open" aria-label="Ask me anything">${bar.orb ? ORB : ""}<span class="wg-turning" aria-hidden="true"><span>${esc(ASKS[turnAt])}</span></span></button>
    <button type="button" class="wg-talk${bar.voice === "filled" ? " filled" : bar.voice === "pill" ? " pill" : ""}" aria-label="Talk to Thrive Guide">${end}</button>
  </div>`;
}

function askButtonsHTML(bar, size) {
  const turning = (bar.words ?? "turning") === "turning" && size.id !== "2x2"; // the bar styles keep their turning prompts when bigger
  const words = turning ? `<span class="wg-turning" aria-hidden="true"><span>${esc(ASKS[turnAt])}</span></span>` : '<span class="wg-ab-word" aria-hidden="true">Ask</span>';
  const btn = (b, cls) => `<button type="button" class="${cls}" aria-label="${b.label}">${icon(b.icon)}</button>`;
  const two = ASK_BUTTONS.filter((b) => b.id === "say" || b.id === "talk");
  if (size.rows === 1) {
    return `<div class="wg wg-ask wg-ab-bar">
      <button type="button" class="wg-ask-open" aria-label="Ask Thrive Guide">${ORB}${words}</button>${two.map((b) => btn(b, "wg-talk")).join("")}
    </div>`;
  }
  return `<div class="wg wg-ab is-${size.id}">
    <button type="button" class="wg-ab-pill" aria-label="Ask Thrive Guide">${size.id === "4x2" ? ORB : ORB_STRONG}${words}</button>
    <span class="wg-ab-row">${(size.cols === 4 ? ASK_BUTTONS : two).map((b) => btn(b, "wg-ab-btn")).join("")}</span>
  </div>`;
}

function appHTML(a) {
  const inner = a.thrive ? '<img class="thrive" src="assets/thrive-symbol.svg" alt="" />'
    : a.glyph ? icon(a.glyph)
    : `<img class="${a.fit ?? ""}" src="${a.src}" alt="" />`;
  const style = a.glyph ? ` style="--tone:${a.tone};--ink:${a.ink}"` : "";
  return `<button type="button" class="app" aria-label="${esc(a.name)}"><span class="icon${a.glyph ? " glyph" : ""}"${style}>${inner}</span><span class="app-name">${esc(a.name)}</span></button>`;
}

const phone = document.getElementById("phone");
const hosts = { card: document.getElementById("cardWidget"), ask: document.getElementById("askWidget") };
const WIDGET_NAMES = { card: "Next best action", ask: "Ask bar" };
for (const [key, host] of Object.entries(hosts)) {
  host.tabIndex = 0;
  host.setAttribute("aria-label", `${WIDGET_NAMES[key]} widget. Touch and hold to change it.`);
}

/* A two-line title has no room for the line under it at 4×1; beside a word button, a line that needs two lines
   shows only at 4×2. At 4×2 a card with a one-line title hugs its words: the launcher's cell stays 4×2 (a widget
   can't change its rows), the card sits at its top and the rest of the cell is see-through. */
function markTitleLines() {
  // The older styles at 4×1: a title that needs two lines gets them, and the subtitle steps aside (as Simple's does)
  const old = hosts.card.querySelector(".wg-card.is-1x:not(.wg-simple)");
  if (old) { const t = old.querySelector(".wg-title"); old.classList.toggle("title-2", t.offsetHeight > parseFloat(getComputedStyle(t).lineHeight) * 1.5); }
  const card = hosts.card.querySelector(".wg-simple");
  if (!card) return;
  card.classList.toggle("title-2", card.querySelector(".wg-title").offsetHeight > 40);
  card.classList.toggle("sub-2", card.querySelector(".wg-sub").scrollHeight > 30);
  card.classList.toggle("hug", !card.classList.contains("is-1x") && !card.classList.contains("title-2"));
}
/* The cell: what the launcher gives the widget, whatever the card inside draws */
/* Widgets take whole cells of the launcher's grid: n rows are 87n + 10(n − 1). Every style is 4×1 or 4×2 and fills it. */
const spanH = (rows) => 87 * rows + 10 * (rows - 1);
function setCell() {
  if (state.card.look === "simple") { hosts.card.style.height = `${SIZE_H[state.size]}px`; return; }
  const h = `${SIZE_H[state.size]}px`;
  hosts.card.style.height = h;
  const wg = hosts.card.querySelector(".wg");
  if (wg) wg.style.height = h; // and the card fills them, edge to edge as a widget should
}
/* The Ask widget, and its row: at 2×2 it takes half and four apps fill the rest */
const askRow = document.getElementById("askRow"), askApps = document.getElementById("askApps");
function renderAsk() {
  hosts.ask.innerHTML = askHTML(state.bar);
  hosts.ask.style.height = `${ASK_H[state.askSize.rows]}px`; // its cells; at 4×1 the bar sits in the middle of its row
  const buttons = true, sz = state.askSize; // every style resizes
  hosts.ask.classList.toggle("resizable-ask", buttons);
  hosts.ask.classList.toggle("rs-v", buttons && sz.cols !== 1); // (1×1 has no taller size: no bottom dot)
  hosts.ask.classList.toggle("rs-h", buttons);
  askRow.classList.toggle("is-half", sz.cols === 2); // half the row: apps in the other two columns (two at 2×1, four at 2×2)
  askRow.classList.toggle("is-1col", sz.cols === 1); // one cell: apps in the other three
  askRow.classList.toggle("is-1row", sz.rows === 1);
  askApps.hidden = sz.cols === 4;
}
function render() {
  hosts.card.innerHTML = cardHTML(state.card.look, state.show);
  hosts.card.classList.toggle("resizable", true); // every style
  hosts.card.classList.toggle("jumps", state.card.look !== "simple"); // the older styles jump between sizes as the frame passes halfway
  markTitleLines();
  setCell();
  renderAsk();
  renderNow();
}
document.getElementById("appRow").innerHTML = APP_ROW.map(appHTML).join("");
document.getElementById("dock").innerHTML = DOCK.map((a) => appHTML(a).replace(/<span class="app-name">.*?<\/span>/, "")).join("");
document.getElementById("appGrid").innerHTML = PAGE_2.map(appHTML).join("");
document.getElementById("askApps").innerHTML = ["MyHumana", "CenterWell", "Calendar", "Contacts"].map((n) => appHTML(PAGE_2.find((a) => a.name === n))).join("");

/* The Ask bar's words turn in place, a soft fade each time (the board's), as an AdapterViewFlipper would */
const TURN_MS = 3200;
let turnAt = 0;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
setInterval(() => {
  const span = hosts.ask.querySelector(".wg-turning span");
  if (!span || reduced.matches || document.hidden) return;
  span.classList.add("out");
  setTimeout(() => {
    turnAt = (turnAt + 1) % ASKS.length;
    span.textContent = ASKS[turnAt];
    span.classList.remove("out");
    span.classList.add("in");
    void span.offsetWidth;
    span.classList.remove("in");
  }, 250);
}, TURN_MS);

/* ---------- Toast (Android's) ---------- */
const toast = document.getElementById("toast");
let toastTimer = 0;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------- Pages: swipe sideways, or tap the dots ---------- */
const pager = document.getElementById("pager");
const pages = document.getElementById("pages");
const dots = [...document.querySelectorAll("#dots button")];
const PAGE_COUNT = 2;
let page = 0;
function goTo(n) {
  page = Math.max(0, Math.min(PAGE_COUNT - 1, n));
  phone.style.setProperty("--page", page); // on the phone: the pages and the wallpaper's pan both follow it
  pages.style.setProperty("--drag", "0px");
  dots.forEach((d, i) => d.setAttribute("aria-selected", String(i === page)));
  document.querySelectorAll(".page").forEach((p, i) => p.toggleAttribute("inert", i !== page));
}
dots.forEach((d, i) => d.addEventListener("click", () => goTo(i)));
const phoneScale = () => phone.getBoundingClientRect().width / 360;

let swipe = null;      // { id, x, y, t, dragging }
let suppressClick = false;
pager.addEventListener("pointerdown", (e) => {
  if (e.button !== 0 || popupOpen()) return;
  swipe = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), dragging: false };
});
pager.addEventListener("pointermove", (e) => {
  if (!swipe || e.pointerId !== swipe.id) return;
  if (popupOpen()) { swipe = null; return; }
  const s = phoneScale();
  const dx = (e.clientX - swipe.x) / s, dy = (e.clientY - swipe.y) / s;
  if (!swipe.dragging) {
    if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
    swipe.dragging = true;
    cancelPress();
    pager.setPointerCapture(e.pointerId);
    pages.classList.add("is-dragging");
  }
  // Past the first or last page it gives a little, then stops
  const atEdge = (page === 0 && dx > 0) || (page === PAGE_COUNT - 1 && dx < 0);
  pages.style.setProperty("--drag", `${atEdge ? dx * 0.25 : dx}px`);
});
function endSwipe(e) {
  if (!swipe || e.pointerId !== swipe.id) return;
  if (swipe.dragging) {
    const s = phoneScale();
    const dx = (e.clientX - swipe.x) / s;
    const v = dx / Math.max(1, performance.now() - swipe.t); // px per ms
    pages.classList.remove("is-dragging");
    goTo(dx < -70 || v < -0.4 ? page + 1 : dx > 70 || v > 0.4 ? page - 1 : page);
    suppressClick = true;
    setTimeout(() => (suppressClick = false), 0);
  }
  swipe = null;
}
pager.addEventListener("pointerup", endSwipe);
pager.addEventListener("pointercancel", endSwipe);
pager.addEventListener("click", (e) => { if (suppressClick) { e.preventDefault(); e.stopPropagation(); } }, true);
document.addEventListener("keydown", (e) => {
  if (popupOpen() || e.target.closest?.("input, textarea")) return;
  if (e.key === "ArrowRight") goTo(page + 1);
  if (e.key === "ArrowLeft") goTo(page - 1);
});

/* ---------- Touch & hold a widget: the launcher's popup with its states ---------- */
const HOLD_MS = 450;
const scrim = document.getElementById("lpScrim");
const popup = document.getElementById("lpPopup");
let press = null;      // { host, timer, x, y }
let heldKey = null;
let hintsShown = 0;
const popupOpen = () => heldKey !== null; // held: the frame is up (the popup goes while the frame is dragged)

function cancelPress() {
  if (!press) return;
  clearTimeout(press.timer);
  press.host.classList.remove("is-pressing");
  press = null;
}
for (const [key, host] of Object.entries(hosts)) {
  host.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || popupOpen()) return;
    cancelPress();
    host.classList.add("is-pressing");
    press = { host, x: e.clientX, y: e.clientY, timer: setTimeout(() => { cancelPress(); openPopup(key); suppressClick = true; }, HOLD_MS) };
  });
  host.addEventListener("pointermove", (e) => {
    if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 8 * phoneScale()) cancelPress();
  });
  host.addEventListener("pointerup", () => { cancelPress(); setTimeout(() => (suppressClick = false), 0); });
  host.addEventListener("pointercancel", cancelPress);
  host.addEventListener("pointerleave", cancelPress);
  host.addEventListener("contextmenu", (e) => { e.preventDefault(); cancelPress(); openPopup(key); });
  // A plain tap: the widget would open Thrive; here it says how to change it
  host.addEventListener("click", (e) => {
    if (suppressClick || !e.target.closest("button")) return;
    if (hintsShown++ < 3) showToast("Touch & hold to change this widget");
  });
  host.addEventListener("keydown", (e) => {
    if (e.target !== host) return;
    if (e.key === "Enter" || e.key === " " || e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) { e.preventDefault(); openPopup(key); }
  });
}

/* A chip's words: a card's name without its day ("Mon · check-in" → "Check-in"), so they fit a few to a row */
const chipName = (v) => { const n = v.name.split(" · ").pop(); return n[0].toUpperCase() + n.slice(1); };
function chipsHTML(group, list, chosen) {
  return `<div class="lp-chips" role="radiogroup" aria-label="${esc(group.label)}">${list.map((v) =>
    `<button type="button" class="lp-chip" role="radio" aria-checked="${v === chosen}" data-group="${group.key}" data-id="${v.id}">${esc(chipName(v))}</button>`).join("")}</div>`;
}
function popupHTML(key) {
  if (key === "card") {
    return `<div class="lp-head"><img src="assets/thrive-symbol.svg" alt="" /><span class="lp-title" id="lpTitle">Next best action</span><span class="lp-hint">Thrive</span></div>
      <div class="lp-group"><span class="lp-label">Style</span>${chipsHTML({ key: "card", label: "Style" }, CARD_STYLES, state.card)}<p class="lp-summary">${esc(state.card.summary)}</p></div>
      <div class="lp-group"><span class="lp-label">Card shows</span>${chipsHTML({ key: "show", label: "Card shows" }, CONTENTS, state.show)}<p class="lp-summary">${esc(state.show.name.split(" · ")[0])}: “${esc(state.card.look === "simple" ? SIMPLE[state.show.id][state.lang.id].title : state.show.title)}”</p></div>
      <div class="lp-group"><span class="lp-label">Thrive logo</span>${chipsHTML({ key: "logo", label: "Thrive logo" }, LOGOS, state.logo)}<p class="lp-summary">${state.card.look === "simple" ? "Before the title, at 4×2. 4×1 has no room for it." : "Only the Simple styles have it; Gemini-style always shows it."}</p></div>
      <div class="lp-group"><span class="lp-label">Language</span>${chipsHTML({ key: "lang", label: "Language" }, LANGS, state.lang)}${state.card.look === "simple" ? "" : '<p class="lp-summary">Only the Simple styles are in Spanish so far.</p>'}</div>`;
  }
  return `<div class="lp-head"><img src="assets/thrive-symbol.svg" alt="" /><span class="lp-title" id="lpTitle">Ask bar</span><span class="lp-hint">Thrive</span></div>
    <div class="lp-group"><span class="lp-label">Style</span>${chipsHTML({ key: "bar", label: "Style" }, BAR_STYLES, state.bar)}<p class="lp-summary">${esc(state.bar.summary)}</p></div>
    ${true ? `<div class="lp-group"><span class="lp-label">Size</span>${chipsHTML({ key: "asksize", label: "Size" }, ASK_SIZES, state.askSize)}<p class="lp-summary">Or drag the frame’s dots: the bottom one for 1 or 2 rows, the side one for 4, 2 or 1 wide (1×1 is voice only), the corner both.</p></div>` : ""}`;
}

/* Under the widget when there's room, else over it; in the phone's own (unscaled) pixels */
function placePopup() {
  if (!heldKey) return;
  const s = phoneScale();
  const pr = phone.getBoundingClientRect(), hr = hosts[heldKey].getBoundingClientRect();
  const top = (hr.top - pr.top) / s, bottom = (hr.bottom - pr.top) / s;
  popup.style.removeProperty("--max-h");
  const h = popup.offsetHeight, H = phone.offsetHeight, gap = 16, edge = 12;
  let y, origin = "top center";
  if (bottom + gap + h <= H - edge) y = bottom + gap;
  else if (top - gap - h >= edge) { y = top - gap - h; origin = "bottom center"; }
  // Neither fits: under the widget all the same (never over it), scrolling in the room left
  else { y = bottom + gap; popup.style.setProperty("--max-h", `${H - edge - y}px`); }
  popup.style.setProperty("--top", `${y}px`);
  popup.style.setProperty("--origin", origin);
}

let returnFocus = null;
function openPopup(key) {
  if (page !== 0) goTo(0);
  heldKey = key;
  returnFocus = hosts[key];
  navigator.vibrate?.(10);
  hosts[key].classList.add("is-held");
  popup.innerHTML = popupHTML(key);
  scrim.hidden = false;
  popup.hidden = false;
  placePopup();
  placeDots();
  popup.querySelector('[aria-checked="true"]')?.focus({ preventScroll: true });
}
function closePopup() {
  if (!popupOpen() || resize || askRs) return;
  popup.hidden = true;
  scrim.hidden = true;
  hosts[heldKey]?.classList.remove("is-held");
  heldKey = null;
  placeDots();
  returnFocus?.focus({ preventScroll: true });
}
scrim.addEventListener("pointerdown", (e) => { e.preventDefault(); closePopup(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePopup();
  // Keyboard: with the card held, up and down arrows pick its size
  if (heldKey === "card" && hosts.card.classList.contains("resizable") && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
    e.preventDefault();
    const size = e.key === "ArrowUp" ? 1 : 2;
    if (size !== state.size) { state.size = size; saveToLink(); render(); placePopup(); placeDots(); }
  }
  // With the Ask widget held (a Buttons style): up 4×1, down 4×2, left 2×2, right 4 wide again
  if (heldKey === "ask" && e.key.startsWith("Arrow")) {
    const { cols, rows } = state.askSize, narrower = { 4: 2, 2: 1, 1: 1 }[cols], wider = { 1: 2, 2: 4, 4: 4 }[cols];
    const to = { ArrowUp: askId(cols, 1), ArrowDown: askId(cols, 2), ArrowLeft: askId(narrower, rows), ArrowRight: askId(wider, rows) }[e.key];
    if (to && to !== state.askSize.id) { e.preventDefault(); state.askSize = byId(ASK_SIZES, to); saveToLink(); renderAsk(); renderNow(); placePopup(); placeDots(); }
  }
});

/* ---------- Resize the Simple card: drag the frame's top or bottom dot ----------
   As a launcher's frame: the card follows the finger, then settles on whole rows, 4×2 (Up next) or 4×1 (only the
   next best action). The bottom dot shrinks and grows it; the top dot only shrinks it, since the clock's row above
   is taken. The popup goes while dragging, as the launcher's does; the frame stays till a tap outside. */
const SIZE_H = { 1: 87, 2: 184 }; // one and two of the launcher's rows
let resize = null; // { id, edge, y0, h0, h, card, dot }
const rsDots = [document.getElementById("rsTop"), document.getElementById("rsBottom")];
/* The dots' targets sit on the frame's drawn dots, 5px outside the frame's top (the card's top) and the cell's bottom */
/* In the Prototypes app: keep Android's back gesture off the shown dots (the side and corner ones sit by the screen's
   edge, where a drag would otherwise leave the app), as a launcher does for its resize frame */
let excluded = "[]";
function excludeGestures() {
  if (!window.ThriveViewer) return;
  const rects = [...document.querySelectorAll(".rs-dot")].filter((d) => !d.hidden).map((d) => {
    const r = d.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height };
  });
  const json = JSON.stringify(rects);
  if (json !== excluded) { excluded = json; window.ThriveViewer.exclude(json); }
}
function placeDots() {
  placeAskDots();
  const show = heldKey === "card" && hosts.card.classList.contains("resizable");
  rsDots.forEach((d) => (d.hidden = !show));
  if (!show) return;
  const s = phoneScale(), pr = phone.getBoundingClientRect(), cr = hosts.card.querySelector(".wg").getBoundingClientRect(), hr = hosts.card.getBoundingClientRect();
  const x = (cr.left + cr.width / 2 - pr.left) / s;
  rsDots[0].style.setProperty("--x", `${x}px`); rsDots[0].style.setProperty("--y", `${(cr.top - pr.top) / s - 5}px`);
  const fb = parseFloat(hosts.card.style.getPropertyValue("--fb")) || 0;
  rsDots[1].style.setProperty("--x", `${x}px`); rsDots[1].style.setProperty("--y", `${(hr.bottom - pr.top) / s + fb + 5}px`);
  rsDots[0].hidden = hosts.card.classList.contains("jumps"); // the older styles: the bottom dot only
}
/* h runs from 4×1 (87) to the card's full 4×2 height (184, or less when it hugs a one-line title). A bottom drag
   takes the cell (and the Ask bar under it) along in step; a top drag keeps the cell and lets the card's top go. */
function setLive(r, h) {
  const t = Math.max(0, Math.min(1, (h - SIZE_H[1]) / (r.full - SIZE_H[1])));
  r.card.style.height = `${h}px`;
  r.card.style.setProperty("--t", t.toFixed(3));
  if (r.edge === "top") hosts.card.style.setProperty("--ft", `${r.h0 - h}px`);
  else hosts.card.style.height = `${h <= r.full ? SIZE_H[1] + t * (SIZE_H[2] - SIZE_H[1]) : SIZE_H[2] + (h - r.full)}px`;
  placeDots();
}
function startResize(e, edge) {
  if (resize) return;
  popup.hidden = true;
  try { e.currentTarget.setPointerCapture(e.pointerId); } catch {} // (a pointer the page didn't see go down can't be captured)
  // The older styles: the frame follows the finger and the card jumps to the other size as it passes halfway
  if (state.card.look !== "simple") {
    resize = { id: e.pointerId, edge: "bottom", y0: e.clientY, h0: SIZE_H[state.size], h: SIZE_H[state.size], jump: true };
    navigator.vibrate?.(5);
    return;
  }
  hosts.card.innerHTML = simpleHTML(state.show, 2); // the whole card, so Up next can fade in as it grows
  markTitleLines();
  const card = hosts.card.querySelector(".wg-simple");
  const full = card.getBoundingClientRect().height / phoneScale(); // its 4×2 height: 184, or less when it hugs
  const h0 = state.size === 2 ? full : SIZE_H[1];
  card.classList.add("is-resizing");
  if (edge === "top") hosts.card.classList.add("from-top");
  resize = { id: e.pointerId, edge, y0: e.clientY, h0, h: h0, card, full };
  setLive(resize, h0);
  navigator.vibrate?.(5);
}
function moveResize(e) {
  if (!resize || e.pointerId !== resize.id) return;
  const dy = (e.clientY - resize.y0) / phoneScale();
  if (resize.jump) {
    const give = (v, lo, hi) => (v > hi ? hi + Math.min(12, (v - hi) * 0.2) : v < lo ? lo - Math.min(12, (lo - v) * 0.2) : v);
    const h = give(resize.h0 + dy, SIZE_H[1], SIZE_H[2]);
    resize.h = h;
    const size = h > (SIZE_H[1] + SIZE_H[2]) / 2 ? 2 : 1;
    if (size !== state.size) { state.size = size; render(); navigator.vibrate?.(8); }
    hosts.card.style.setProperty("--fb", `${h - SIZE_H[size]}px`);
    placeDots();
    return;
  }
  let h = resize.edge === "bottom" ? resize.h0 + dy : resize.h0 - dy;
  const max = resize.edge === "top" ? resize.h0 : resize.full, min = SIZE_H[1];
  // Past a size it gives a little, then stops
  if (h > max) h = max + Math.min(12, (h - max) * 0.2);
  if (h < min) h = min - Math.min(12, (min - h) * 0.2);
  resize.h = h;
  setLive(resize, h);
}
/* ---------- Resize the Ask widget (its Buttons styles): the bottom dot, 4×1 and 4×2; the side dot, 4×2 and 2×2 ----------
   As a launcher's: the frame follows the finger and the widget jumps to the next size as the frame passes halfway. */
/* The bottom and side dots, and the frame's bottom-right corner (no dot drawn, a target all the same): it drags both ways,
   so one drag goes 4×1 to 2×2 */
const askDots = { bottom: document.getElementById("rsAskBottom"), side: document.getElementById("rsAskSide"), corner: document.getElementById("rsAskCorner") };
const ASK_H = { 1: 87, 2: 184 }, ASK_W = { 1: 72, 2: 157, 4: 327 }; // whole cells
// The width a drag has reached picks 1, 2 or 4 columns, each taking over at the midpoint; 1 wide is only 1 tall
const askCols = (w) => (w < (ASK_W[1] + ASK_W[2]) / 2 ? 1 : w < (ASK_W[2] + ASK_W[4]) / 2 ? 2 : 4);
const askId = (cols, rows) => (cols === 1 ? "1x1" : `${cols}x${rows}`);
let askRs = null; // { id, edge, x0, y0, w0, h0 }
function placeAskDots() {
  requestAnimationFrame(excludeGestures); // after every dot is placed (placeDots calls this first)
  const on = heldKey === "ask" && hosts.ask.classList.contains("resizable-ask");
  askDots.bottom.hidden = !on || state.askSize.cols === 1; // 1×1 has no taller size: widen it first
  askDots.side.hidden = !on;
  askDots.corner.hidden = !on;
  if (!on) return;
  const s = phoneScale(), pr = phone.getBoundingClientRect(), hr = hosts.ask.getBoundingClientRect();
  const fb = parseFloat(hosts.ask.style.getPropertyValue("--fb")) || 0, fr = parseFloat(hosts.ask.style.getPropertyValue("--fr")) || 0;
  const l = (hr.left - pr.left) / s, t = (hr.top - pr.top) / s, w = hr.width / s, h = hr.height / s;
  askDots.bottom.style.setProperty("--x", `${l + (w + fr) / 2}px`); askDots.bottom.style.setProperty("--y", `${t + h + fb + 5}px`);
  askDots.side.style.setProperty("--x", `${l + w + fr + 5}px`); askDots.side.style.setProperty("--y", `${t + (h + fb) / 2}px`);
  askDots.corner.style.setProperty("--x", `${l + w + fr - 4}px`); askDots.corner.style.setProperty("--y", `${t + h + fb - 4}px`);
}
function askStart(e, edge) {
  if (askRs || resize) return;
  popup.hidden = true;
  try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
  askRs = { id: e.pointerId, edge, x0: e.clientX, y0: e.clientY, w0: hosts.ask.offsetWidth, h0: hosts.ask.offsetHeight };
  navigator.vibrate?.(5);
}
function askMove(e) {
  if (!askRs || e.pointerId !== askRs.id) return;
  const s = phoneScale(), give = (v, lo, hi) => (v > hi ? hi + Math.min(12, (v - hi) * 0.2) : v < lo ? lo - Math.min(12, (lo - v) * 0.2) : v);
  let next = state.askSize;
  if (askRs.edge === "bottom") {
    const h = give(askRs.h0 + (e.clientY - askRs.y0) / s, ASK_H[1], ASK_H[2]);
    next = byId(ASK_SIZES, `${state.askSize.cols}x${h > (ASK_H[1] + ASK_H[2]) / 2 ? 2 : 1}`);
    if (next !== state.askSize) { state.askSize = next; renderAsk(); navigator.vibrate?.(8); }
    hosts.ask.style.setProperty("--fb", `${h - hosts.ask.offsetHeight}px`);
  } else if (askRs.edge === "corner") {
    // Both ways: the width picks 4 or 2 wide, the height 1 or 2 tall
    const w = give(askRs.w0 + (e.clientX - askRs.x0) / s, ASK_W[1], ASK_W[4]);
    const cols = askCols(w);
    const h = give(askRs.h0 + (e.clientY - askRs.y0) / s, ASK_H[1], cols === 1 ? ASK_H[1] : ASK_H[2]);
    const rows = h > (ASK_H[1] + ASK_H[2]) / 2 ? 2 : 1;
    next = byId(ASK_SIZES, askId(cols, rows));
    if (next !== state.askSize) { state.askSize = next; renderAsk(); navigator.vibrate?.(8); }
    hosts.ask.style.setProperty("--fr", `${w - hosts.ask.offsetWidth}px`);
    hosts.ask.style.setProperty("--fb", `${h - hosts.ask.offsetHeight}px`);
  } else {
    const w = give(askRs.w0 + (e.clientX - askRs.x0) / s, ASK_W[1], ASK_W[4]);
    next = byId(ASK_SIZES, askId(askCols(w), state.askSize.rows));
    if (next !== state.askSize) { state.askSize = next; renderAsk(); navigator.vibrate?.(8); }
    hosts.ask.style.setProperty("--fr", `${w - hosts.ask.offsetWidth}px`);
  }
  placeAskDots();
}
function askEnd(e) {
  if (!askRs || e.pointerId !== askRs.id) return;
  askRs = null;
  hosts.ask.classList.add("is-snapping");
  hosts.ask.style.removeProperty("--fb"); hosts.ask.style.removeProperty("--fr");
  setTimeout(() => hosts.ask.classList.remove("is-snapping"), 220);
  saveToLink(); renderNow(); placeAskDots();
}
for (const dot of Object.values(askDots)) {
  dot.addEventListener("pointerdown", (e) => { e.preventDefault(); askStart(e, dot.dataset.edge); });
  dot.addEventListener("pointermove", askMove);
  dot.addEventListener("pointerup", askEnd);
  dot.addEventListener("pointercancel", askEnd);
  dot.addEventListener("click", (e) => e.preventDefault());
}

/* Slide things from where they were to where a change puts them */
function flip(els, change) {
  const before = els.map((el) => el.getBoundingClientRect().top);
  change();
  const s = phoneScale();
  els.forEach((el, i) => {
    const d = (before[i] - el.getBoundingClientRect().top) / s;
    if (Math.abs(d) < 0.5) return;
    el.style.transition = "none";
    el.style.translate = `0 ${d}px`;
    el.getBoundingClientRect();
    el.style.transition = "translate 240ms var(--ease)";
    el.style.translate = "0 0";
    setTimeout(() => { el.style.transition = ""; el.style.translate = ""; }, 260);
  });
}
function endResize(e) {
  if (!resize || e.pointerId !== resize.id) return;
  const r = resize;
  resize = null;
  if (r.jump) {
    hosts.card.classList.add("is-snapping");
    hosts.card.style.removeProperty("--fb");
    setTimeout(() => hosts.card.classList.remove("is-snapping"), 220);
    saveToLink(); renderNow(); placeDots();
    return;
  }
  const size = r.h > (SIZE_H[1] + r.full) / 2 ? 2 : 1;
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    const apply = () => {
      hosts.card.style.removeProperty("--ft");
      hosts.card.classList.remove("is-settling");
      hosts.card.classList.remove("from-top");
      state.size = size;
      saveToLink();
      render();
      placeDots();
    };
    // From the top, the card had kept its row: now it and the Ask bar move up together
    if (r.edge === "top") flip([hosts.card, hosts.ask], apply); else apply();
  };
  r.card.classList.add("is-settling");
  hosts.card.classList.add("is-settling");
  const to = size === 2 ? r.full : SIZE_H[1];
  setLive(r, to);
  if (Math.abs(r.h - to) < 1) finish();
  else { r.card.addEventListener("transitionend", (ev) => { if (ev.propertyName === "height") finish(); }); setTimeout(finish, 260); }
  if (size !== state.size) navigator.vibrate?.(8);
}
for (const dot of rsDots) {
  dot.addEventListener("pointerdown", (e) => { e.preventDefault(); startResize(e, dot.dataset.edge); });
  dot.addEventListener("pointermove", moveResize);
  dot.addEventListener("pointerup", endResize);
  dot.addEventListener("pointercancel", endResize);
  dot.addEventListener("click", (e) => e.preventDefault());
}
popup.addEventListener("click", (e) => {
  const chip = e.target.closest(".lp-chip");
  if (!chip) return;
  const { group, id } = chip.dataset;
  if (group === "card") state.card = byId(CARD_STYLES, id);
  if (group === "show") state.show = byId(CONTENTS, id);
  if (group === "bar") {
    state.bar = byId(BAR_STYLES, id);
    if (state.bar.voice === "buttons" && state.askSize.rows === 1) state.askSize = byId(ASK_SIZES, "4x2"); // show the buttons
  }
  if (group === "lang") state.lang = byId(LANGS, id);
  if (group === "logo") state.logo = byId(LOGOS, id);
  if (group === "asksize") state.askSize = byId(ASK_SIZES, id);
  saveToLink();
  render();
  // Keep it open to try another; redraw its picks and move it if the widget changed height
  const scroll = popup.scrollTop;
  popup.innerHTML = popupHTML(heldKey);
  popup.scrollTop = scroll;
  popup.querySelector(`.lp-chip[data-group="${group}"][data-id="${id}"]`)?.focus({ preventScroll: true });
  placePopup();
  placeDots();
});

/* ---------- The notes: what's showing, and back to the defaults ---------- */
function renderNow() {
  document.getElementById("nowList").innerHTML = `
    <dt>Card style</dt><dd>${esc(state.card.name)}</dd>
    <dt>Card shows</dt><dd>${esc(state.show.name)}</dd>
    <dt>Language</dt><dd>${esc(state.lang.name)}</dd>
    <dt>Thrive logo</dt><dd>${state.card.look !== "simple" ? "Only on the Simple styles" : state.logo.id === "show" ? (state.size === 2 ? "Shown, before the title" : "Shown at 4×2 (not at 4×1)") : "Hidden"}</dd>
    <dt>Card size</dt><dd>${state.card.look !== "simple" ? "4×2 (only the Simple styles resize)" : state.size === 1 ? "4×1, only the next best action" : "4×2, with Up next"}</dd>
    <dt>Ask bar</dt><dd>${esc(state.bar.name)}</dd>
    <dt>Ask size</dt><dd>${{ "4x1": "4×1, just the bar", "4x2": "4×2, the pill and four buttons", "2x2": "2×2, half the row", "2x1": "2×1, Ask and a big talk button", "1x1": "1×1, voice only" }[state.askSize.id]}</dd>`;
}
document.getElementById("resetStates").addEventListener("click", () => {
  closePopup();
  Object.assign(state, { card: CARD_STYLES[0], show: CONTENTS[0], bar: BAR_STYLES[0], lang: LANGS[0], logo: LOGOS[0], askSize: ASK_SIZES[0], size: 2 });
  saveToLink();
  render();
});

/* ---------- Fit the phone to the window (as the other prototypes) ---------- */
const NOTES_MIN = 300;
const FULL_MIN_H = 560;
const notesPanel = document.querySelector(".notes");
function fitDevice() {
  const root = document.documentElement;
  if (root.classList.contains("full")) {
    root.classList.remove("stacked");
    let s = innerWidth / 360;
    let h = innerHeight / s;
    if (h < FULL_MIN_H) { s = innerHeight / 800; h = 800; }
    root.style.setProperty("--s", s.toFixed(4));
    root.style.setProperty("--ph", `${h.toFixed(2)}px`);
  } else {
    root.style.removeProperty("--ph");
    const sideScale = Math.min(1, (innerHeight - 48) / 800);
    if (innerWidth - 48 - 40 - 360 * sideScale >= NOTES_MIN) {
      root.classList.remove("stacked");
      root.style.setProperty("--s", sideScale.toFixed(4));
    } else {
      root.classList.add("stacked");
      root.style.setProperty("--s", Math.min(1, (innerWidth - 32) / 360).toFixed(4));
    }
  }
  placePopup();
  placeDots();
}
addEventListener("resize", () => requestAnimationFrame(fitDevice));

/* The mobile view (?full, on the states picked now), and Copy link (mobile-view-share.js) */
const linkWith = (full) => {
  const url = new URL(location.href);
  url.searchParams.delete("full");
  if (full) url.searchParams.set("full", "");
  return url.href.replace(/([?&])full=(&|$)/, "$1full$2");
};
document.getElementById("openMobileView").addEventListener("click", () => window.open(linkWith(true), "_blank", "noopener"));
document.getElementById("shareMobileView").addEventListener("click", () => window.shareMobileView?.({ mobile: linkWith(true), project: linkWith(false) }));

render();
document.fonts?.ready.then(markTitleLines); // the title's lines, once its font is in
goTo(0);
fitDevice();
