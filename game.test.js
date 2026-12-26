"use strict";
/* Run: node --test game.test.js  (no dependencies) */
const test = require("node:test");
const assert = require("node:assert/strict");
const g = require("./game.js");

test("session is booth-length (< 3 minutes)", () => {
    assert.equal(g.RUN_SECONDS, 45);
    assert.ok(g.RUN_SECONDS < 180);
});

test("multiplier ramps every 5 streak and caps at x5", () => {
    assert.equal(g.multiplierFor(0), 1);
    assert.equal(g.multiplierFor(4), 1);
    assert.equal(g.multiplierFor(5), 2);
    assert.equal(g.multiplierFor(20), 5);
    assert.equal(g.multiplierFor(999), 5);
});

test("faster hits and gold tiles score more", () => {
    assert.ok(g.scoreForHit("hot", 200, 0) > g.scoreForHit("hot", 900, 0));
    assert.ok(g.scoreForHit("gold", 300, 0) > g.scoreForHit("hot", 300, 0));
    assert.equal(g.scoreForHit("hot", 200, 10), (20 + 20) * 3);
});

test("difficulty ramps: targets expire faster, decoys increase", () => {
    assert.ok(g.targetLifetimeMs(40) < g.targetLifetimeMs(0));
    assert.ok(g.targetLifetimeMs(45) >= 650);
    assert.equal(g.decoyCount(0), 1);
    assert.equal(g.decoyCount(45), 4);
});

test("ranks are monotonic", () => {
    assert.equal(g.rankFor(0), "First Rift");
    assert.equal(g.rankFor(99999), "Rift Master");
});

test("leaderboard keeps top 10 sorted, reports place", () => {
    let board = [];
    for (let i = 0; i < 12; i++) {
        board = g.addToLeaderboard(board, {name: "P" + i, score: i * 100, date: i}).board;
    }
    assert.equal(board.length, 10);
    assert.equal(board[0].score, 1100);
    const low = g.addToLeaderboard(board, {name: "LOW", score: 1, date: 99});
    assert.equal(low.place, 0);
    const top = g.addToLeaderboard(board, {name: "TOP", score: 5000, date: 100});
    assert.equal(top.place, 1);
});
