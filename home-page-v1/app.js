/* Home page v1 on Android: the studio sketch (tht-demo-studio src/prototypes/home-page-v1) on a Pixel home screen.
   Page 1 holds the sketch's two Thrive widgets, both "Page 1 now"; page 2 her other apps. Touch & hold a widget (or
   right-click it) for the launcher's popup with the states the sketch offers: the card's style and what it shows, the
   Ask bar's style. The picks go in the link (?card=&show=&bar=, the sketch's own ids), so a link opens on the same look. */

/* ---------- The sketch's data (data.ts and versions.tsx, 12/17) ---------- */
const DATE_LINE = "Mon Jun 7";

const CONTENTS = [
  { id: "checkin", name: "Mon · check-in", title: "How are you doing today?", subtitle: "Quick check-in", chip: { text: "2 min" }, action: "Start", icon: "smiley" },
  { id: "susan", name: "Mon · Susan will call", title: "Susan will call you tomorrow", subtitle: "**Tuesday** morning", chip: { initial: "S", label: "Susan" }, next: { when: "Today", title: "Check-in done", kind: "done" }, action: "Details", icon: "phone" },
  { id: "er", name: "Tue · back from the ER", title: "Back home from the ER?", subtitle: "Let’s go over your next steps", next: { when: "Today", title: "ER visit, Riverside Hospital", kind: "visit" }, action: "Talk", icon: "hospital" },
  { id: "pickup", name: "Tue · pick up medicine", title: "Pick up your new medicine", subtitle: "CenterWell · ready at **4 PM**", chip: { text: "$0" }, next: { when: "Fri", title: "Dr. Lee follow-up", kind: "visit", chip: "10 AM" }, action: "Directions", icon: "pill" },
  { id: "drLee", name: "Wed · Dr. Lee on Friday", title: "Dr. Lee on Friday, 10 AM", subtitle: "Your follow-up after the ER", chip: { initial: "L", label: "Dr. Lee" }, next: { when: "Tue", title: "Recovery plan saved", kind: "done" }, action: "Details", icon: "stethoscope" },
  { id: "groceries", name: "Wed · groceries today", title: "Groceries arrive today", subtitle: "Between **6 and 8 PM**", next: { when: "Fri", title: "Dr. Lee follow-up", kind: "visit", chip: "10 AM" }, action: "Track", icon: "van" },
  { id: "kidney", name: "Close · kidney check", title: "Your kidney check is next", subtitle: "Add it to **Friday** with Dr. Lee?", next: { when: "Today", title: "Groceries arrive", kind: "care", chip: "6–8 PM" }, action: "Add it", icon: "calendar-check" },
];

const CARD_STYLES = [
  { id: "now", name: "Page 1 now", look: "board", summary: "The board’s card: title, subtitle, its chip at the right." },
  { id: "start", name: "Start button", look: "start", summary: "A blue button saying what it does (Start, Talk, Add it…)." },
  { id: "caret", name: "Caret", look: "caret", summary: "Just the words and an arrow at the right." },
  { id: "icon", name: "Icon and arrow", look: "icon", summary: "A soft icon at the left, an arrow at the right." },
  { id: "slim", name: "Slim", look: "slim", summary: "One line in a pill the bar’s shape, so the bar leads." },
  { id: "widget", name: "Gemini-style", look: "widget", summary: "Gemini’s widget shape: logo and date on top, an icon and the words centred." },
];

const BAR_STYLES = [
  { id: "now", name: "Page 1 now", voice: "board", orb: true, summary: "The board’s bar: orb, turning prompts, a bare waveform." },
  { id: "filled", name: "Filled voice", voice: "filled", orb: true, summary: "The waveform white in a solid brand-blue circle." },
  { id: "no-orb", name: "No orb", voice: "board", orb: false, summary: "Page 1 now without the orb: words, then the waveform." },
  { id: "pill", name: "Talk pill", voice: "pill", orb: true, summary: "A brand-blue pill: the waveform and the word “Talk”." },
  { id: "talk", name: "Tap to talk", voice: "talk", orb: true, summary: "Tapping the bar starts talking; a keyboard at its end to type." },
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
  { name: "Thrive Mobile", src: EMU("thrive") },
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
  card: byId(CARD_STYLES, params.get("card")),
  show: byId(CONTENTS, params.get("show")),
  bar: byId(BAR_STYLES, params.get("bar") ?? params.get("version")),
};
function saveToLink() {
  const url = new URL(location.href);
  for (const [key, v, def] of [["card", state.card, CARD_STYLES[0]], ["show", state.show, CONTENTS[0]], ["bar", state.bar, BAR_STYLES[0]]]) {
    if (v === def) url.searchParams.delete(key); else url.searchParams.set(key, v.id);
  }
  url.searchParams.delete("version");
  history.replaceState(null, "", url);
}

/* ---------- Rendering ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const icon = (name, cls = "") => `<span class="ic ${cls}" style="--i:url(assets/icons/${name}.svg)" aria-hidden="true"></span>`;
/* A subtitle with its **marked** words in navy, the rest grey (the board's Emphasis) */
const emphasis = (text) => esc(text).replace(/\*\*(.+?)\*\*/g, '<b class="em">$1</b>');
const plain = (text) => text.replace(/\*\*/g, "");
/* The subtitle with a short chip's words added ("Quick check-in · 2 min"), where the style has no room for the chip */
const withChip = (c) => (c.chip && "text" in c.chip ? `${c.subtitle} · ${c.chip.text}` : c.subtitle);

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

function cardHTML(look, c) {
  const label = esc(`${c.title}${/[.?!]$/.test(c.title) ? "" : "."} ${plain(withChip(c))}${c.next ? `. ${c.next.when}: ${c.next.title}${c.next.chip ? `, ${c.next.chip}` : ""}` : ""}`);
  if (look === "slim") {
    const end = c.chip && "text" in c.chip ? chipHTML(c.chip) : icon("caret-right", "ic-20 wg-caret");
    return `<button type="button" class="wg wg-card wg-slim" aria-label="${label}">${icon(c.icon, "ic-20")}<span class="wg-slim-title">${esc(c.title)}</span>${end}</button>`;
  }
  if (look === "widget") {
    return `<button type="button" class="wg wg-card wg-tall${c.next ? " has-next" : ""}" aria-label="${label}">
      <span class="wg-tall-top"><img src="assets/thrive-symbol.svg" alt="" /><span class="wg-tall-date">${DATE_LINE.replace(/^\w+ /, "")}</span></span>
      <span class="wg-tall-main">${icon(`${c.icon}-fill`)}<span class="wg-title">${esc(c.title)}</span><span class="wg-sub">${emphasis(withChip(c))}</span></span>
      ${c.next ? nextHTML(c.next) : ""}
    </button>`;
  }
  const lead = look === "icon" ? `<span class="wg-lead">${icon(c.icon)}</span>` : "";
  // The board keeps its chip at the right (else an arrow); the other styles fold a short chip into the subtitle
  const subtitle = look === "board" ? c.subtitle : withChip(c);
  const trailing = look === "start" ? `<span class="wg-start" aria-hidden="true">${esc(c.action)}</span>`
    : look === "board" && c.chip ? chipHTML(c.chip)
    : icon("caret-right", "wg-caret");
  return `<button type="button" class="wg wg-card" aria-label="${label}">
    <span class="wg-top">${lead}<span class="wg-text"><span class="wg-title">${esc(c.title)}</span><span class="wg-sub">${emphasis(subtitle)}</span></span>${trailing}</span>
    ${c.next ? nextHTML(c.next) : ""}
  </button>`;
}

const ORB = '<img class="wg-orb" src="assets/orb.png" alt="" />';
function askHTML(bar) {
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

function render() {
  hosts.card.innerHTML = cardHTML(state.card.look, state.show);
  hosts.ask.innerHTML = askHTML(state.bar);
  renderNow();
}
document.getElementById("appRow").innerHTML = APP_ROW.map(appHTML).join("");
document.getElementById("dock").innerHTML = DOCK.map((a) => appHTML(a).replace(/<span class="app-name">.*?<\/span>/, "")).join("");
document.getElementById("appGrid").innerHTML = PAGE_2.map(appHTML).join("");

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
const popupOpen = () => !popup.hidden;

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
      <div class="lp-group"><span class="lp-label">Card shows</span>${chipsHTML({ key: "show", label: "Card shows" }, CONTENTS, state.show)}<p class="lp-summary">${esc(state.show.name.split(" · ")[0])}: “${esc(state.show.title)}”</p></div>`;
  }
  return `<div class="lp-head"><img src="assets/thrive-symbol.svg" alt="" /><span class="lp-title" id="lpTitle">Ask bar</span><span class="lp-hint">Thrive</span></div>
    <div class="lp-group"><span class="lp-label">Style</span>${chipsHTML({ key: "bar", label: "Style" }, BAR_STYLES, state.bar)}<p class="lp-summary">${esc(state.bar.summary)}</p></div>`;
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
  popup.querySelector('[aria-checked="true"]')?.focus({ preventScroll: true });
}
function closePopup() {
  if (!popupOpen()) return;
  popup.hidden = true;
  scrim.hidden = true;
  hosts[heldKey]?.classList.remove("is-held");
  heldKey = null;
  returnFocus?.focus({ preventScroll: true });
}
scrim.addEventListener("pointerdown", (e) => { e.preventDefault(); closePopup(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePopup(); });
popup.addEventListener("click", (e) => {
  const chip = e.target.closest(".lp-chip");
  if (!chip) return;
  const { group, id } = chip.dataset;
  if (group === "card") state.card = byId(CARD_STYLES, id);
  if (group === "show") state.show = byId(CONTENTS, id);
  if (group === "bar") state.bar = byId(BAR_STYLES, id);
  saveToLink();
  render();
  // Keep it open to try another; redraw its picks and move it if the widget changed height
  const scroll = popup.scrollTop;
  popup.innerHTML = popupHTML(heldKey);
  popup.scrollTop = scroll;
  popup.querySelector(`.lp-chip[data-group="${group}"][data-id="${id}"]`)?.focus({ preventScroll: true });
  placePopup();
});

/* ---------- The notes: what's showing, and back to Page 1 now ---------- */
function renderNow() {
  document.getElementById("nowList").innerHTML = `
    <dt>Card style</dt><dd>${esc(state.card.name)}</dd>
    <dt>Card shows</dt><dd>${esc(state.show.name)}</dd>
    <dt>Ask bar</dt><dd>${esc(state.bar.name)}</dd>`;
}
document.getElementById("resetStates").addEventListener("click", () => {
  closePopup();
  Object.assign(state, { card: CARD_STYLES[0], show: CONTENTS[0], bar: BAR_STYLES[0] });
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
goTo(0);
fitDevice();
