"use strict";
/* Reaction Rift — original 45-second booth reaction game.
   Category 3 (Event Mini Game), Cloud9 x JetBrains: Sky's The Limit.
   Pure scoring/leaderboard helpers are exported for Node tests; the DOM
   game only boots in a browser. No external assets or network calls. */

const RUN_SECONDS = 45;
const GRID = 16;
const KEYS = ["1", "2", "3", "4", "q", "w", "e", "r", "a", "s", "d", "f", "z", "x", "c", "v"];
const STORAGE_KEY = "reaction-rift-leaderboard-v1";

/** Streak multiplier: +1x every 5 streak, capped at x5. */
function multiplierFor(streak) {
    return Math.min(5, 1 + Math.floor(Math.max(0, streak) / 5));
}

/** Points for a hit: base by tile kind, speed bonus, then multiplier. */
function scoreForHit(kind, reactionMs, streak) {
    const base = kind === "gold" ? 50 : 20;
    const speedBonus = reactionMs <= 250 ? 20 : reactionMs <= 400 ? 12 : reactionMs <= 600 ? 6 : 0;
    return (base + speedBonus) * multiplierFor(streak);
}

function rankFor(score) {
    if (score >= 7000) return "Rift Master";
    if (score >= 4500) return "Pro Reflexes";
    if (score >= 2500) return "Sharp";
    if (score >= 1200) return "Warming Up";
    return "First Rift";
}

/** How long a target stays up; shrinks as the run progresses. */
function targetLifetimeMs(elapsedSeconds) {
    return Math.max(650, 1600 - elapsedSeconds * 22);
}

/** Decoys on board grow from 1 to 4 across the run. */
function decoyCount(elapsedSeconds) {
    return Math.min(4, 1 + Math.floor(elapsedSeconds / 12));
}

/** Insert a result, keep the top 10, return {board, place} (place 0 = off board). */
function addToLeaderboard(board, entry) {
    const next = [...board, entry].sort((a, b) => b.score - a.score || a.date - b.date).slice(0, 10);
    return {board: next, place: next.indexOf(entry) + 1};
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = {RUN_SECONDS, multiplierFor, scoreForHit, rankFor, targetLifetimeMs, decoyCount, addToLeaderboard};
}

if (typeof document !== "undefined") {
    const $ = (id) => document.getElementById(id);
    const boardEl = $("board"), announce = $("announce");
    const cells = [];
    let state = null, tickTimer = null, expiryTimer = null, audio = null, muted = false;

    for (let i = 0; i < GRID; i++) {
        const b = document.createElement("button");
        b.className = "cell";
        b.setAttribute("role", "gridcell");
        b.setAttribute("aria-label", "Cell " + KEYS[i].toUpperCase());
        b.innerHTML = '<span class="key">' + KEYS[i].toUpperCase() + '</span><span class="glyph">·</span>';
        b.addEventListener("pointerdown", () => hit(i));
        boardEl.appendChild(b);
        cells.push(b);
    }
    document.addEventListener("keydown", (e) => {
        if (e.target.tagName === "INPUT") return;
        const i = KEYS.indexOf(e.key.toLowerCase());
        if (i >= 0) hit(i);
    });

    function beep(freq, ms) {
        if (muted) return;
        try {
            audio = audio || new (window.AudioContext || window.webkitAudioContext)();
            const o = audio.createOscillator(), g = audio.createGain();
            o.frequency.value = freq;
            o.type = "sine";
            g.gain.setValueAtTime(0.12, audio.currentTime);
            g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + ms / 1000);
            o.connect(g).connect(audio.destination);
            o.start();
            o.stop(audio.currentTime + ms / 1000);
        } catch (_) { /* sound is optional at a booth */
        }
    }

    function loadBoard() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (_) {
            return [];
        }
    }

    function renderBoard() {
        const board = loadBoard(), list = $("scores");
        list.innerHTML = board.length ? "" : '<li class="empty">No runs yet. Be the first name on the board.</li>';
        board.forEach((e) => {
            const li = document.createElement("li");
            const name = document.createElement("b");
            name.textContent = e.name;
            const meta = document.createElement("span");
            meta.className = "meta";
            meta.textContent = " — " + e.score + " pts · " + e.accuracy + "% acc · avg " + e.avgMs + " ms · " + e.rank;
            li.append(name, meta);
            list.appendChild(li);
        });
    }

    function draw() {
        const s = state || {score: 0, streak: 0, timeLeft: RUN_SECONDS, lastMs: null};
        $("hudScore").textContent = s.score;
        $("hudStreak").textContent = s.streak;
        $("hudMult").textContent = "×" + multiplierFor(s.streak);
        $("hudTime").textContent = Math.ceil(s.timeLeft);
        $("hudReact").textContent = s.lastMs == null ? "—" : s.lastMs + " ms";
        $("timeFill").style.width = (s.timeLeft / RUN_SECONDS * 100) + "%";
    }

    function clearCells() {
        cells.forEach((c) => {
            c.className = "cell";
            c.querySelector(".glyph").textContent = "·";
        });
    }

    function spawn() {
        clearCells();
        const elapsed = RUN_SECONDS - state.timeLeft;
        const taken = new Set();
        const pick = () => {
            let i;
            do {
                i = Math.floor(Math.random() * GRID);
            } while (taken.has(i));
            taken.add(i);
            return i;
        };
        state.target = pick();
        state.kind = state.hits > 0 && state.hits % 8 === 0 ? "gold" : "hot";
        const t = cells[state.target];
        t.classList.add(state.kind);
        t.querySelector(".glyph").textContent = state.kind === "gold" ? "★" : "◆";
        for (let d = 0; d < decoyCount(elapsed); d++) {
            const c = cells[pick()];
            c.classList.add("decoy");
            c.querySelector(".glyph").textContent = "✕";
        }
        state.spawnedAt = performance.now();
        clearTimeout(expiryTimer);
        expiryTimer = setTimeout(() => {
            if (!state || !state.running) return;
            state.streak = 0;
            state.misses++;
            announce.textContent = "Too slow — the rift closed. Streak reset.";
            beep(180, 120);
            spawn();
            draw();
        }, targetLifetimeMs(elapsed));
    }

    function hit(i) {
        if (!state || !state.running) return;
        const cell = cells[i];
        if (i === state.target) {
            const ms = Math.round(performance.now() - state.spawnedAt);
            state.lastMs = ms;
            state.reactions.push(ms);
            state.streak++;
            state.bestStreak = Math.max(state.bestStreak, state.streak);
            state.hits++;
            const pts = scoreForHit(state.kind, ms, state.streak);
            state.score += pts;
            announce.textContent = (state.kind === "gold" ? "★ GOLD! " : "") + "+" + pts + " · " + ms + " ms";
            beep(state.kind === "gold" ? 1180 : 760 + Math.min(state.streak, 20) * 18, 90);
            cell.classList.add("pop");
            spawn();
        } else if (cell.classList.contains("decoy")) {
            state.streak = 0;
            state.misses++;
            state.score = Math.max(0, state.score - 30);
            announce.textContent = "✕ Decoy! −30, streak reset.";
            beep(140, 160);
            cell.classList.add("shake");
            spawn();
        } else {
            state.streak = 0;
            state.misses++;
            announce.textContent = "Miss — streak reset.";
            beep(220, 80);
        }
        draw();
    }

    function start() {
        const name = ($("playerName").value.trim().toUpperCase() || "PLAYER").slice(0, 12);
        state = {
            running: true, name, score: 0, streak: 0, bestStreak: 0, hits: 0, misses: 0,
            reactions: [], lastMs: null, timeLeft: RUN_SECONDS, target: -1, kind: "hot", spawnedAt: 0
        };
        $("result").classList.add("hidden");
        announce.textContent = "Go, " + name + "! Hit the ◆ rifts.";
        spawn();
        draw();
        clearInterval(tickTimer);
        let last = performance.now();
        tickTimer = setInterval(() => {
            const now = performance.now();
            if (!document.hidden) state.timeLeft -= (now - last) / 1000; // pause off-screen at the booth
            last = now;
            if (state.timeLeft <= 0) {
                state.timeLeft = 0;
                finish();
            }
            draw();
        }, 100);
    }

    function finish() {
        state.running = false;
        clearInterval(tickTimer);
        clearTimeout(expiryTimer);
        clearCells();
        const attempts = state.hits + state.misses;
        const accuracy = attempts ? Math.round(state.hits / attempts * 100) : 0;
        const avgMs = state.reactions.length
            ? Math.round(state.reactions.reduce((a, b) => a + b, 0) / state.reactions.length) : 0;
        const entry = {
            name: state.name, score: state.score, accuracy, avgMs,
            rank: rankFor(state.score), date: Date.now()
        };
        const {board, place} = addToLeaderboard(loadBoard(), entry);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
        } catch (_) { /* private mode */
        }
        renderBoard();
        $("resultTitle").textContent = state.name + " — " + state.score + " pts · " + entry.rank;
        $("resultStats").textContent =
            state.hits + " hits · " + accuracy + "% accuracy · avg reaction " + avgMs + " ms · best streak " +
            state.bestStreak + (place ? " · 🏆 #" + place + " on the booth leaderboard!" : " · off the top 10 — run it back!");
        $("result").classList.remove("hidden");
        announce.textContent = "Time! Final score " + state.score + ".";
        beep(990, 220);
        $("again").focus();
    }

    function resetForNextPlayer() {
        clearInterval(tickTimer);
        clearTimeout(expiryTimer);
        state = null;
        clearCells();
        draw();
        $("playerName").value = "";
        $("result").classList.add("hidden");
        announce.textContent = "Press Start when ready.";
        $("playerName").focus();
    }

    $("start").addEventListener("click", start);
    $("again").addEventListener("click", start);
    $("nextPlayer").addEventListener("click", resetForNextPlayer);
    $("mute").addEventListener("click", (e) => {
        muted = !muted;
        e.currentTarget.textContent = muted ? "🔇 Sound off" : "🔊 Sound on";
        e.currentTarget.setAttribute("aria-pressed", String(muted));
    });
    $("clearScores").addEventListener("click", () => {
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (_) { /* ignore */
        }
        renderBoard();
    });

    renderBoard();
    draw();
}
