// Record a genuine Reaction Rift demo run + screenshots (Puppeteer).
// An automated player clicks the real game UI; nothing is mocked.
// Requires the workspace shot toolchain: ~/workspace/tools/shot (puppeteer-core
// + @sparticuz/chromium). Run: node demo/capture_demo.mjs
import {createRequire} from "node:module";
import {homedir} from "node:os";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";

const require = createRequire(join(homedir(), "workspace/tools/shot/package.json"));
const chromium = require("@sparticuz/chromium").default;
const puppeteer = require("puppeteer-core");

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const assets = join(root, "assets");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let seed = 9;
const rand = (lo, hi) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return lo + (seed % (hi - lo));
};

const exe = await chromium.executablePath();
const browser = await puppeteer.launch({
    executablePath: exe, headless: true,
    args: [...chromium.args, "--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({width: 1280, height: 900});
const {mkdirSync, rmSync} = await import("node:fs");
const framesDir = join(assets, "frames");
rmSync(framesDir, {recursive: true, force: true});
mkdirSync(framesDir, {recursive: true});
let frameNo = 0, lastFrame = 0;
await page.goto("file://" + join(root, "index.html"), {waitUntil: "load"});
await sleep(1400);
await page.screenshot({path: join(assets, "screenshot-home.png")});
await page.screenshot({path: join(framesDir, String(frameNo++).padStart(4, "0") + ".png")});
await page.type("#playerName", "FLOO");
await page.click("#start");
const started = Date.now();
let decoyDone = false, shotDone = false;
while (Date.now() - started < 52000) {
    const done = await page.$eval("#result", (el) => !el.classList.contains("hidden")).catch(() => false);
    if (done) break;
    const elapsed = Date.now() - started;
    if (Date.now() - lastFrame >= 500) {
        lastFrame = Date.now();
        await page.screenshot({path: join(framesDir, String(frameNo++).padStart(4, "0") + ".png")}).catch(() => {
        });
    }
    if (elapsed > 20000 && !decoyDone && await page.$(".cell.decoy")) {
        await page.$eval(".cell.decoy", (el) => el.dispatchEvent(new PointerEvent("pointerdown")));
        decoyDone = true; // show the decoy penalty once, honestly
        await sleep(700);
        continue;
    }
    if (await page.$(".cell.hot, .cell.gold")) {
        await sleep(rand(240, 430)); // human-ish reaction time
        await page.$eval(".cell.hot, .cell.gold",
            (el) => el.dispatchEvent(new PointerEvent("pointerdown"))).catch(() => {
        });
    } else {
        await sleep(120);
    }
    if (elapsed > 10000 && !shotDone) {
        await page.screenshot({path: join(assets, "screenshot-gameplay.png")});
        shotDone = true;
    }
}
await sleep(900);
await page.screenshot({path: join(assets, "screenshot-result.png")});
console.log("RESULT:", await page.$eval("#resultTitle", (el) => el.textContent));
console.log("STATS:", await page.$eval("#resultStats", (el) => el.textContent));
await page.click("#nextPlayer"); // prove clean booth reset between players
await sleep(1100);
await page.screenshot({path: join(assets, "screenshot-reset-leaderboard.png")});
await browser.close();
console.log("FRAMES:", frameNo);
