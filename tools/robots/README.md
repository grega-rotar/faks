# Robots

They play the app in a headless Chrome: node 22.13 or newer (tested with 26), `google-chrome` (or `CHROME=command`), no packages. Every robot starts its own test copy of `server/server.mjs` with free ports, its own progress in a temporary folder, a fake tutor and fake pictures, and removes it all at the end. Node's permission flags keep that server from writing anywhere else, so the real progress is safe (`isolation.mjs` proves it). Several people can run them at the same time.

| Run | What it does |
|---|---|
| `./run.sh [name]` | all robots at once, pass or fail for each. `JOBS=4` at a time, output in `LOGS=folder` |
| `node test-server.mjs` | only the test copy, prints its address, Ctrl+C removes it. `PORT` and `PUBLIC_PORT` choose the ports |
| `node solve.mjs [--width 390] [--file] [mat-1 …]` | solves every problem with wrong and right answers, `--file` without a server |
| `node devices.mjs` | a phone and a computer share progress, also without a connection |
| `node tutor.mjs [--width 390]` | explanations in place, live figures, pictures, chats, long texts |
| `node touch.mjs [--width 1400 --height 900]` | real pinch, swipe, wheel, keys and typing |
| `node narrow.mjs [--widths 360,390]` | every page and problem, nothing may stick out of the screen |
| `node tour.mjs --out folder [--width 390 --height 844] [--dark] [--sheet] [name]` | screenshots of every page and state, `--list` prints their names |
| `node speed.mjs [--limit]` | first paint, work per frame while a surface turns, jumps; without `--limit` it only measures and always passes |
| `node maths.mjs`, `node isolation.mjs` | typed maths; safety of the test copy and the password. No browser |

**When the markup changes**, correct the selectors in `app-map.js`. The robots know the app only through it (a few buttons of past questions and exams are also named in `tour.mjs` and `devices.mjs`).

**On a shared machine** put a limiter in front of every robot that opens a browser: `BROWSER_SLOT="/path/to/limiter" ./run.sh`, or for one robot `/path/to/limiter node solve.mjs`. One robot is one Chrome.

All pages believe it is 5 January 2027, so pictures from different days can be compared (`tour.mjs --date`).
