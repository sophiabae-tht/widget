// Opens a prototype full screen on the Android emulator, served by `npm run dev`.
// It shows in the Prototypes app (android/viewer): a WebView with no Chrome address bar, under the emulator's own
// status bar and gesture bar. A prototype with a fixed time in its status bar (home-page-v1: 8:15) puts the
// emulator in Android's demo mode, so its clock reads that time (full battery and signal, no notification icons).
//
//   npm run emulator home-page-v1          → that prototype's mobile view (?full)
//   npm run emulator                       → the home page with every prototype
//   npm run emulator home-page-v1 --chrome → in the emulator's Chrome instead
//   npm run emulator -- --install          → rebuild and reinstall the Prototypes app first
//   PORT=5189 npm run emulator <slug>      → when the dev server started on another port
//
// Needs the emulator running and `npm run dev` running in another terminal. The Prototypes app is
// built and installed the first time, and again whenever its code changes. adb reverse lets the emulator
// reach this computer's dev server at its own 127.0.0.1.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--")));
const slug = (args.find((a) => !a.startsWith("--")) || "").replace(/^\/+|\/+$/g, "");
const port = Number(process.env.PORT) || 5188;
const VIEWER = "com.thrivemobile.prototype.viewer";

if (slug && !existsSync(join(root, slug, "index.html"))) {
  console.error(`No prototype "${slug}" (no ${slug}/index.html).`);
  process.exit(1);
}

const sdk = process.env.ANDROID_HOME || join(homedir(), "Library/Android/sdk");
const sdkAdb = join(sdk, "platform-tools/adb");
const adbPath = existsSync(sdkAdb) ? sdkAdb : "adb";
const adb = (...a) => execFileSync(adbPath, a, { encoding: "utf8" });

const devices = adb("devices").split("\n").slice(1).filter((l) => /\tdevice$/.test(l));
if (!devices.length) {
  console.error("No emulator found. Start it (Android Studio › Device Manager › ▶) and try again.");
  process.exit(1);
}

const url = `http://127.0.0.1:${port}/${slug ? `${slug}/?full` : ""}`;
adb("reverse", `tcp:${port}`, `tcp:${port}`);

if (flags.has("--chrome")) {
  adb("shell", `am start -a android.intent.action.VIEW -d '${url}' com.android.chrome`);
  console.log(`Opened ${url} in the emulator's Chrome.`);
  process.exit(0);
}

// The status bar's time: a fixed one (no id="clock", which ticks) is shown by the emulator's clock too
const page = slug ? readFileSync(join(root, slug, "index.html"), "utf8") : "";
const fixedTime = page.match(/<span class="status-time">(\d{1,2}):(\d{2})</);
const demo = (command, extras = []) => adb("shell", "am", "broadcast", "-a", "com.android.systemui.demo", "-e", "command", command, ...extras);
if (fixedTime) {
  adb("shell", "settings", "put", "global", "sysui_demo_allowed", "1");
  demo("enter");
  demo("clock", ["-e", "hhmm", fixedTime[1].padStart(2, "0") + fixedTime[2]]);
  demo("battery", ["-e", "level", "100", "-e", "plugged", "false"]);
  demo("network", ["-e", "wifi", "show", "-e", "level", "4"]);
  demo("network", ["-e", "mobile", "show", "-e", "datatype", "none", "-e", "level", "4"]);
  demo("notifications", ["-e", "visible", "false"]);
} else {
  demo("exit");
}

const android = join(root, "android");
const apk = join(android, "viewer/build/outputs/apk/debug/viewer-debug.apk");
const newest = (dir) => readdirSync(dir, { withFileTypes: true, recursive: true })
  .filter((d) => d.isFile()).reduce((t, d) => Math.max(t, statSync(join(d.parentPath, d.name)).mtimeMs), 0);
const stale = !existsSync(apk) || Math.max(newest(join(android, "viewer/src")), statSync(join(android, "viewer/build.gradle.kts")).mtimeMs) > statSync(apk).mtimeMs;
const installed = adb("shell", "pm", "list", "packages", VIEWER).includes(`package:${VIEWER}`);
if (!installed || stale || flags.has("--install")) {
  console.log("Building and installing the Prototypes app (first time takes a minute)…");
  const javaHome = process.env.JAVA_HOME || "/Applications/Android Studio.app/Contents/jbr/Contents/Home";
  execFileSync("./gradlew", [":viewer:assembleDebug", "-q", "--console=plain"], {
    cwd: android, stdio: "inherit", env: { ...process.env, JAVA_HOME: javaHome },
  });
  adb("install", "-r", apk);
}

// The time makes each launch a new intent, so it always reloads (the same one again only brings the app forward)
adb("shell", `am start -n ${VIEWER}/.ViewerActivity --es url '${url}' --el at ${Date.now()}`);
console.log(`Opened ${url} in the Prototypes app.`);
