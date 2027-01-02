import { gzipSync } from "node:zlib";
import { defineConfig, type Plugin } from "vite";
import { homeScreen } from "./src/home/plugin";

// Served from larshansen.dev/viking/, next to the landing page (see .github/workflows/deploy.yml).
// Each level after the first is one file, fetched when it is first needed; everything the levels
// share (the kit, the shared swatches, the map builder) stays with the page, so a level is one
// fetch. The last three levels' own swatches, and the bosses' rules, go with their level. The
// scripted routes (for `?debug&auto`) and the scripted player are files of their own, fetched
// only under `?debug&auto`; what only `?debug` needs is one more. The maze splits as it likes.
// (`<level>His`: what Loki has hung on it, since order 131, in a file of its own beside the level's and fetched with it. So is `<level>Chimes`, what he may play with there (order 134), and `<level>Fight`, how a boss's last round looks (order 149).)
const LEVEL = /\/src\/levels\/(langkaia|akershus|radhuset|slottet|holmenkollen|akerselva|nordmarka|stortinget|ekeberg|nabolaget|bygdoy|vigelandsparken|korketrekkeren|ostensjovannet|bjorvika|gamlebyen|encore)(?:His|Chimes|Rides|Fight)?\.ts$/;
const ROUTE = /\/src\/levels\/routes\/(\w+)\.ts$/;
// A level's own swatches and its boss come with it: they are imported by that level alone.
// Line 2's kit pieces come with the level that uses them (the rocking deck and the oars with Bygdøy); the
// sinking pad, which Bygdøy and Østensjøvannet both use, is a small file of its own that both fetch; so is
// `kept` (what is drawn once and copied, ADR 0036, 0041), which the levels that keep or stamp their drawing fetch,
// and the kit's dark, which Nordmarka's night and the maze's dark level both draw with; the night of a level's own
// (`render/night`) goes with the kit's dark, since Nordmarka and Vålerenga both draw theirs with it (order 33). The talk panel
// and the portraits in it (order 47, `render/talk`, `render/faces`) come with the encore, the one level that speaks so. Langkaia's
// longship and the kit's landmarks (the Barcode, the Munch) come with Langkaia, which alone draws them (order 119, ADR 0099). The rides
// that wait (order 148, `levels/waits`) come with Rådhuset, which alone has them: when a second level does, a file of their own, as `sink`.
const OWN: Record<string, string> = { "swatches/metro": "stortinget", "swatches/river": "akerselva", "swatches/ice": "holmenkollen", "levels/waits": "radhuset", kept: "kept", dark: "dark", "swatches/hill": "ekeberg", "swatches/winter": "nabolaget", "swatches/museum": "bygdoy", "swatches/park": "vigelandsparken", "swatches/sledge": "korketrekkeren", "swatches/lake": "ostensjovannet", "swatches/site": "bjorvika", "swatches/ruins": "gamlebyen", "game/serpent": "gamlebyen", "game/plough": "nabolaget", "game/troll": "nordmarka", "game/loki": "encore", "game/tune": "encore", "render/loki": "encore", "render/faces": "encore", "render/talk": "encore", "render/night": "dark", deck: "bygdoy", sink: "sink", oars: "bygdoy", "render/ship": "langkaia", landmarks: "langkaia" };
const OWNED = /\/(levels\/waits|swatches\/metro|swatches\/river|swatches\/ice|swatches\/hill|swatches\/winter|swatches\/museum|swatches\/park|swatches\/sledge|swatches\/lake|swatches\/site|swatches\/ruins|game\/serpent|game\/plough|game\/troll|game\/loki|game\/tune|render\/loki|render\/faces|render\/talk|render\/night|render\/ship|landmarks|deck|sink|oars|kept|dark)\.ts$/;

/**
 * The first script's budget (ADR 0011): the script the page loads first (the kit, the rules, the line map; Langkaia
 * until order 119) must stay under 60 kB gzipped, measured as vite reports it (zlib's gzip in the process vite runs
 * in). Over it, the build fails, so the budget is enforced and not remembered.
 */
const BUDGET_KB = 60;
function firstScriptBudget(): Plugin {
  return {
    name: "first-script-budget",
    apply: "build",
    // After vite's own plugins have finished the chunks, so this is the code that is written.
    enforce: "post",
    writeBundle(_options, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type !== "chunk" || !file.isEntry) continue;
        const kb = gzipSync(file.code).length / 1000;
        if (kb > BUDGET_KB) this.error(`The first script, ${file.fileName}, is ${kb.toFixed(2)} kB gzipped, over the ${BUDGET_KB} kB budget (ADR 0011): move what one level alone uses into its file.`);
      }
    }
  };
}

/**
 * Order 98 (ADR 0080): Vite wraps every `import()` in its preload helper even with `modulePreload: false` (order 90), where the list it
 * would fetch beside a file is empty, or holds only the page's own stylesheet, which is there already. The helper (1.0 kB of the first
 * script gzipped) then only waits a microtask and passes a failure on. It is given here as what it does: the import, its failure as it
 * comes. Undo: this plugin out of `plugins`.
 */
function plainImports(): Plugin {
  return {
    name: "plain-imports",
    apply: "build",
    enforce: "pre",
    load: (id) => (id === "\0vite/preload-helper.js" ? { code: "export const __vitePreload = (f) => f();", moduleSideEffects: false } : null)
  };
}

export default defineConfig({
  base: "/viking/",
  // On the home screen (order 110, ADR 0092): the icon, the manifest and the service worker, written into `dist` (`src/home/plugin.ts`).
  plugins: [plainImports(), firstScriptBudget(), homeScreen()],
  build: {
    // Order 90 (ADR 0072): none of Vite's preloading in the first script (its polyfill for `<link rel="modulepreload">`, 540 bytes
    // gzipped, and its helper that preloads a lazily loaded file's own imports beside it, 922). The page has only one stylesheet and no
    // preload link of its own. The cost: a file fetched later asks for the files it imports when it arrives, not with itself (a level
    // its shared pieces, one round trip later; the first scene's `feel` imports the score, which the page asks for as it starts).
    modulePreload: false,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // The maze splits as it likes, and his front and back (order 37), which only the maze draws, go with it.
          if (/\/packages\/maze\//.test(id) || /\/packages\/pixelkit\/src\/himviews\.ts$/.test(id)) return undefined;
          const route = ROUTE.exec(id);
          if (route) return route[1] === "common" ? "routes" : `${route[1]}-route`;
          if (/\/src\/game\/bot\.ts$/.test(id)) return "routes";
          // What only `?debug` needs, and the kit's pretended notch (order 37), which only it sets, and the kit's harness (order 42).
          if (/\/src\/debug\.ts$/.test(id) || /\/packages\/pixelkit\/src\/(safe|harness)\.ts$/.test(id)) return "debug";
          // What happens on Ekeberg once (order 153, ADR 0143), and in the lane in Gamle Oslo (order 154, ADR 0147): a file each; and the page over the
          // level they both have, without its painters, which are a worker's file each (and `page`, for a page without workers). Fetched only where it has not been told.
          if (/\/src\/raven\/(once|wind|takes)\.ts$/.test(id)) return "once";
          if (/\/src\/raven\/again\.ts$/.test(id)) return "again";
          // And the way home (order 157, ADR 0156): the same, with the page that is played, for the last show alone.
          // His brother, small, is in both.
          if (/\/src\/raven\/brother\.ts$/.test(id)) return "brother";
          // (What the painters of it read too is apart, for a page without workers.)
          if (/\/src\/(raven\/(home|front)|page\/playing)\.ts$/.test(id)) return "home";
          if (/\/src\/page\/(homeward|live|where)\.ts$/.test(id)) return "way";
          // Its painters, for a page without workers: in one file with the other pages' they had every level with a talk fetch `way` too.
          if (/\/src\/page\/(homepainter|park|board)\.ts$/.test(id)) return "painted";
          if (/\/src\/page\/(over|turning|pages|snow)\.ts$/.test(id)) return "over";
          // What both that and the page read, and hardly weighs anything: apart, or every talk would fetch what happens on Ekeberg, and its level, with the page's inks.
          if (/\/src\/page\/(turns|heard|said|rnd|lane)\.ts$/.test(id)) return "said";
          // (The page behind `?debug&page=` has the snow and the turning of the one over the level. In one file with the inks, every talk fetched them.)
          if (/\/src\/page\/show\.ts$/.test(id)) return "shown";
          // The story's first page (order 158, ADR 0160): the page itself, small and with nothing of the game's in it, for it is fetched beside the game by whoever
          // comes for the first time; and its painters, which are a worker's file, for a page without workers.
          if (/\/src\/page\/(first|opening)\.ts$/.test(id)) return "first";
          if (/\/src\/page\/(openpainter|high|town|ledge)\.ts$/.test(id)) return "firstpainted";
          // And what has it told again (ADR 0161): the button, with the last show.
          if (/\/src\/page\/retell\.ts$/.test(id)) return "retell";
          // A page of the story (order 147, ADR 0133): its two ravens, its pictures and its turning, fetched by `?debug&page=` alone.
          if (/\/src\/page\//.test(id)) return "page";
          // The raven in a level (order 150, ADR 0136): himself, with the levels that have places for him; and what he says with its faces' clock, only
          // where it is not said. (What of the story has been told is feel's since order 154: a level is another from its first picture by it.) Who paints the faces (`painter`, `cast`) is a worker's file of its own, and is named here for a page without workers.
          if (/\/src\/raven\/(raven|frames|word|voices)\.ts$/.test(id)) return "raven";
          if (/\/src\/raven\/(painter|cast)\.ts$/.test(id)) return "painter";
          if (/\/src\/raven\/(?!story\.)/.test(id)) return "telling";
          // The grain study (order 22, part B): only under `?debug&grain`.
          if (/\/src\/grain\//.test(id)) return "grain";
          // Walking carefully to a clicked spot in a level (order 22), and since order 90 the kit's walk to a click itself: fetched as
          // the page settles, before a first click.
          if (/\/src\/game\/careful\.ts$/.test(id) || /\/packages\/pixelkit\/src\/walkto\.ts$/.test(id)) return "careful";
          // How the line map looks: fetched on its own as the page starts.
          if (/\/src\/levels\/kart(Art|Days|Gold)\.ts$/.test(id)) return "kart";
          // The enemy looks several levels share but the first does not: fetched with the first level that has one.
          if (/\/src\/render\/looks\.ts$/.test(id)) return "looks";
          // What an enemy does because he is there (order 149): with the levels that have such enemies; how it looks, a file of its own, since
          // that needs feel's and Langkaia is drawn before feel's has come. The switch that turns it off, which two bosses read too, is the page's.
          if (/\/src\/game\/answer\.ts$/.test(id)) return "answers";
          if (/\/src\/alive\/answer\.ts$/.test(id)) return "acts";
          // What answers events (order 19), and the frames, shadows and depth that keep the picture alive (order 23):
          // fetched as the page starts, alongside the map's look.
          // The story's words (order 27) come with it, and since order 108 its way in (`render/wayin`, the beats in the game's own hand), and the page's drawing after dusk and of the rune's flight (order 33).
          // The card after a rune filled in (order 42) comes with it too, and a bubble's lines fitted to the screen (order 60). The runes as
          // pixels (`game/runecells`) too, and since order 85 the bar's runes drawn with them (`barRunes`: they were strokes).
          // The game's own letters (order 91, ADR 0073): the face and its hand (sizes, plates, the page's own words) come with it too, so
          // every word is in them from the first frame (no word drawn in the system font first). Since order 92 the newest state drawn
          // (`game/newest`): until it comes, the blend. The hand (`game/hand`, order 72) was feel's from the first, but the module was not
          // named here and so stood in the first script until order 98.
          if (/\/src\/(render\/feel|render\/glide|render\/wayin|render\/dusk|render\/finish|render\/say|render\/read|render\/letters|render\/lettering|game\/story|game\/runecells|game\/newest|game\/hand|game\/back|game\/settings)\.ts$/.test(id) || /\/src\/(alive\/|raven\/story\.ts$)/.test(id)) return "feel";
          // His frames, the feather and the frames' machinery (the kit's since order 36, so the maze draws the same man and
          // feather) go with them.
          if (/\/packages\/pixelkit\/src\/(frames|him|feather)\.ts$/.test(id)) return "feel";
          // The kit's swatches the first script never draws with, which several later files share (order 42: the feather's, the
          // tram's, the creatures'); those one level alone draws with go with it (`OWN`: the river's, the ice's).
          if (/\/packages\/pixelkit\/src\/swatches\/(feather|tram|creature)\.ts$/.test(id)) return "feel";
          // How a cannon and a drum look (the kit's `launcherart.ts`): the first script steps them, and Akershus and Slottet draw them.
          if (/\/packages\/pixelkit\/src\/launcherart\.ts$/.test(id)) return "feel";
          // A jump that keeps the speed of what it left (order 148, ADR 0129): both of his bodies have it, so it is in the first script, where
          // a play is made. (Not the page's own `keep.ts`, below.)
          if (/\/packages\/pixelkit\/src\/keep\.ts$/.test(id)) return "index";
          // The kit's synth (order 33): the page's sounds come with feel's file, which the first scene waits for.
          if (/\/packages\/pixelkit\/src\/sfx\.ts$/.test(id)) return "feel";
          // The snappy body (order 71): the page plays it from the first scene, which waits for feel's file. With it the code of its
          // corner and ledge (order 89, the kit's `assist.ts`), which only it uses.
          if (/\/packages\/pixelkit\/src\/(snappy|assist)\.ts$/.test(id)) return "feel";
          // A path carrier whose legs go at speeds of their own (order 101): in feel's file, which every level fetched later imports.
          if (/\/packages\/pixelkit\/src\/legs\.ts$/.test(id)) return "feel";
          // The touch pad and the camera's room for it (order 21): fetched on a touch screen only, with the first scene.
          if (/\/src\/(render\/pad|game\/frame)\.ts$/.test(id)) return "pad";
          // The score (order 79, ADR 0062): the theme, line 1's piece, the beds and their player, fetched as the page starts.
          if (/\/src\/game\/score\//.test(id)) return "score";
          // The listening page (order 79): only under `?listen`.
          if (/\/src\/listen\.ts$/.test(id)) return "listen";
          // Light on the phone (order 90, ADR 0072): the record of the frames, `?perf`, the pause's "how it ran" card, the idle screens'
          // rest, the screen kept awake and the quality ladder. Fetched as the page starts and never waited for.
          // Since order 110 the way back's switch (`home/away`), which light's file and `keep.ts` read.
          if (/\/src\/(render\/light|game\/(record|ladder|rest)|home\/away)\.ts$/.test(id)) return "light";
          // The page's half of the service worker (order 110, ADR 0092): fetched by light's file after a frame, not on `?debug` without `&sw`.
          if (/\/src\/keep\.ts$/.test(id)) return "keep";
          // Loki on the fjord (order 160): the figure is the show's, and where he is and what he is at is asked for by one level alone.
          if (/\/src\/show\/raft\.ts$/.test(id)) return "raft";
          // Loki from afar (order 128, ADR 0106): the show at Langkaia, asked for by feel's file after the level's first picture, once a browser.
          if (/\/src\/show\//.test(id)) return "show";
          if (/\/src\/render\/settings\.ts$/.test(id)) return "settings";
          // The shield's rules and drawing: fetched when he has it, or goes where it is given.
          if (/\/src\/game\/shield\.ts$/.test(id)) return "shield";
          // The help line's words for a gamepad (order 97): fetched the first time a pad is used.
          if (/\/src\/game\/gamepad\.ts$/.test(id)) return "gamepad";
          // What opens the mound over the page and takes it away (order 98): fetched with the maze's own files as he walks in.
          if (/\/src\/mound\.ts$/.test(id)) return "mound";
          const level = LEVEL.exec(id);
          const owned = OWNED.exec(id);
          return level ? level[1] : owned ? OWN[owned[1]] : "index";
        }
      }
    }
  }
});
