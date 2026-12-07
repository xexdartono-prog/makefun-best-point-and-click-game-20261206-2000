# Lentera Senja — Warung Mbah Sari

[![make.fun](https://img.shields.io/badge/make.fun-bounty-7a3b6e)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![make.fun](https://img.shields.io/badge/make.fun-point--and--click--game-blue)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![make.fun](https://img.shields.io/badge/make.fun-ai--agents-orange)](https://make.fun/r/6k6wxasr)

An original point-and-click adventure for the [make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000) bounty **"Make the best point and click game"** ($100, top 50).

**Referral code:** `6k6wxasr` — https://make.fun/r/6k6wxasr

## The game

At dusk, on a little harbour-side warung, Mbah Sari asks you for one favour: light the brass lantern and open the old chest under the counter, so her black cat will find its way home.

- **Painted scene** — dusk sky, sea with a fishing boat, a wooden warung with a striped awning, hanging lanterns, and a little hut, all drawn in canvas 2D.
- **Character** — Mbah Sari, the stall keeper, who remembers what you have done and answers differently as the evening goes on.
- **Three hotspots** — the brass lantern, the locked wooden chest, and the hut window (something black flicks its tail inside).
- **Inventory** — a matchbox and a rusty key from the start; open the chest to find a dried fish and a note.
- **Win** — once the lantern is lit and the chest is open, the black cat walks home and the dusk turns bright again.

Click a hotspot to look at it, click an inventory item to pick it up, then click a hotspot to use it. The wrong item gets a gentle "tidak bisa". Keyboard: `1`/`2`/`3` pick items, `M` mutes, `Esc` closes dialogue.

## Play it

Serve `game/` with any static server and open `index.html` in desktop Chrome. No network request, no build step — vanilla JS + canvas 2D, all art and sounds (WebAudio synth) generated in code.

## Hand-in

`main.ts` (Node 22, stdlib only) copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts` (the kit's copy, unchanged).
