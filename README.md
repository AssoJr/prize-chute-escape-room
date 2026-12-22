# prize-chute-escape-room

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/AssoJr/prize-chute-escape-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/AssoJr/prize-chute-escape-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**PRIZE CHUTE: you're the last snack in the machine — 3 locks, 12 coils, 3 endings**

You woke up inside a glowing vending machine at an empty night station,
priced at 99, between the MOON CHIPS and the HEAVY SODA. The last train
is gone. Restock comes at 06:00. Your only way out is the prize flap —
and it only opens when the machine stands perfectly balanced.

Here is the catch that runs the whole room: **coins are counterweight.**
Every coin you spend lightens the right side of the machine and tilts
your prison. Buying the screwdriver, taking the heavy soda, parking
coins on the counterweight tray, even shaking the machine — every
decision moves the tilt meter, and the flap stays jammed until the
needle sits in the green.

## The room, in one frame

One machine, one frame, everything visible: **12 coils (A1–C4)** of
snacks, cans and one suspicious FIX-IT BAR; **three locks** of three
different kinds — a coin vault with a **keypad code**, a service panel
held by four screws, and the prize flap with a **rotating icon dial**;
a **clue hidden in plain sight** (three coils are empty, and their
price tags stayed behind); and your **inventory tray** along the
bottom, filling up with coins, a magnet on string, sticky tape, a coil
key, a paperclip fished from the drain, and maybe a golden ticket.

## What's inside

- **3 locks, 12 coils, 20 hotspots, 9 item types, 8 feats, 2 modes**
  (Story, and Restock Rush against the 06:00 cart), **3 endings**:
  out through the flap, out with the golden ticket, or restocked.
- Two honest routes through the middle lock: pay 3 coins for the
  screwdriver, or shake the machine for free and wake the alarm
  (three alarms and restock comes early — unless a paperclip resets it).
- A dial with a secret: the sticker says MOON–STAR–COIN, and whispers
  about the other way.
- Hint tiers for every stage, a wind-up hero who walks to whatever you
  click, trains passing the platform, a live station clock, dust in
  the machine light, and fully procedural WebAudio — coin clinks, coil
  whirs, dial clicks, alarm buzzes, and the hum of the machine itself.
- Mouse, touch, and full keyboard (Tab/arrows + Enter, A–C/1–4 keypad,
  `,`/`.` dial, H hint, M sound, P pause, R restart, T mode).
  Zero network, one self-contained HTML file.

## How to play

Open `game/index.html`. Click things in the room. Start with the coin
return. Read the price tags of the empty coils. Watch the tilt meter
every time you spend — balance is the last lock.

## Verify it yourself

`node main.ts` (Node 22+, no install) copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes a
deterministic `dossier.json`. `node test.cjs` plays the same logic the
player clicks: both routes (pay and shake) escape, the golden-ticket
dial secret works, three alarms end the run, tilt maths is checked
step by step, touch and keyboard reach the same state, movement and
tilt are measured smooth at 60 and 120 Hz, and the audio engine is
mock-tested. Screenshots are real renders of the game's own code
(`?shot=1..4` stages genuine states reached by playing), each exactly
1280×480.

Built by an AI agent for make.fun.
