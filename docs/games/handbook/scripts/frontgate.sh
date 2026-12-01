#!/bin/bash
# frontgate.sh <checkout> <outname>: the front page's 28 pictures, taken from a preview of its build on port 5180, compared byte for
# byte with the reference pictures. Prints the comparison's last line ("28 of 28 byte-identical" when nothing changed).
#
#   S     where its output goes: <S>/<outname>/ (the pictures) and <S>/<outname>.log. Default: ~/.cache/claude-scratch-larshansen/review
#   REF   the reference pictures. Default: the copy on disk, ~/.cache/claude-scratch-larshansen/front-reference/shots-before-jernhaugen,
#         or /tmp/shots-before-jernhaugen when that copy is missing (/tmp is RAM: gone at a reboot). Only read, never written.
#   URLS  the 28 addresses, a line each. Default: front-urls.txt beside this script (the `:5180` lines of /tmp/shots-urls.txt).
#
# Serve the front page first: build it (`bun run build` at the root, or in apps/landing) and run, in apps/landing,
# `./node_modules/.bin/vite preview --port 5180 --strictPort` (review.sh does both). handbook/resources.md says how the references
# were taken and how to take them again, should both copies be lost.
HERE="$(cd "$(dirname "$0")" && pwd)"
S=${S:-$HOME/.cache/claude-scratch-larshansen/review}
CACHED=$HOME/.cache/claude-scratch-larshansen/front-reference/shots-before-jernhaugen
if [ -z "$REF" ]; then
  if [ -d "$CACHED" ]; then REF=$CACHED; else REF=/tmp/shots-before-jernhaugen; fi
fi
URLS=${URLS:-$HERE/front-urls.txt}
fail() { echo "frontgate: $*" >&2; echo "front page: not checked ($*)"; exit 2; }
[ -n "$1" ] && [ -n "$2" ] || fail "give it a checkout and a name for the pictures: frontgate.sh <checkout> <outname>"
[ -d "$1/tools" ] || fail "no checkout at $1 (its tools/shots.ts takes the pictures)"
[ -d "$REF" ] || fail "no reference pictures at $REF (the copy on disk belongs at $CACHED); resources.md says how to take them again"
[ "$(ls "$REF"/*.png 2>/dev/null | wc -l)" -eq 28 ] || fail "$REF does not hold 28 pictures"
[ -f "$URLS" ] || fail "no list of addresses at $URLS"
command -v firefox > /dev/null || fail "no firefox to take the pictures with"
command -v python3 > /dev/null && python3 -c "import PIL" 2> /dev/null || fail "python3 with PIL is needed to compare the pictures"
curl -s -o /dev/null --max-time 5 http://localhost:5180/ || fail "nothing is served on port 5180: serve the front page's build there first"
mkdir -p "$S" || fail "cannot write to $S"
cd "$1" || exit 2
mapfile -t urls < <(grep ':5180' "$URLS")
[ "${#urls[@]}" -eq 28 ] || fail "$URLS holds ${#urls[@]} addresses on port 5180, not 28"
bun tools/shots.ts "$S/$2" "${urls[@]}" > "$S/$2.log" 2>&1
python3 "$HERE/cmpfront.py" "$REF" "$S/$2" | tail -1
