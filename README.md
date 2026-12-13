# #108 Type Flow — Intermediate

A typing-speed test with live WPM and accuracy — one offline HTML file.

## Features
- Three levels: Easy (short words), Medium (sentences), Hard (numbers, symbols, code-like text); 30/60/120-second durations.
- Per-character live highlighting (correct / wrong / current cursor).
- Live stats: time left, WPM (correct chars ÷ 5 ÷ minutes), accuracy (correct keystrokes ÷ total keystrokes), chars typed.
- Timer starts on your first keystroke; test ends on time-up or text completion.
- Results history with best WPM, persisted in localStorage; clear-history button; empty state.

## Run
Open `index.html` in any browser (works from `file://`, fully offline). Best with a physical keyboard.

## Tech
Vanilla HTML/CSS/JavaScript, localStorage.

## Limits
- Fixed set of practice texts (10 total) — no custom text or online leaderboard.
- Backspacing fixes characters but accuracy counts every keystroke, including corrected mistakes.

Built by MITHAIGHAR TOUFIQ
