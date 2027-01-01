#!/usr/bin/env bash
# Runs all robots at the same time and prints pass or fail for each.  tools/robots/run.sh [name filter]
#   JOBS=4           how many at once, each with one Chrome
#   BROWSER_SLOT=…   a command put in front of every robot that opens a browser, for example a limiter shared by a whole machine
#   LOGS=folder      where the full output goes (default: a new temporary folder)
set -u
cd "$(dirname "$(readlink -f "$0")")"
unset PORT PUBLIC_PORT CHROME_PORT # every robot takes its own free ports
LOGS=${LOGS:-$(mktemp -d -t faks-robots-XXXXXX)} JOBS=${JOBS:-4} ONLY=${1:-.}
mkdir -p "$LOGS"; rm -f "$LOGS"/*.log

one() { # name, command …
  local name=$1 from=$SECONDS slot=${BROWSER_SLOT:-}; shift
  case $name in maths|isolation) slot="" ;; esac # no browser
  if $slot timeout 1800 node "$@" >"$LOGS/$name.log" 2>&1; then echo "PASS  $name  $((SECONDS - from)) s"
  else echo "FAIL  $name  $((SECONDS - from)) s  $LOGS/$name.log"; grep -A12 -m6 FAIL "$LOGS/$name.log" | grep -v '  ok ' | head -8 | cut -c1-400; [ -s "$LOGS/$name.log" ] && return 1 || { echo "      no output"; return 1; }; fi
}

plan() {
  echo maths maths.mjs
  echo isolation isolation.mjs
  echo devices devices.mjs
  for w in 390 1400; do
    for i in 1 2 3; do echo "solve-$w-$i" solve.mjs --width $w --part $i/3; done
    echo "tutor-$w" tutor.mjs --width $w
  done
  echo solve-no-server solve.mjs --file mat-1 ks-1 oe-1
  echo touch-phone touch.mjs
  echo touch-small-phone touch.mjs --width 360 --height 640
  echo touch-computer touch.mjs --width 1400 --height 900
  for w in 360 390 768 1024; do echo "narrow-$w" narrow.mjs --widths $w; done
  echo speed speed.mjs --runs 3
}

bad=0
while read -r line; do
  name=${line%% *}; [[ $name =~ $ONLY ]] || continue
  while [ "$(jobs -rp | wc -l)" -ge "$JOBS" ]; do wait -n || bad=$((bad + 1)); done
  # shellcheck disable=SC2086
  one $line </dev/null &
done < <(plan)
while [ -n "$(jobs -p)" ]; do wait -n; code=$?; [ $code -eq 127 ] && break; [ $code -eq 0 ] || bad=$((bad + 1)); done
if [ $bad -eq 0 ]; then echo "ALL PASS  logs in $LOGS"; else echo "$bad FAILED  logs in $LOGS"; exit 1; fi
