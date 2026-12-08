# From a phone, over ssh

How to see where the games stand and carry on, from a terminal on the
Pi (the checkout: /home/lars/projects/larshansen). Order 59; nothing
here needs a session's scratch folder.

## Read first

1. CLAUDE.md at the root (pushing to main deploys; Bun only).
2. docs/games/handbook/start-here.md, then roadmap.md ("In flight",
   "Next"); what each past round did and left: history.md.
3. docs/games/handbook/for-lars.md: what Lars is asked, with an address
   for each place.
4. The last order in docs/games/orders/ and its after.md under
   apps/viking/tools/review/oNN/.

In a terminal, `less -S <file>` keeps long table rows on one line.
## Where things stand

    cd /home/lars/projects/larshansen
    git fetch origin && git status -sb && git log --oneline HEAD..origin/main
    git log --oneline -5 origin/main
    gh run list --limit 3        # the last deploys, green or red

The live build's name, to compare with a local build's:

    curl -s https://larshansen.dev/viking/ | grep -o 'index-[A-Za-z0-9_-]*\.js'
    ls apps/viking/dist/assets/ | grep '^index-.*\.js$'

## The checks, and how long they take on the Pi

All at once (about fifteen minutes): tsc everywhere, the four test suites,
the build, the first script's size, the front page's 28 pictures and
every address in for-lars.md:

    bash docs/games/handbook/scripts/review.sh <name>

It writes ~/.cache/claude-scratch-larshansen/review/<name>-check.txt
and prints it as it goes. Wanted: every tsc "exit 0", every suite
"0 fail", the first script under 60,000 bytes, "28 of 28
byte-identical", "N of N addresses came up as named". It says in a
sentence what is missing if it cannot run (a port in use, no
reference pictures, no install).

One at a time, from the app's folder:

    cd apps/viking && bun test             # about 214 s; 4 cores, all busy
    cd packages/maze && bun test           # about 6 s
    cd packages/pixelkit && bun test       # under a second
    cd apps/viking && bun test src/game/faults.test.ts   # one file
    bun run build                          # at the root, under a minute

Only the front page (serve its build on 5180 first; review.sh does):

    bash docs/games/handbook/scripts/frontgate.sh "$PWD" front-now

Only Lars's addresses (serve the builds on 5184 and 5185 first, from
apps/viking and apps/iron-maze: ./node_modules/.bin/vite preview
--port 5184 --strictPort; about 8 s an address):

    cd apps/viking && bun tools/links.ts ~/.cache/claude-scratch-larshansen/links
    cd apps/viking && bun tools/links.ts --form     # the page alone, a second

Stop a preview by its port, never by name: fuser -k 5184/tcp. Run the
whole viking suite alone, on a tree that holds still: beside a build
or a picture batch it is slower and can time out.

## The two bodies (ADR 0059)

The viking game plays the snappy body unless told; the classic one
(the front page's and the maze's) is one switch away. To ask for
each:

- In the game: the line map's "Feel" button, or the address:
  https://larshansen.dev/viking/?feel=classic (or ?feel=snappy);
  the page remembers it. With ?debug the same: &feel=classic.
- ?debug&auto plays the route of the body on: the snappy body's
  own where a level has one (SNAPPY_OWN in levels/routes.ts).
- The review's tools, in apps/viking/tools/review: the classic
  body unless FEEL=snappy, the classic routes unless ROUTES=snappy
  (the sloppy player's whole command is in playbook.md):

    FEEL=snappy ROUTES=snappy bun --no-install fresh.ts levels=langkaia

- The suite proves the snappy body's reach and dead ends; the
  classic body's alone (about two minutes, from apps/viking):

    REACH=classic bun test src/levels/levels.test.ts -t "classic:"

## Pictures

- Each round's pictures: ~/.cache/claude-scratch-larshansen/oNN/
  (shots/, links/, figures/), on disk. LEVELS.html's are in
  docs/games/shots/.
- The front page's references: ~/.cache/claude-scratch-larshansen/
  front-reference/shots-before-jernhaugen/ (28), and a copy in
  /tmp/shots-before-jernhaugen/ until a reboot. resources.md says how
  to take them again.

To look at one with no screen, in the terminal (24-bit colour, two
pixels to a character; about 50 columns on a phone held upright):

    python3 docs/games/handbook/scripts/look.py <picture.png> 50
    python3 docs/games/handbook/scripts/look.py <picture.png> 60 0,300,390,600

Or serve a folder to the phone on the same wifi, and stop it after:

    python3 -m http.server 8000 --bind 0.0.0.0 --directory <folder>
    # then http://rpi.local:8000/ on the phone; Ctrl-C to stop

A picture of the game: build, serve on 5184, then

    bun tools/shots.ts --size=390x844 <folder> \
      "http://localhost:5184/viking/?debug&level=slottet&steps=1"

(--wait=30000 for ?debug&auto; resources.md lists the debug options.)

## Hearing the sounds

Nothing on the Pi has played the game's sounds (headless Firefox
plays none), but since order 70 they can be made into files: every
sound and every state of the encore's tune as a WAV, and tour.wav,
all of them in the order he meets them, a second apart, the tune
last (about three minutes; tour.txt says what plays when). One
command, from the checkout, about a minute:

    cd apps/viking && bun tools/hear.ts --wav ~/.cache/claude-scratch-larshansen/o70/wav

They are at the game's own level, not raised: turn the volume up
as for the game. What each one measures:
apps/viking/tools/review/o70/sounds.md.

On the Pi (aplay, pw-play, ffplay and vlc are installed; its only
outputs are its two HDMI ports, so a screen or speaker on HDMI; not
tried by order 70, which had nothing to listen with):

    aplay ~/.cache/claude-scratch-larshansen/o70/wav/tour.wav

To a phone over ssh, from the phone's terminal (Termux, say):

    scp -r lars@rpi.local:.cache/claude-scratch-larshansen/o70/wav .

Or play them in the phone's browser on the same wifi:

    python3 -m http.server 8000 --bind 0.0.0.0 --directory ~/.cache/claude-scratch-larshansen/o70/wav
    # then http://rpi.local:8000/tour.wav on the phone; Ctrl-C to stop

## Housekeeping

    ps -eo pid,etimes,rss,args | grep "firefox --headless" | grep -v grep
    ss -ltnp | grep -E ":51[89][0-9]"      # previews left running
    df -h /tmp; free -m                     # /tmp is RAM

Every headless Firefox on this Pi is a session's (Lars uses Falkon).
One minutes old has hung: kill it by its PID.

Safe to delete:

- ~/.cache/claude-scratch-larshansen/oNN/ of a merged round (its
  after.md names what is in it; keep front-reference/ and ref/).
- /tmp/tmp-*.xpi, /tmp/perf-*, /tmp/hand-*, /tmp/links-* left by
  headless Firefox; merged local branches (git branch --merged).
- Each app's dist/ (a build makes it again).

Never touch:

- post/ (Lars's own, untracked), infra/, .github/, apps/landing.
- ~/.cache/claude-scratch-larshansen/front-reference/ and
  /tmp/shots-before-jernhaugen/: read them, never write.
- main: work on a branch; a push to main deploys.
- Falkon, foot, Home Assistant, dockerd, the actions runner.
