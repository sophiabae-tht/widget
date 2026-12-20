/* Device look: on a phone, the prototype's home screen looks like a real Android home screen on the
   emulator (Pixel launcher), and the widget looks the way a real home-screen widget draws it.
   - Launcher: a Pixel-style wallpaper, round app icons with no shadow that shrink a little when pressed
     (apps open from the round icon, see windowAt in app.js), and the search bar under the dock.
   - Widget: the system font instead of General Sans (a real widget can't load custom fonts), and no
     shadows or blur (RemoteViews can't draw them). See android/README.md for what we found on the device.
   On by default on Android phones and iPhones. ?device turns it on anywhere (to check it on a desktop),
   ?device=off turns it off. Apps the prototype opens (Care hub, the dialer…) keep their own look.
   Self-contained (its own styles) so each prototype folder can include the same file; load it in <head>
   so the home screen never flashes the old look. */
(() => {
  const ua = navigator.userAgent;
  const isPhone = /iPhone|iPod/.test(ua) || (/Android/i.test(ua) && /Mobile/i.test(ua));
  const param = new URLSearchParams(location.search).get("device");
  const on = param === null ? isPhone : param !== "off";
  if (!on) return;
  document.documentElement.classList.add("device-look");

  // A four-colour "G" drawn as arcs (a gradient clipped to text renders unreliably on Android's GPU)
  const G = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">'
    + '<path d="M4.48 9.26A8 8 0 0 1 17.66 6.34" stroke="#ea4335" stroke-width="3.6"/>'
    + '<path d="M4.48 14.74A8 8 0 0 1 4.48 9.26" stroke="#fbbc05" stroke-width="3.6"/>'
    + '<path d="M17.66 17.66A8 8 0 0 1 4.48 14.74" stroke="#34a853" stroke-width="3.6"/>'
    + '<path d="M20 12A8 8 0 0 1 17.66 17.66" stroke="#4285f4" stroke-width="3.6"/>'
    + '<path d="M12 12H20" stroke="#4285f4" stroke-width="3.6"/></svg>';
  const MIC ='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="#1f1f1f"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" stroke="#1f1f1f" stroke-width="2" stroke-linecap="round"/></svg>';
  const LENS = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 9V6.5a3 3 0 0 1 3-3H9M15 3.5h2.5a3 3 0 0 1 3 3V9M20.5 15v2.5a3 3 0 0 1-3 3H15M9 20.5H6.5a3 3 0 0 1-3-3V15" stroke="#1f1f1f" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="3.25" stroke="#1f1f1f" stroke-width="2"/><circle cx="17.25" cy="17.25" r="1.25" fill="#1f1f1f"/></svg>';

  const CSS = `
    /* ---- Launcher ---- */
    /* Pixel-style wallpaper: dark, with a pale blue wave across the top */
    html.device-look .phone {
      background:
        radial-gradient(120% 34% at 78% 6%, #e9ecf6 0%, #c9d4f0 24%, #8fa6e0 42%, #4a5c99 56%, transparent 70%),
        radial-gradient(90% 40% at 100% 92%, #1f3a55cc 0%, transparent 70%),
        #0e0f1b;
    }
    html.device-look .wallpaper { visibility: hidden; }
    /* Dock: round icons, a little bigger, flat on the wallpaper (Pixel launcher) */
    html.device-look .dock { padding: 0 20px 0; align-items: center; }
    html.device-look .dock-app { width: 52px; height: 52px; border-radius: 50%; box-shadow: none; overflow: hidden; transition: transform 150ms cubic-bezier(0.2, 0, 0, 1); }
    /* Pressing an app icon shrinks it a little, as Launcher3 does; apps open from the round icon (app.js windowAt) */
    html.device-look button.dock-app:active { transform: scale(0.9); }
    html.device-look .dock-app img { border-radius: 0; }
    html.device-look .dock-app--thrive img { width: 28px; height: 28px; }
    /* Search bar under the dock */
    .dl-search { position: relative; z-index: 1; flex: none; display: flex; align-items: center; gap: 4px; height: 48px; margin: 20px 16px 8px; padding: 0 8px 0 16px; border-radius: 24px; background: #e3e4ea; pointer-events: none; }
    .dl-g { flex: none; display: grid; place-items: center; width: 28px; height: 28px; }
    .dl-fill { flex: 1; }
    .dl-icon { display: grid; place-items: center; width: 40px; height: 40px; }
    /* The "Full screen" pill stays clear of the search bar */
    html.device-look .phone { --dl-search: 76px; }

    /* ---- Widget, as a real home-screen widget draws it ---- */
    html.device-look .widget-frame,
    html.device-look .widget-frame * { font-family: sans-serif !important; }
    html.device-look .widget-frame,
    html.device-look .widget-frame * { box-shadow: none !important; text-shadow: none !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
    html.device-look .widget-frame .card-content { filter: none !important; }
  `;

  const style = document.createElement("style");
  style.textContent = CSS;
  document.head.append(style);

  const build = () => {
    const dock = document.querySelector(".phone .dock");
    if (!dock || dock.nextElementSibling?.classList.contains("dl-search")) return;
    const bar = document.createElement("div");
    bar.className = "dl-search";
    bar.setAttribute("aria-hidden", "true");
    bar.innerHTML = `<span class="dl-g">${G}</span><span class="dl-fill"></span><span class="dl-icon">${MIC}</span><span class="dl-icon">${LENS}</span>`;
    dock.after(bar);
    // Lift the "Full screen" pill (fullscreen-guide.js) by the search bar's height
    const phone = dock.closest(".phone");
    const pill = getComputedStyle(phone).getPropertyValue("--fsg-pill-bottom").trim() || "48px";
    phone.style.setProperty("--fsg-pill-bottom", `calc(${pill} + var(--dl-search))`);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
