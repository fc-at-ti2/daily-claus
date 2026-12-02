# AGENTS.md — AI Agent Operating Instructions

## Project Overview
**The Daily Claus: Fact-Check** is a 1-day browser game built with **Phaser 3 (via CDN)** in vanilla JavaScript (no bundler, no npm build step). The player acts as the Chief Fact-Checker at a North Pole newspaper on Christmas Eve, approving or rejecting story pitches from Santa, elves, reindeer, and undercover Grinches.

## Core Constraints (Strict)
1. **Zero Build Step:** Must run directly via a local static server (`npx serve .` or `python3 -m http.server`) using `index.html`, `stories.js`, and `game.js`.
2. **Engine:** Phaser `3.80+` loaded via jsDelivr CDN. Do NOT use Phaser 4 APIs.
3. **Graceful Asset Fallbacks:** Every image key in `game.js` MUST check `this.textures.exists(key)`. If an image is missing from `assets/images/`, render a clean labeled Phaser `Graphics` placeholder so the game is 100% playable before art assets exist.
4. **Dual Input:** Every core action MUST work with both **Mouse** and **Keyboard** simultaneously.
5. **No External Audio Files:** All sound effects must be synthesized procedurally via the browser **Web Audio API**.
6. **Data-Driven Content:** All story pitches, rules, and fail reasons live in `stories.js` (`window.GAME_DATA`). Do not hardcode story text inside `game.js`.

## Source of Truth
- Read `docs/prd.md` for scope and non-goals.
- Read `docs/spec.md` for exact coordinates, controls, scoring, and data schemas.
- Read `docs/architecture.md` for scene lifecycle and coding patterns.
- Read `docs/design.md` for asset filenames, dimensions, and AI image prompts.

## Coding Standards
- ES6+ vanilla JS, modularized into clean methods inside Phaser Scenes (`BootScene`, `TitleScene`, `NewsroomScene`, `GameOverScene`).
- Canvas resolution is fixed at `1280x720` with `Phaser.Scale.FIT` and `Phaser.Scale.CENTER_BOTH`.
- Keep all magic numbers (colors, layout coordinates, timers) in a top-level `CONFIG` constant in `game.js`.

## Verification Checklist Before Finishing a Task
- [ ] Game loads in browser with zero console errors.
- [ ] Playable end-to-end using only the mouse.
- [ ] Playable end-to-end using only the keyboard.
- [ ] Missing images fall back cleanly to placeholder graphics.
- [ ] Restarting from Game Over cleanly resets score, timer, strikes, and story deck.