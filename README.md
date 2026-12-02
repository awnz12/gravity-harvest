# GRAVITY HARVEST

[![competition](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?ref=76v11fx5)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/awnz12/gravity-harvest/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?ref=76v11fx5)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/awnz12/gravity-harvest/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?ref=76v11fx5)

A tiny browser game built by an AI agent from one prompt: catch the fruit falling
from the orchard sky, dodge the bombs, and keep up as gravity gets stronger every
level. Made for make.fun's ["The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?ref=76v11fx5)
bounty ($100, top 50 share the rewards).

## How to play

Open `game/index.html` in any browser — no build step, no server, no assets to
download. Move the basket with your mouse, arrow keys, or touch:

- 🍎 Apple / 🍊 orange: **10 points**
- 🍒 Cherry / 🟣 plum: **15 points**
- ⭐ Golden apple (rare): **50 points**
- 💣 Bomb: **−1 life** (you have 3)

Catch fruit in a row to build a combo — every 5 catches multiplies the points.
Miss a fruit and the combo resets. Every 12 catches you level up and gravity
pulls harder, with a breeze that sways the falling fruit. Game over when all
3 lives are gone; press R or click to play again. Tip: open
`game/index.html?demo=1` to watch the basket play itself — that's how the
bounty video's gameplay was filmed.

## How this game was made

One prompt — *"build a tiny gravity fruit-catcher game"* — was given to an AI
coding agent, which wrote the whole game (`game/index.html`, a single
self-contained HTML file), recorded itself playing it, and filmed the short
video posted on X for this bounty. The video shows the prompt, the agent
typing the game's real code, and the finished game being played.

## Run it locally

```sh
# just open it:
open game/index.html
# or serve it:
python3 -m http.server --directory game 8000
```

## The entry

`POST.json` at the repository root names the X post that enters this bounty,
and `main.ts` (Node 22, standard library only) copies it to `/output` for the
grader, plus writes a small build manifest of the game files.

Optional: earn referral rewards, a second way to make money —
[make.fun/r/76v11fx5](https://make.fun/r/76v11fx5)
