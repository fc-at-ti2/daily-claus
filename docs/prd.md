# Product Requirements Document (PRD)

## 1. Vision & Hook
It is 11:30 PM on Christmas Eve. You are the Chief Fact-Checker at *The Daily Claus*, the North Pole's #1 newspaper. Characters line up at your editorial window pitching front-page stories. Spot the fake news, typos, and Grinch sabotage before midnight.

## 2. Target Experience
- **Session Length:** 90 seconds per shift (high replayability).
- **Tone:** Cozy, witty, festive satire (think *Papers, Please* meets *The Santa Clause*).
- **Platform:** Desktop browser (1280×720 aspect ratio).

## 3. Core Gameplay Loop
1. A North Pole character slides into the Pitch Booth with a speech bubble and Press ID badge.
2. Their draft story card slides onto the Center Desk.
3. The player cross-checks the character, ID badge, and story claims against the **North Pole Rulebook** on the right.
4. The player stamps **PUBLISH** (Approve) or **SPIKE** (Reject).
5. Immediate feedback:
   - **Correct:** Score increases (+100 × streak), green/gold feedback, next story slides in.
   - **Incorrect:** Lose 1 Candy-Cane Strike (3 max), brief red feedback showing the *exact reason* they missed it, streak resets.
6. Shift ends when the 90-second timer hits zero (Win / Edition Published) or 3 Strikes are reached (Fired / Front Page Scandal).

## 4. Escalation (3 Waves)
- **Wave 1 (Stories 1–5):** Basic factual contradictions against Tab 1 (`[Sleigh & Facts]`).
- **Wave 2 (Stories 6–12):** Department & hat-color authorization checks against Tab 2 (`[Staff IDs]`).
- **Wave 3 (Stories 13+):** Breaking Editorial Bulletins on Tab 3 (`[Urgent Alerts]`) that introduce mid-shift bans or Grinch disguise checks.

## 5. Out of Scope (Non-Goals for 1-Day Build)
- No multiplayer or backend leaderboards (use `localStorage` for High Score only).
- No multi-frame sprite sheet animations (use Phaser tweens only).
- No mobile touch-drag optimization (click/tap works naturally, desktop is primary).
- No save/resume mid-shift.