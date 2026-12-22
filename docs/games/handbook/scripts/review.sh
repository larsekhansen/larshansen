#!/bin/bash
# review.sh <name> [<folder>]: the planner's check of a hand-back, on the checkout this script is in (the main checkout). In order:
# tsc in each app and package and from the root (the workspace's own TypeScript), `bun test` in the four packages, the root build,
# the viking page's first script by GNU gzip, the front page's 28 pictures against the references (frontgate.sh), and every address
# in handbook/for-lars.md opened against the build (apps/viking/tools/links.ts); then how many headless Firefoxes are left.
# Takes about fifteen minutes on the Pi, most of it the viking suite (about 250 s) and the addresses (about 8 s each).
#
#   <folder>, or S   where its output goes. Default: ~/.cache/claude-scratch-larshansen/review
#                    <folder>/<name>-check.txt (all of it; also printed as it goes), <folder>/front-<name>/ and <folder>/links-<name>/
#   REF, URLS        passed on to frontgate.sh (the reference pictures and their addresses)
#
# It serves the builds on ports 5180 (the front page), 5184 (the viking page) and 5185 (the maze's page) and stops them again by
# port; it fails at once, with a sentence, if one of those is in use or something it needs is missing. It writes nothing in the
# checkout but what `bun run build` writes (each app's dist/).
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$(cd "$HERE/../../../.." && pwd)"
NAME=$1
S=${2:-${S:-$HOME/.cache/claude-scratch-larshansen/review}}
export S
fail() { echo "review: $*" >&2; exit 2; }
[ -n "$NAME" ] || fail "give it a name for this check: review.sh <name> [<folder for its output>]"
[ -f "$R/apps/viking/package.json" ] || fail "no checkout at $R"
command -v bun > /dev/null || fail "no bun on the PATH"
command -v gzip > /dev/null || fail "no gzip on the PATH"
command -v fuser > /dev/null || fail "no fuser (psmisc) to stop the previews by port"
TSC=$R/apps/viking/node_modules/.bin/tsc
[ -x "$TSC" ] || fail "no TypeScript at $TSC: the workspace's install is missing (bun install --frozen-lockfile, which needs the network)"
for d in apps/landing apps/viking apps/iron-maze; do
  [ -x "$R/$d/node_modules/.bin/vite" ] || fail "no vite in $d/node_modules: the workspace's install is missing"
done
for port in 5180 5184 5185 5196; do
  ss -ltn 2> /dev/null | grep -q ":$port " && fail "port $port is in use: stop what serves there first (fuser -k $port/tcp), if it is yours"
done
mkdir -p "$S" || fail "cannot write to $S"
OUT=$S/$NAME-check.txt

serve() { # serve <app> <port>: its dist/ previewed on the port, in the background, until stopped by port.
  (cd "$R/$1" && setsid -f nohup ./node_modules/.bin/vite preview --port "$2" --strictPort > "$S/preview-$2.log" 2>&1 < /dev/null)
  for _ in $(seq 1 30); do curl -s -o /dev/null --max-time 2 "http://localhost:$2/" && return 0; sleep 1; done
  echo "could not serve $1 on $2 (see $S/preview-$2.log)"
  return 1
}
took() { echo "$(($(date +%s) - $1)) s"; }

{
  echo "== review $NAME: $(git -C "$R" branch --show-current) at $(git -C "$R" rev-parse --short HEAD), $(date '+%Y-%m-%d %H:%M')"
  echo "== tsc ($($TSC --version))"
  for p in packages/pixelkit packages/maze apps/landing apps/iron-maze apps/viking; do
    out=$(cd "$R/$p" && $TSC --noEmit 2>&1); rc=$?
    echo "   inside $p: exit $rc $(echo "$out" | tail -3)"
    out=$(cd "$R" && $TSC --noEmit -p "$p" 2>&1); rc=$?
    echo "   from the root, -p $p: exit $rc $(echo "$out" | tail -3)"
  done
  # Order 121 (#427 item 4): the viking page's tools (`tools/hear.ts` and the rest) have a tsconfig of their own; the app's covers `src`.
  out=$(cd "$R/apps/viking" && $TSC --noEmit -p tools 2>&1); rc=$?
  echo "   inside apps/viking, -p tools: exit $rc $(echo "$out" | tail -3)"
  for p in packages/pixelkit packages/maze apps/landing apps/viking; do
    t0=$(date +%s)
    echo "== bun test $p"
    (cd "$R/$p" && bun test 2>&1 | grep -E '^ *[0-9]+ (pass|fail)$|^Ran |^\(fail\)')
    echo "   $(took "$t0")"
  done
  # Order 121 (#421 item 4): the bar and the map's boards in the system font too (the plain links, or the letters' file not coming),
  # which the default run, in the game's letters, does not measure (order 118's lesson).
  t0=$(date +%s)
  echo "== bun test apps/viking, the bar and the map in the system font (TYPE=system)"
  (cd "$R/apps/viking" && TYPE=system bun test src/game/frame.test.ts src/levels/kart.test.ts 2>&1 | grep -E '^ *[0-9]+ (pass|fail)$|^Ran |^\(fail\)')
  echo "   $(took "$t0")"
  echo "== build"
  (cd "$R" && bun run build 2>&1 | grep -E "index-.*\.js|error|Error" | tail -8)
  echo "first script bytes (GNU gzip): $(gzip -c "$R"/apps/viking/dist/assets/index-*.js | wc -c) (the orders' ceiling 58,500; the build stops at 60 kB)"
  if serve apps/landing 5180; then
    echo "front page: $(bash "$HERE/frontgate.sh" "$R" "front-$NAME")"
  fi
  fuser -k 5180/tcp > /dev/null 2>&1
  if serve apps/viking 5184 && serve apps/iron-maze 5185; then
    t0=$(date +%s)
    (cd "$R/apps/viking" && bun tools/links.ts --viking=http://localhost:5184 --maze=http://localhost:5185 "$S/links-$NAME" > "$S/links-$NAME.log" 2>&1)
    echo "for-lars.md's addresses: $(tail -1 "$S/links-$NAME.log") ($(took "$t0"); each line in $S/links-$NAME.log)"
    grep -E '^(FAILED|FORM)' "$S/links-$NAME.log"
  fi
  fuser -k 5184/tcp 5185/tcp > /dev/null 2>&1
  echo "headless firefox still running: $(pgrep -c -f 'firefox --headless')"
  echo FINISHED
} 2>&1 | tee "$OUT"
