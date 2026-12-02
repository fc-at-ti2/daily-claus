# Architecture Decision Records (ADRs)

## ADR-001: Phaser 3 via CDN over Phaser 4 / Vite
- **Decision:** Use Phaser 3.80+ via jsDelivr CDN with zero bundler.
- **Rationale:** AI coding agents have near-100% accuracy on Phaser 3 APIs. Eliminating Vite/Webpack removes setup friction and ensures the game runs immediately on any static server within a 1-day timeline.

## ADR-002: Static Portraits + Tweens over Sprite Sheets
- **Decision:** Use 6 static chest-up PNG portraits animated with Phaser tweens (slide, bounce, shake).
- **Rationale:** AI image generators struggle with consistent multi-frame sprite sheets. Static portraits look high-quality on the first try and keep asset generation under 30 minutes.

## ADR-003: Procedural Web Audio over Audio Files
- **Decision:** Synthesize SFX via Web Audio API in `game.js`.
- **Rationale:** Eliminates hunting for royalty-free sound packs, licensing checks, and audio preloading bugs.

## ADR-004: Always-Visible Tabbed Rulebook
- **Decision:** Keep the Rulebook permanently docked on the right side of the screen instead of a toggleable modal.
- **Rationale:** Reduces UI clicks and lets players cross-check facts at a glance using either mouse clicks or `1/2/3` keys.