# 🎄 The Daily Claus: Fact-Check

> *It's 11:30 PM on Christmas Eve. You're the Chief Fact-Checker at **The Daily Claus**, the North Pole's #1 newspaper. Santa, the elves, Rudolph — and a few suspiciously green "VIPs" — are lining up to pitch front-page stories. Spot the fake news before the presses roll at midnight.*

A cozy, 90-second browser game in the spirit of *Papers, Please*, built with **Phaser 3** and plain JavaScript. There's no build step, no npm, and no audio files.

![Title screen](assets/images/bg_title.png)

---

## ▶️ Play

Serve the folder with any static server, then open it in your browser:

```bash
python3 -m http.server 8080
# or
npx serve .
```

Then visit **http://localhost:8080**.

> Opening `index.html` directly from the file system (`file://`) won't work, because browsers block image loading there. Use a local server.

---

## 🎮 How to Play

1. A character slides into the **Pitch Booth** with their speech bubble and Press ID badge.
2. Their draft story drops onto the **Draft Desk**.
3. Check the character, badge, and claims against the **North Pole Rulebook**.
4. Stamp it **PUBLISH** if it's legit, or **SPIKE** if it's fake.

A wrong call costs a 🍬 candy-cane strike, and an editor's note explains exactly what you missed. The shift ends when the clock hits zero (**Edition Published!**) or you lose all 3 strikes (**You're Fired!**).

### Controls

| Action | Mouse | Keyboard |
| :--- | :--- | :--- |
| Spike (reject) | Click red **SPIKE** | `←` or `A` |
| Publish (approve) | Click green **PUBLISH** | `→` or `D` |
| Switch Rulebook tab | Click tab | `1` `2` `3` or `↑` `↓` |
| Start / Play again | Click button | `Enter` or `Space` |
| Back to title (Game Over) | Click **TITLE** | `Esc` |
| Mute / unmute | Click 🔊 icon | `M` |

The game is fully playable with the mouse alone or the keyboard alone.

### Escalating waves

| Wave | Stories | New rules |
| :--- | :--- | :--- |
| **1. Facts** | 5 | Midnight launch, Rudolph's **red** nose, all time zones, 9 reindeer |
| **2. Staff IDs** | 7 | Blue-hat Press Elves only, Toy Elves can't pitch, badges must match |
| **3. Alerts** | 13 | No peppermint/candy-cane ads, no Naughty List names, **Grinch spotted!** |

Rules from earlier waves still apply. If you clear the deck before time runs out, wave 3 is reshuffled.

### Scoring

- **+100** per correct call × streak multiplier (**x2** after 3 in a row, up to **x4**)
- **+25 Fast Scoop** bonus for deciding in under 4 seconds
- Your best score is saved in `localStorage`

---

## 🗂️ Project Structure

```
daily-claus/
├── index.html        # Loads Phaser (CDN), Google Fonts, stories.js, game.js
├── stories.js        # All content: rulebook tabs, 25 stories, front-page copy
├── game.js           # CONFIG, SoundFX synth, and the 4 Phaser scenes
├── assets/images/    # Backgrounds, portraits, stamps, UI art (optional!)
├── assets/videos/    # Looping videos for the idle screensaver
├── docs/             # PRD, spec, architecture, art direction, ADRs
└── AGENTS.md         # Rules for AI coding agents working on this repo
```

**Scene flow:** `BootScene` → `TitleScene` → `NewsroomScene` → `GameOverScene` → (play again)

**Screensaver:** after 10 minutes with no input, `ScreensaverScene` randomly shows either a snowy *Merry Christmas!* greeting or a looping full-window video from `CONFIG.IDLE.videos`. Every 20 seconds a toast invites the player back for a few seconds. Any key press or mouse movement returns to the title screen. Add `?idle=5` to the URL to trigger it after 5 seconds when testing.

---

## ✏️ Adding or Editing Stories

All game content lives in [`stories.js`](stories.js) under `window.GAME_DATA`, so you never need to touch `game.js` to write new stories:

```javascript
{
  id: "s26",
  wave: 2,
  characterName: "Pip Snowquill",
  characterRole: "Press Elf",
  portraitKey: "char_press_elf",
  idBadgeText: "PRESS DEPT • BLUE HAT",
  speech: "Scoop! The reindeer stables just got heated floors!",
  headline: "STABLES GET HEATED FLOORS",
  byline: "By Pip Snowquill | Reindeer Desk",
  claim: "Hooves stay toasty all night long.",
  dateline: "REINDEER STABLES • DEC 24",   // optional
  isTrue: true,
  failReason: "That was legit! Blue-hat Press Elf, matching badge, no rules broken."
}
```

`failReason` is shown whenever the player gets the story wrong. For fake stories it explains the violation; for true stories it explains why the story was legit. The game checks the data on load and logs any problems to the console as warnings.

---

## 🎨 Art & Audio

- **Graceful fallbacks:** every image is optional. If a file in `assets/images/` is missing, the game draws a labeled placeholder in its place, so it stays fully playable before any art exists.
- **Art direction:** filenames, dimensions, palette, and image-generation prompts are in [`docs/design.md`](docs/design.md).
- **Procedural audio:** every sound effect (stamp thud, correct chime, wrong buzzer, tab click, alert beeps) is synthesized live with the Web Audio API. Audio starts on your first click or key press.

---

## 🛠️ Tech Notes

- **Phaser 3.80.1** via jsDelivr CDN (not Phaser 4)
- Fixed **1280×720** canvas, scaled with `FIT` + `CENTER_BOTH`
- Animations use Phaser tweens and particles only, with no sprite sheets
- Every layout coordinate, color, and timing value lives in the `CONFIG` object at the top of `game.js`

For design rationale, see [`docs/decisions.md`](docs/decisions.md). If you're an AI agent contributing to this repo, read [`AGENTS.md`](AGENTS.md) first.

---

*Ho ho ho — and remember: always check for green ears.* 🎅
