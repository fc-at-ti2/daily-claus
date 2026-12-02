# Technical Architecture

## 1. File Responsibilities
- **`index.html`**: Loads Phaser 3 (`https://cdn.jsdelivr.net/npm/phaser@3.80.1/dist/phaser.min.js`), Google Fonts (`Merriweather` for headlines, `Inter` for UI), `stories.js`, and `game.js`.
- **`stories.js`**: Pure data file defining `window.GAME_DATA` (rulebook tabs + 25–30 story objects across Waves 1–3).
- **`game.js`**: Contains `CONFIG`, `SoundFX` (Web Audio synthesizer), and 4 Phaser Scenes.

## 2. Phaser Scene Flow
1. **`BootScene`**: Preloads all image keys from `assets/images/`. Attaches a `loaderror` listener that silently ignores missing files so placeholder graphics can take over. Transitions to `TitleScene`.
2. **`TitleScene`**: Displays *The Daily Claus* masthead, High Score (from `localStorage`), quick control hints, and `START SHIFT` button.
3. **`NewsroomScene`**: Core gameplay loop. Manages:
   - `state`: `'PLAYING' | 'FEEDBACK' | 'WAVE_ALERT' | 'GAMEOVER'`
   - `deck`: Shuffled stories grouped by wave (`wave 1` → `wave 2` → `wave 3`).
   - `currentTab`: Active Rulebook tab index (`0 | 1 | 2`).
   - `timerEvent`: 1-second countdown tick.
4. **`GameOverScene`**: Displays a generated "Front Page" summary (Edition Published vs. Fired!), Final Circulation Score, Accuracy %, Best Streak, and `PLAY AGAIN` button.

## 3. Juice & Tween System (No Sprite Sheets)
- **Character Enter:** Slide in from `x: -200` to Booth center (`300ms`, `Back.easeOut`).
- **Story Card Enter:** Drop in from `y: -100` with slight rotation (`-2°` to `0°`).
- **Stamp Slam:** Scale stamp icon from `2.5` → `1.0` (`120ms`, `Cubic.easeIn`) onto the Story Card.
- **Wrong Answer:** `this.cameras.main.shake(180, 0.008)` + red flash tint.
- **Wave Unlock:** Banner slides across screen ("BREAKING: NEW EDITORIAL RULE!") + auto-highlights the newly unlocked Rulebook tab.

## 4. Procedural Audio (`SoundFX` class)
Synthesize 4 short sounds using `AudioContext` oscillators/noise (no MP3/WAV files):
- `playStamp()`: Low-frequency sine/triangle thud (`120Hz → 40Hz`, `100ms`).
- `playCorrect()`: Bright two-tone chime (`523Hz` → `784Hz`, `150ms`).
- `playWrong()`: Short sawtooth buzzer (`150Hz` → `110Hz`, `220ms`).
- `playTab()`: Crisp high-pass click (`800Hz`, `30ms`).