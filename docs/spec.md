# Functional & Gameplay Specification

## 1. Screen Layout (1280 × 720)
| Zone | Coordinates (x, y, w, h) | Contents |
| :--- | :--- | :--- |
| **Top Ticker Bar** | `0, 0, 1280, 72` | Time Remaining (`90s`), Circulation Score, Streak (`x2`), 3 Candy-Cane Strikes |
| **Left: Pitch Booth** | `24, 92, 340, 460` | Character portrait, Character Name/Role, Speech Bubble, Press ID Badge |
| **Center: Draft Desk** | `388, 92, 504, 460` | Newspaper clipping: Headline, Byline, Key Claim, Date/Location stamp |
| **Right: Rulebook** | `916, 92, 340, 460` | 3 clickable tabs (`1: Facts`, `2: Staff IDs`, `3: Alerts`) + bulleted rules |
| **Bottom: Stamp Dock** | `388, 572, 504, 128` | Two large interactive buttons: **SPIKE (Red)** on left, **PUBLISH (Green)** on right |

## 2. Controls (Mouse + Keyboard)
| Action | Mouse | Keyboard |
| :--- | :--- | :--- |
| **Spike (Reject)** | Click Red `SPIKE` stamp | `Left Arrow` or `A` |
| **Publish (Approve)** | Click Green `PUBLISH` stamp | `Right Arrow` or `D` |
| **Switch Rulebook Tabs** | Click Tab 1, 2, or 3 | `1`, `2`, `3` or `Up/Down Arrow` |
| **Start / Restart Game** | Click Start/Retry button | `Enter` or `Space` |
| **Mute / Unmute SFX** | Click Speaker icon (top-right) | `M` |

## 3. Scoring & Rules
- **Base Points:** `+100` per correct decision.
- **Streak Multiplier:** Every 3 consecutive correct answers increases multiplier (`x1` → `x2` → `x3`, max `x4`).
- **Time Bonus:** Answering in under 4 seconds grants `+25` "Fast Scoop" bonus.
- **Strikes:** 3 Candy-Cane Strikes. Reaching 0 strikes ends the game immediately.
- **Feedback Pause:** `1.2s` delay after a wrong answer displaying `failReason` in a red editor's note banner so the player learns why they were wrong. Correct answers advance after `0.45s`.

## 4. Data Schema (`stories.js`)
`stories.js` must attach `window.GAME_DATA` with the following exact structure:

```javascript
window.GAME_DATA = {
  rulebookTabs: [
    {
      id: "facts",
      title: "1. Facts",
      unlockWave: 1,
      rules: [
        "Sleigh launches at 12:00 AM Midnight.",
        "Rudolph's nose glows RED (never green/blue).",
        "Santa delivers to ALL time zones."
      ]
    },
    {
      id: "staff",
      title: "2. Staff IDs",
      unlockWave: 2,
      rules: [
        "Press Elves wear BLUE hats (Approved).",
        "Toy Elves wear GREEN hats (Cannot pitch news).",
        "VIPs (Santa, Mrs. Claus, Rudolph) are always approved."
      ]
    },
    {
      id: "alerts",
      title: "3. Alerts",
      unlockWave: 3,
      rules: [
        "BAN: No peppermint or candy-cane ads.",
        "ALERT: Grinch spotted in fake white beard—check for GREEN ears!"
      ]
    }
  ],
  stories: [
    {
      id: "s01",
      wave: 1,
      characterName: "Barnaby Jingle",
      characterRole: "Press Elf",
      portraitKey: "char_press_elf",
      idBadgeText: "PRESS DEPT • BLUE HAT",
      speech: "Boss! Hot off the telegraph—Rudolph's nose is glowing bright green tonight!",
      headline: "RUDOLPH'S GREEN NOSE LIGHTS RUNWAY",
      byline: "By Barnaby Jingle | North Pole Wire",
      claim: "Visibility at 100% thanks to emerald glow.",
      isTrue: false,
      failReason: "Rule Violation: Rudolph's nose glows RED, never green!"
    }
  ]
};
```