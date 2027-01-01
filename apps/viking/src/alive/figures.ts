import { newPlay } from "../game/play";
import { BUILT, ENCORE_STOP, LINE, loadLevel } from "../levels/index";
import type { LevelDef } from "../levels/types";
import { lookName } from "./census";
import { answersOf, figureOf } from "./answers";

// For the tools and the tests only (order 35), never imported by the page: every figure the game draws, by the game's own
// tables, with its name as a player would say it in both languages. `tools/figures.ts` draws each as a sheet at four
// times size and writes `figures.json` from this list; `alive/figures.test.ts` holds that every kind any level uses is in
// it, and `alive/props.test.ts` that every prop kind a level draws has a name. A new enemy, carrier, thrower or level is
// listed by itself; only its name has to be written here (the tests say which is missing).

/** What a figure is: him, an enemy's look, a boss, what carries him in a level, what a thrower throws, a pickup or a thing, a harmless mover, a prop, the maze's, a portrait in the talk panel (order 47), what answers him (order 54: a bird, a plant, a rope). */
export type FigureGroup = "him" | "enemy" | "boss" | "carrier" | "thrown" | "pickup" | "harmless" | "prop" | "maze" | "portrait" | "answer" | "map";

export interface FigureKind {
  /** The sheet's file, without `.png`: the group and the kind. */
  file: string;
  group: FigureGroup;
  /** The kind as the game's tables name it: an enemy's look (`lookName`), a level's id, a thrower's look, a prop's kind. */
  kind: string;
  /** The levels it is met in, in line order (the encore last). */
  levels: string[];
}

type Words = { en: string; nb: string };
const n = (en: string, nb: string): Words => ({ en, nb });

/** Every figure's name as a player would say it, by its file. */
export const FIGURE_NAMES: Record<string, Words> = {
  him: n("the viking", "vikingen"),
  // The maze, Jernhaugen (order 36): what it draws, met in the mound (`jernhaugen`), drawn by `@larshansen/maze`.
  "maze-him": n("the viking in the mound, with his torch", "vikingen i haugen, med fakkelen"),
  "maze-ghost": n("the ghost of your best run", "gjenferdet av beste runde"),
  "maze-adder": n("an adder", "en hoggorm"),
  "maze-raven": n("the raven", "ravnen"),
  "maze-stone": n("a standing stone", "en bautastein"),
  "maze-key": n("the rune key", "runenøkkelen"),
  "maze-portal": n("a teleport stone", "en flyttestein"),
  "maze-dweller": n("the mound-dweller", "haugbonden"),
  // Order 65: the mound's own ground and floor as order 57 drew them, on the page with its figures.
  "maze-hill": n("the mound's earth round its corridors", "haugens jord rundt gangene"),
  "maze-slab": n("a slab of the rotten floor", "en helle i det råtne gulvet"),
  // Order 65: the line map's own pieces (order 57), met on the map (`kart`).
  "map-barrow": n("the mound on the line map, an old barrow", "haugen på linjekartet, en gammel gravhaug"),
  "map-longship": n("the longship at anchor at the end of the line", "langskipet for anker ved enden av linja"),
  "map-hoarding": n("the hoarding across line 2", "byggegjerdet over linje 2"),
  "map-embankment": n("the embankment under the branch to the mound", "fyllingen under sidesporet til haugen"),
  // What answers him (order 54): birds that lift off, plants that bend aside, a rope that swings.
  "answer-jackdaw": n("jackdaw", "kaie"),
  "answer-sparrow": n("house sparrow", "gråspurv"),
  "answer-coal tit": n("coal tit", "svartmeis"),
  "answer-grass": n("grass and weeds that bend aside", "gress og ugress som bøyer seg til side"),
  "answer-fern": n("fern that bends aside", "bregne som bøyer seg til side"),
  "answer-rope": n("rope barrier that swings", "tausperring som svinger"),
  // Order 55: more birds and plants of their places.
  "answer-pigeon": n("feral pigeon", "bydue"),
  "answer-blackbird": n("blackbird", "svarttrost"),
  "answer-gull": n("gull on a bollard", "måke på en pullert"),
  "answer-mallard drake": n("mallards, a drake and a duck, that paddle off", "stokkender, andrik og and, som padler unna"),
  "answer-bank plants": n("plants on a river bank that bend aside", "planter på elvebredden som bøyer seg til side"),
  // Order 66: the quiet places.
  "answer-dipper": n("dipper", "fossekall"),
  "answer-white wagtail": n("white wagtail", "linerle"),
  "answer-fieldfare": n("fieldfare", "gråtrost"),
  "answer-eider drake": n("eiders, a drake and a duck, that paddle off", "ærfugler, ærfuglstegg og ærfugl, som padler unna"),
  // The enemies, by look (as the census names them).
  "enemy-pigeon": n("pigeon", "due"),
  "enemy-pigeonfly": n("pigeon in flight", "flygende due"),
  "enemy-gull": n("gull", "måke"),
  "enemy-gull (thrower)": n("gull with chips", "måke med pommes frites"),
  "enemy-nester": n("nesting gull", "hekkende måke"),
  "enemy-rat": n("rat", "rotte"),
  "enemy-trackrat": n("track rat", "skinnerotte"),
  "enemy-brazier": n("brazier", "fyrfat"),
  "enemy-guard": n("fortress guard", "festningsvakt"),
  "enemy-guard (the bishop's)": n("the bishop's guard", "bispens vakt"),
  "enemy-crow": n("crow", "kråke"),
  "enemy-magpie": n("magpie", "skjære"),
  "enemy-scooter": n("e-scooter", "elsparkesykkel"),
  "enemy-hotdog": n("hot-dog cart", "pølsebod"),
  "enemy-kid": n("kid with snowballs", "unge med snøballer"),
  "enemy-fox": n("fox", "rev"),
  "enemy-grill": n("disposable grill", "engangsgrill"),
  "enemy-hedgehog": n("hedgehog", "pinnsvin"),
  // Figures of their place's own (order 47), each in another look's box and behaviour (`drawAs`).
  "enemy-hare": n("mountain hare", "fjellhare"),
  "enemy-bicycle": n("commuter's bicycle", "pendlersykkel"),
  "enemy-balloons": n("balloon cart", "ballongvogn"),
  "enemy-forklift": n("forklift", "gaffeltruck"),
  "enemy-salmon": n("salmon", "laks"),
  "enemy-duck": n("mallard", "stokkand"),
  "enemy-coot": n("coot", "sothøne"),
  "enemy-swan": n("swan", "svane"),
  "enemy-goose": n("goose", "gås"),
  "enemy-wasp": n("wasp", "veps"),
  "enemy-owl": n("owl", "ugle"),
  "enemy-bat": n("bat", "flaggermus"),
  "enemy-squirrel": n("squirrel", "ekorn"),
  "enemy-anthill": n("anthill", "maurtue"),
  "enemy-trolley": n("shopping trolley", "handlevogn"),
  "enemy-umbrella": n("umbrella", "paraply"),
  "enemy-cat": n("cat", "katt"),
  "enemy-dog": n("dog", "hund"),
  "enemy-crab": n("crab", "krabbe"),
  "enemy-penguin": n("penguin", "pingvin"),
  "enemy-slinger": n("viking with a sling", "viking med slynge"),
  "enemy-statue": n("granite statue", "granittstatue"),
  "enemy-bronze": n("bronze statue", "bronsestatue"),
  "enemy-boy": n("the Angry Boy", "Sinnataggen"),
  "enemy-ringer": n("ring-throwers", "ringkastere"),
  "enemy-sledger": n("sledger", "aker"),
  "enemy-riveter": n("riveter", "naglearbeider"),
  "enemy-archer": n("archer", "bueskytter"),
  // The bosses.
  "boss-troll": n("the troll", "trollet"),
  "boss-plough": n("the snow plough", "brøytebilen"),
  "boss-serpent": n("the sea serpent", "sjøormen"),
  "boss-loki": n("Loki", "Loke"),
  // The portraits in the talk panel (order 47, ADR 0057): each expression in a row, a row a stage of the fight.
  "portrait-loki": n("Loki talking: smug, delighted, outraged, wounded, scheming, shouting", "Loke som snakker: selvgod, henrykt, rasende, såret, lurende, roper"),
  "portrait-hero": n("the viking listening: calm, surprised, set, pleased", "vikingen som lytter: rolig, overrasket, bestemt, fornøyd"),
  // The raven's, in the mound (order 48): the maze's talk panel.
  "portrait-raven": n("the raven talking: dry, sharp, pleased", "ravnen som snakker: tørr, skarp, fornøyd"),
  // What carries him, a level at a time.
  "carrier-langkaia": n("the rafts and the rowing boat", "flåtene og robåten"),
  "carrier-akershus": n("the hoist", "heisen"),
  "carrier-radhuset": n("the ferry, the tower lift, the bell and the clock's hands", "ferja, tårnheisen, klokka og viserne"),
  "carrier-slottet": n("the banners and the Guard", "fanene og Garden"),
  "carrier-holmenkollen": n("the chairlift and the tower lift", "stolheisen og tårnheisen"),
  "carrier-akerselva": n("the logs and the water wheel's buckets", "tømmerstokkene og vannhjulets bøtter"),
  "carrier-nordmarka": n("the moose", "elgen"),
  "carrier-stortinget": n("the trains", "T-banetogene"),
  "carrier-ekeberg": n("the trams", "trikkene"),
  "carrier-nabolaget": n("the trams", "trikkene"),
  "carrier-bygdoy": n("the ferry, the raft and the reeds", "ferja, flåten og sivet"),
  "carrier-vigelandsparken": n("the fountain's jets", "fontenens stråler"),
  "carrier-bjorvika": n("the hoist, the crane hooks and the steel sheets", "heisen, krankrokene og stålplatene"),
  "carrier-gamlebyen": n("the longships", "langskipene"),
  // What the throwers throw, by thrower.
  "thrown-gull (thrower)": n("the gull's chips", "måkas pommes frites"),
  "thrown-kid": n("snowballs", "snøballer"),
  "thrown-squirrel": n("pine cones", "kongler"),
  "thrown-slinger": n("sling stones", "slyngesteiner"),
  "thrown-ringer": n("stone rings", "steinringer"),
  "thrown-nester": n("a nesting gull's dive", "en hekkende måkes stup"),
  "thrown-riveter": n("bolts", "bolter"),
  "thrown-archer": n("arrows", "piler"),
  // What he takes, and what every level has.
  "pickup-skilling": n("skilling", "skilling"),
  "pickup-cheese": n("brown cheese", "brunost"),
  "pickup-bracteate": n("gold bracteate", "gullbrakteat"),
  "pickup-rune": n("rune stone", "runestein"),
  "pickup-pole": n("ski pole", "skistav"),
  "pickup-feather": n("raven's feather", "ravnefjær"),
  "pickup-shield": n("shield", "skjold"),
  "pickup-bench": n("bench", "benk"),
  "pickup-flag": n("flag", "flagg"),
  // What moves and does not hurt him (the moose carries him: a carrier).
  "harmless-sheep": n("sheep", "sau"),
  "harmless-heron": n("heron", "hegre"),
  // The props at arm's length (ADR 0051), by kind.
  "prop-baluster": n("balusters", "baluster"),
  "prop-barge board": n("carved barge board", "utskåret vindski"),
  "prop-dragon head": n("carved dragon head", "utskåret dragehode"),
  "prop-skis": n("skis against a wall", "ski mot en vegg"),
  "prop-barrier": n("crowd barrier", "sperregjerde"),
  "prop-chair": n("chairlift chair", "stolheisstol"),
  "prop-container": n("site container", "anleggscontainer"),
  "prop-ferry": n("the City Hall ferry", "rådhusferja"),
  "prop-fire basket": n("fire basket", "fyrkurv"),
  "prop-gate lantern": n("gate lantern", "portlykt"),
  "prop-gate pillar": n("gate pillar", "portstolpe"),
  "prop-gondola": n("gondola", "gondol"),
  "prop-fountain giant": n("a giant of Vigeland's fountain", "en kjempe i Vigelands fontene"),
  "prop-restaurant": n("Ekebergrestauranten", "Ekebergrestauranten"),
  "prop-sculpture": n("a sculpture in Ekebergparken", "en skulptur i Ekebergparken"),
  "prop-castle": n("a building of Akershus castle", "en bygning i Akershus slott"),
  "prop-hoist": n("the hoist over the moat", "heisen over vollgraven"),
  "prop-palace": n("the Royal Palace", "Slottet"),
  "prop-town house": n("a town house on Karl Johan", "en bygård på Karl Johan"),
  "prop-grand": n("the hotel on the corner, with its tower", "hotellet på hjørnet, med tårnet"),
  "prop-storting": n("the parliament, its round hall under the dome", "Stortinget, med den runde salen under kuppelen"),
  "prop-theatre": n("the theatre on Karl Johan", "teateret ved Karl Johan"),
  "prop-university": n("the University's portico and wings", "Universitetets søylegang og fløyer"),
  "prop-statue": n("a statue on its plinth", "en statue på sokkelen"),
  "prop-station hall": n("the T-bane's glass hall at Nydalen", "T-banens glasshall i Nydalen"),
  "prop-workshop": n("the workshop hall under its sawtooth roof", "verkstedhallen under sagtaket"),
  "prop-chimney": n("a mill's chimney", "en fabrikkpipe"),
  "prop-dam": n("the dam and its sluice", "dammen og luka"),
  "prop-silo": n("the grain silo and the mill house", "kornsiloen og møllehuset"),
  "prop-weaving mill": n("the weaving mill behind the wheel", "veveriet bak hjulet"),
  "prop-smithy": n("the smithy", "smia"),
  "prop-anvil": n("an anvil on its block", "en ambolt på kubben"),
  "prop-footbridge": n("the footbridge over the tailrace", "gangbrua over avløpet"),
  "prop-arch bridge": n("the arched footbridge", "den buede gangbrua"),
  "prop-flume": n("the flume on its trestles", "vannrenna på bukkene"),
  "prop-chain bridge": n("the chain bridge", "kjettingbrua"),
  "prop-wooden house": n("an old wooden house", "et gammelt trehus"),
  "prop-boathouse": n("a boathouse", "et naust"),
  "prop-harbour kiosk": n("the ferry terminal's kiosk", "fergeterminalens kiosk"),
  "prop-trestle": n("the tram's trestle", "trikkens bukkebru"),
  "prop-gate leg": n("a leg of the stone gate", "et bein i steinporten"),
  "prop-shelter": n("the shelter at Midtstuen", "leskuret på Midtstuen"),
  "prop-rose bed": n("a bed of roses", "et rosebed"),
  "prop-hedge": n("the courtyard's clipped hedge", "gårdsplassens klipte hekk"),
  "prop-jump tower": n("the jump's tower and the start hut", "hoppets tårn og starthytta"),
  "prop-inrun": n("the inrun on its truss", "unnarennet på fagverket sitt"),
  "prop-judges box": n("the judges' box", "dommertårnet"),
  "prop-bell": n("a bell of the carillon", "en klokke i klokkespillet"),
  "prop-train": n("a T-bane train", "et T-banetog"),
  "prop-nest rock": n("a rock the gulls nest on", "en stein måkene hekker på"),
  "prop-longship": n("a longship at the quay", "et langskip ved kaia"),
  "prop-market hall": n("the market's stave-built hall", "markedets stavbygde hall"),
  "prop-market stall": n("market stall", "markedsbod"),
  "prop-oseberg ship": n("the Oseberg ship on its cradle", "Osebergskipet på stokkene"),
  "prop-fram": n("Fram, the polar ship", "polarskuta Fram"),
  "prop-gjoa": n("Gjøa", "Gjøa"),
  "prop-loft": n("the loft over the passage", "loftet over passasjen"),
  "prop-storehouse": n("an old storehouse on stilts", "et gammelt stabbur"),
  "prop-bygdoy ferry": n("the Bygdøy ferry", "Bygdøyferja"),
  "prop-bollard": n("a bollard on the quay", "en pullert på kaia"),
  "prop-balsa raft": n("the balsa raft", "balsaflåten"),
  "prop-reed boat": n("the reed boat", "sivbåten"),
  "prop-wheel of life": n("the Wheel of Life", "Livshjulet"),
  "prop-frognerseteren": n("Frognerseteren's log house and the sledge shed", "tømmerhuset på Frognerseteren og akebua"),
  "prop-church ruin": n("St. Clement's ruin", "ruinen av Clemenskirken"),
  "prop-bird hide": n("a birdwatchers' hide by the lake", "et fugletårn ved vannet"),
  "prop-tower window": n("a window in the City Hall's brick", "et vindu i Rådhusets tegl"),
  "prop-town hall relief": n("the granite relief over the passage", "granittrelieffet over portrommet"),
  "prop-town hall frieze": n("the painted wooden frieze", "den malte trefrisen"),
  "prop-town hall passage": n("the passage through the west tower", "portrommet gjennom vesttårnet"),
  "prop-monolith": n("the Monolith", "Monolitten"),
  "prop-bronze figure": n("a bronze figure on the bridge", "en bronsefigur på broen"),
  "prop-granite group": n("a granite group on the plateau", "en granittgruppe på platået"),
  "prop-lift shaft": n("the lift's shaft up the ski jump's tower", "heissjakten opp hoppets tårn"),
  "prop-lift cage": n("the lift up the ski jump's tower", "heisen opp hoppets tårn"),
  "prop-station shelter": n("Holmenkollen station's shelter roof", "plattformtaket på Holmenkollen stasjon"),
  "prop-snow cave": n("inside the snow cave", "inne i snøhulen"),
  "prop-copper spire": n("the copper spire on the keep", "kobberspiret på tårnet"),
  "prop-well": n("the well in the castle ward", "brønnen på borggården"),
  "prop-quarry face": n("the old quarry's cut faces", "det gamle steinbruddets skjæringer"),
  "prop-rocking deck": n("a rocking deck, a segment at a time", "et dekk som gynger, et stykke om gangen"),
  "prop-hut door": n("plank door", "plankedør"),
  "prop-panel door": n("panel door", "fyllingsdør"),
  "prop-ladder": n("ladder", "stige"),
  "prop-lamp old": n("old-town lantern", "gammel gatelykt"),
  "prop-lamp park": n("park lantern", "parklykt"),
  "prop-lamp square": n("square lamp", "torglykt"),
  "prop-lamp harbour": n("harbour lamp", "havnelykt"),
  "prop-leg": n("the diving tower's legs", "stupetårnets bein"),
  "prop-light pole": n("lit-trail pole", "lysløypestolpe"),
  "prop-log": n("log", "tømmerstokk"),
  "prop-plank wall": n("plank wall", "plankevegg"),
  "prop-pontoons": n("sauna raft pontoons", "badstuflåtenes pongtonger"),
  "prop-post": n("post", "stolpe"),
  "prop-rail bars": n("iron railing", "jernrekkverk"),
  "prop-rail tube": n("tube railing", "rørrekkverk"),
  "prop-rail rope": n("rope railing", "taurekkverk"),
  "prop-roof truss": n("the stage's roof truss", "scenetakets fagverk"),
  "prop-rowboat": n("rowing boat", "robåt"),
  "prop-sauna cabin": n("sauna cabin", "badstuhytte"),
  "prop-site fence": n("site fence", "byggegjerde"),
  "prop-speaker stack": n("speaker stack", "høyttalertårn"),
  "prop-stove pipe": n("stove pipe", "ovnsrør"),
  "prop-tram": n("tram", "trikk"),
  "prop-truss tower": n("lighting tower", "lystårn")
};

/** The file of a kind in a group. */
export const figureFile = (group: FigureGroup, kind: string) => (group === "him" ? "him" : `${group}-${kind}`);

/** The pickups and things every level has, and the harmless movers, by the levels they are met in (empty: everywhere). */
const ALWAYS: [FigureGroup, string, (def: LevelDef) => boolean][] = [
  ["pickup", "skilling", () => true],
  ["pickup", "cheese", () => true],
  ["pickup", "bracteate", (d) => d.rune >= 0],
  ["pickup", "rune", (d) => d.rune >= 0],
  ["pickup", "pole", (d) => d.id === "holmenkollen"],
  ["pickup", "feather", (d) => d.id === "nordmarka"],
  ["pickup", "shield", (d) => d.id === "bygdoy"],
  ["pickup", "bench", () => true],
  ["pickup", "flag", () => true],
  ["harmless", "sheep", (d) => newPlay(d, {}).sheep.length > 0],
  ["harmless", "heron", (d) => d.id === "ostensjovannet"]
];

/** What the maze draws (order 36), met in the mound: drawn by `@larshansen/maze`, listed here so the page of every figure has it. */
export const MAZE_FIGURES = ["him", "ghost", "adder", "raven", "stone", "key", "portal", "dweller", "hill", "slab"] as const;
/** The line map's own pieces on the page of every figure (order 65; order 57 drew them). */
export const MAP_FIGURES = ["barrow", "longship", "hoarding", "embankment"] as const;

/** The boss of a level: its troll, or the boss its boss slot runs, by the level. */
const BOSS_OF: Record<string, string> = { nordmarka: "troll", nabolaget: "plough", gamlebyen: "serpent", encore: "loki" };

/**
 * Every figure the levels use, read from their tables: him; every enemy look (by `lookName`) and what every thrower throws;
 * every boss; each level's carriers; the pickups and things every level has, and the harmless movers. Props are listed by
 * the kinds a level draws (`PROPS.used`, passed in), since the props kit knows them only as they are drawn.
 */
export async function figureKinds(props: Record<string, Iterable<string>> = {}): Promise<FigureKind[]> {
  const out = new Map<string, FigureKind>();
  const add = (group: FigureGroup, kind: string, level: string) => {
    const file = figureFile(group, kind);
    const f = out.get(file) ?? out.set(file, { file, group, kind, levels: [] }).get(file)!;
    if (!f.levels.includes(level)) f.levels.push(level);
  };
  for (const st of [...BUILT, { id: "encore" }]) {
    const def = await loadLevel(st.id);
    add("him", "him", def.id);
    for (const e of def.enemies ?? []) {
      add("enemy", lookName({ def: e } as never, def.id), def.id);
      if (e.kind === "thrower") add("thrown", lookName({ def: e } as never, def.id), def.id);
    }
    if (def.troll || def.boss) add("boss", BOSS_OF[def.id] ?? def.id, def.id);
    if (def.carriers.length) add("carrier", def.id, def.id);
    for (const [group, kind, here] of ALWAYS) if (here(def)) add(group, kind, def.id);
    for (const kind of props[def.id] ?? []) add("prop", kind, def.id);
    // The portraits of the talk panel (order 47), in the level that speaks so: who speaks and who listens.
    if (def.talk) for (const kind of ["loki", "hero"]) add("portrait", kind, def.id);
    // What answers him there (order 54): its birds, plants and ropes (snow, petals, prints and rings are not figures).
    for (const a of answersOf(def.id)) {
      const kind = figureOf(a);
      if (kind) add("answer", kind, def.id);
    }
  }
  for (const kind of MAZE_FIGURES) add("maze", kind, "jernhaugen");
  for (const kind of MAP_FIGURES) add("map", kind, "kart");
  // The raven speaks in the mound with its face beside its words (order 48).
  add("portrait", "raven", "jernhaugen");
  return [...out.values()];
}

/** A figure's name in both languages, or null where none is written. */
export const nameOf = (file: string): Words | null => FIGURE_NAMES[file] ?? null;

// --- The states' names (order 37) -------------------------------------------------------------------------------------------

/**
 * Every state a sheet of the figures' page names (its rows), in both languages (ADR 0016): what the tool writes in `figures.json`
 * beside each row. A state the tool builds from parts is named from its parts (`stateWords`): a look's state and the levels whose
 * lean it is glammed in, what a thrower throws and where, a carrier's kind and its number, Loki's stage and his moves.
 */
export const STATE_WORDS: Record<string, Words> = {
  // Him (`HIM_ROWS`).
  standing: n("standing", "står"),
  // What answers him (order 54).
  "sitting, and pecking": n("sitting, and pecking", "sitter, og hakker"),
  "afloat, and dabbling": n("afloat, and dabbling", "flyter, og snadrer"),
  "upright, and bending aside either way": n("upright, and bending aside either way", "rett opp, og bøyd til side begge veier"),
  "hanging, and swinging": n("hanging, and swinging", "henger, og svinger"),
  running: n("running", "løper"),
  // Him in motion (order 73).
  // Order 94.
  "running, leaning (the snappy body): eight to a stride": n("running, leaning (the snappy body): eight to a stride", "løper, lener seg fram (den kvikke kroppen): åtte på et skritt"),
  "running, leaning: order 73's four (?debug&motion=0)": n("running, leaning: order 73's four (?debug&motion=0)", "løper, lener seg fram: de fire fra ordre 73 (?debug&motion=0)"),
  "turning on the spot, taking off": n("turning on the spot, taking off", "snur seg på stedet, tar sats"),
  "landing at a run (the snappy body)": n("landing at a run (the snappy body)", "lander i fart (den kvikke kroppen)"),
  "skidding: a stop, a turn": n("skidding: a stop, a turn", "sklir: en stans, en vending"),
  "the feather's jump": n("the feather's jump", "fjærens hopp"),
  "landing at a run": n("landing at a run", "lander i fart"),
  "riding the inrun": n("riding the inrun", "kjører unnarennet"),
  "the old dash and fall, no longer drawn": n("the old dash and fall, no longer drawn", "det gamle rykket og fallet, ikke lenger tegnet"),
  "in the air": n("in the air", "i lufta"),
  landing: n("landing", "lander"),
  dashing: n("dashing", "rykker"),
  "behind the shield": n("behind the shield", "bak skjoldet"),
  sitting: n("sitting", "sitter"),
  "on the ground by a bench that is taken": n("on the ground by a bench that is taken", "på bakken ved en benk som er opptatt"),
  "thrown back by a hit": n("thrown back by a hit", "kastet bakover av et slag"),
  "pushing into a door": n("pushing into a door", "skyver seg inn en dør"),
  "looking up at the sky he won": n("looking up at the sky he won", "ser opp på himmelen han vant"),
  // Every enemy (`ENEMY_STATES`).
  still: n("still", "i ro"),
  moving: n("moving", "i bevegelse"),
  "winding up": n("winding up", "tar sats"),
  "its glamour breaking": n("its glamour breaking", "synkvervingen brister"),
  natural: n("natural", "slik den egentlig er"),
  "its glam alone": n("its glam alone", "glammen alene"),
  // The bosses, by their frames' names.
  asleep: n("asleep", "sover"),
  waking: n("waking", "våkner"),
  walking: n("walking", "går"),
  "club raised": n("club raised", "køllen hevet"),
  stuck: n("stuck", "sitter fast"),
  hit: n("hit", "truffet"),
  "backing off": n("backing off", "rygger"),
  "all stone": n("all stone", "helt av stein"),
  parked: n("parked", "parkert"),
  driving: n("driving", "kjører"),
  revving: n("revving", "ruser motoren"),
  charging: n("charging", "braser fram"),
  turning: n("turning", "snur"),
  resting: n("resting", "hviler"),
  beaten: n("beaten", "slått"),
  "ring of foam": n("ring of foam", "en ring av skum"),
  ring: n("ring", "ringen"),
  rising: n("rising", "stiger"),
  reared: n("reared", "reist opp"),
  "its tell": n("its tell", "varselet"),
  spitting: n("spitting", "spytter"),
  watching: n("watching", "følger med"),
  "its tail's fin": n("its tail's fin", "halefinnen"),
  "its tail along the quay": n("its tail along the quay", "halen langs kaia"),
  "ducking its ball": n("ducking its ball", "dukker for kula si"),
  dazed: n("dazed", "ør"),
  "reeling from a hit": n("reeling from a hit", "vakler etter et slag"),
  "its coils": n("its coils", "buktene"),
  diving: n("diving", "dykker"),
  // Loki (`LOKI_STAGES`, `LOKI_MOVES`).
  glammed: n("glammed", "glammet"),
  "the wig knocked off": n("the wig knocked off", "parykken slått av"),
  "the shades knocked off": n("the shades knocked off", "solbrillene slått av"),
  "the jacket knocked off": n("the jacket knocked off", "jakka slått av"),
  waiting: n("waiting", "venter"),
  strutting: n("strutting", "spankulerer"),
  "the club raised: its tell": n("the club raised: its tell", "køllen hevet: varselet"),
  "the slam and its wave": n("the slam and its wave", "slaget og bølgen"),
  "revving: its tell": n("revving: its tell", "ruser: varselet"),
  "the charge": n("the charge", "stormløpet"),
  "the ring of foam: its tell": n("the ring of foam: its tell", "skumringen: varselet"),
  "the jaws": n("the jaws", "kjevene"),
  "posing: the opening": n("posing: the opening", "poserer: åpningen"),
  "reeling from the hit that takes the next piece": n("reeling from the hit that takes the next piece", "vakler etter slaget som tar neste plagg"),
  // The portraits (order 47): Loki's rows by the stage of the fight (`LOKI_STAGES`, and plain), the hero's one.
  "his face, glammed": n("his face, glammed", "ansiktet hans, glammet"),
  "his face, the wig knocked off": n("his face, the wig knocked off", "ansiktet hans, parykken slått av"),
  "his face, the shades knocked off": n("his face, the shades knocked off", "ansiktet hans, solbrillene slått av"),
  "his face, plain": n("his face, plain", "ansiktet hans, vanlig"),
  "his face, quiet": n("his face, quiet", "ansiktet hans, stille"),
  "its face, quiet": n("its face, quiet", "ansiktet dens, stille"),
  "plain: standing, shrugging, walking off": n("plain: standing, shrugging, walking off", "vanlig: står, trekker på skuldrene, går av scenen"),
  // The pickups, the things every level has, the harmless movers, by their frames' names.
  spinning: n("spinning", "snurrer"),
  lying: n("lying", "ligger"),
  "as it falls": n("as it falls", "mens den faller"),
  gold: n("gold", "gull"),
  bench: n("bench", "benken"),
  folded: n("folded", "sammenfoldet"),
  "in the wind": n("in the wind", "i vinden"),
  "in still air": n("in still air", "i stille luft"),
  face: n("face", "forsiden"),
  "on his back": n("on his back", "på ryggen hans"),
  "coming up": n("coming up", "på vei opp"),
  up: n("up", "oppe"),
  lit: n("lit", "tent"),
  dark: n("dark", "mørk"),
  ghost: n("ghost", "svakt omriss"),
  grazing: n("grazing", "beiter"),
  chewing: n("chewing", "tygger"),
  "landed on": n("landed on", "landet på"),
  "looking back": n("looking back", "ser seg tilbake"),
  "making ready": n("making ready", "gjør seg klar"),
  "flying off": n("flying off", "flyr av gårde"),
  // The props: their pieces as drawn.
  "its pieces, smallest first": n("its pieces, smallest first", "bitene, de minste først"),
  "its pieces, smallest first, continued": n("its pieces, smallest first, continued", "bitene, de minste først, fortsatt"),
  // The maze (`MAZE_STATES`).
  "standing, breathing, blinking": n("standing, breathing, blinking", "står, puster, blunker"),
  "running the other way": n("running the other way", "løper den andre veien"),
  "going away, standing, breathing": n("going away, standing, breathing", "går fra oss, står, puster"),
  "going away, running": n("going away, running", "går fra oss, løper"),
  "going away, running, facing the other way": n("going away, running, facing the other way", "går fra oss, løper, vendt den andre veien"),
  "coming toward, standing, breathing, blinking": n("coming toward, standing, breathing, blinking", "kommer mot oss, står, puster, blunker"),
  "coming toward, running": n("coming toward, running", "kommer mot oss, løper"),
  "coming toward, running, facing the other way": n("coming toward, running, facing the other way", "kommer mot oss, løper, vendt den andre veien"),
  cursed: n("cursed", "forbannet"),
  "going away": n("going away", "går fra oss"),
  "coming toward": n("coming toward", "kommer mot oss"),
  "along a corridor, its wave": n("along a corridor, its wave", "langs en gang, i bølger"),
  "the other way": n("the other way", "den andre veien"),
  "up and down a corridor": n("up and down a corridor", "opp og ned en gang"),
  "its head toward him, the other way, blinking": n("its head toward him, the other way, blinking", "hodet mot ham, den andre veien, blunker"),
  "unlit, lit, lighting": n("unlit, lit, lighting", "slukt, tent, tennes"),
  "ready, cooling, sending him": n("ready, cooling, sending him", "klar, kjøles, sender ham"),
  "seated, its eyes following him": n("seated, its eyes following him", "sitter, øynene følger ham"),
  "four places of it, under the night's tint": n("four places of it, under the night's tint", "fire steder av den, under nattens tone"),
  "whole, cracking, cracking wider, about to fall, fallen": n("whole, cracking, cracking wider, about to fall, fallen", "hel, sprekker, sprekker mer, faller snart, falt"),
  "by day, and under snow": n("by day, and under snow", "om dagen, og under snø"),
  "at anchor": n("at anchor", "for anker"),
  "shut": n("shut", "stengt")
};

/**
 * His rows on his sheet: a state and the frames of his tables in it (`SHEET` in `alive/him.ts`: the kit's and, since order 73, the page's
 * own in motion), in the order he meets them; last the two of the kit's the page no longer draws.
 */
export const HIM_ROWS: [string, string[]][] = [
  ["standing", ["stand", "breath", "blink", "breathBlink"]],
  ["running", ["run"]],
  ["running, leaning (the snappy body): eight to a stride", ["lean"]],
  ["running, leaning: order 73's four (?debug&motion=0)", ["lean4"]],
  ["turning on the spot, taking off", ["turn", "takeoff"]],
  ["skidding: a stop, a turn", ["skid", "skidBack"]],
  ["in the air", ["stretch", "rise", "apex", "fallUp"]],
  ["the feather's jump", ["feather"]],
  ["landing", ["land", "landDeep"]],
  ["landing at a run", ["dip", "dipDeep"]],
  ["landing at a run (the snappy body)", ["leanDip", "leanDipDeep"]],
  ["dashing", ["dashLow"]],
  ["riding the inrun", ["crouch"]],
  ["behind the shield", ["shield"]],
  ["sitting", ["sit", "sitBack", "sitForward"]],
  ["on the ground by a bench that is taken", ["ground", "groundBreath", "groundGlance"]],
  ["thrown back by a hit", ["hurt"]],
  ["pushing into a door", ["push"]],
  ["looking up at the sky he won", ["lookUp", "lookUpBreath"]],
  ["the old dash and fall, no longer drawn", ["dash", "fall"]]
];
/** An enemy's rows: glammed (in each lean), then its natural self and its marks alone. */
export const ENEMY_STATES = { still: "still", moving: "moving", windup: "winding up", breaking: "its glamour breaking", natural: "natural", marks: "its glam alone" } as const;
/** Loki's stages, and his moves in the order his rows show them. */
export const LOKI_STAGES = ["glammed", "the wig knocked off", "the shades knocked off", "the jacket knocked off"] as const;
export const LOKI_MOVES = ["waiting", "waking", "strutting", "strutting", "strutting", "the club raised: its tell", "the slam and its wave", "revving: its tell", "the charge", "the ring of foam: its tell", "the jaws", "posing: the opening", "posing: the opening", "reeling from the hit that takes the next piece"] as const;
export const LOKI_PLAIN = "plain: standing, shrugging, walking off";
/** The maze's sheets' rows, in order (order 36, and his front and back since order 37). */
export const MAZE_STATES: Record<string, readonly string[]> = {
  "maze-him": ["standing, breathing, blinking", "running", "running the other way", "going away, standing, breathing", "going away, running", "going away, running, facing the other way", "coming toward, standing, breathing, blinking", "coming toward, running", "coming toward, running, facing the other way", "cursed"],
  "maze-ghost": ["running", "going away", "coming toward"],
  "maze-adder": ["along a corridor, its wave", "the other way", "up and down a corridor"],
  "maze-raven": ["its head toward him, the other way, blinking"],
  "maze-stone": ["unlit, lit, lighting"],
  "maze-key": ["lying"],
  "maze-portal": ["ready, cooling, sending him"],
  "maze-dweller": ["seated, its eyes following him"],
  "maze-hill": ["four places of it, under the night's tint"],
  "maze-slab": ["whole, cracking, cracking wider, about to fall, fallen"]
};
/** The line map's pieces' rows, in order (order 65). */
export const MAP_STATES: Record<string, readonly string[]> = {
  "map-barrow": ["by day, and under snow"],
  "map-longship": ["at anchor"],
  "map-hoarding": ["shut"],
  "map-embankment": ["by day, and under snow"]
};
/** A carrier's kind (the kit's), as its row is named with its number. */
export const CARRIER_WORDS: Record<string, Words> = { path: n("path", "bane"), lift: n("lift", "heis"), orbit: n("orbit", "sirkel"), travel: n("travel", "pendel"), bob: n("bob", "duver") };
/** What a thrower throws: its row, with the levels it is thrown in. */
export const THROWN_STATE = n("in flight, spinning, spent", "i lufta, snurrer, brukt opp");

/** A level's name as a player knows it (the station's), the same in both languages. */
const placeName = (id: string) => [...LINE, ENCORE_STOP].find((l) => l.id === id)?.name ?? id;
const places = (ids: string) => ids.split(", ").map(placeName).join(", ");

/** A row's state in both languages, built from its parts where the tool builds it so; null where a part has no words. */
export function stateWords(state: string): Words | null {
  const whole = STATE_WORDS[state];
  if (whole) return whole;
  const glammed = /^(.*), glammed as at (.*)$/.exec(state);
  if (glammed) {
    const base = STATE_WORDS[glammed[1]];
    return base && n(`${base.en}, glammed as at ${places(glammed[2])}`, `${base.nb}, glammet som på ${places(glammed[2])}`);
  }
  const thrown = new RegExp(`^${THROWN_STATE.en} \\((.*)\\)$`).exec(state);
  if (thrown) return n(`${THROWN_STATE.en} (${places(thrown[1])})`, `${THROWN_STATE.nb} (${places(thrown[1])})`);
  const carrier = /^(\w+) (\d+)$/.exec(state);
  if (carrier) {
    const kind = CARRIER_WORDS[carrier[1]];
    return kind && n(`${kind.en} ${carrier[2]}`, `${kind.nb} ${carrier[2]}`);
  }
  const stage = /^([^:]+): (.*)$/.exec(state);
  if (stage && STATE_WORDS[stage[1]]) {
    const moves = stage[2].split("; ").map((m) => STATE_WORDS[m]);
    if (moves.some((m) => !m)) return null;
    return n(`${STATE_WORDS[stage[1]].en}: ${moves.map((m) => m.en).join("; ")}`, `${STATE_WORDS[stage[1]].nb}: ${moves.map((m) => m.nb).join("; ")}`);
  }
  return null;
}

/** A row's state from a frame's name, as the sheets made from frame tables (the bosses', the small things') take it. */
export const stateOfFrame = (name: string) => name.split(/[,:]/)[0].replace(/ \d+$/, "").trim();

/**
 * The name the figures' page gives a frame of one of the small things' sheets (`tools/glance/frames.ts` names them), from which its
 * row's state is taken (`stateOfFrame`): a coin and the bracteate spin, the cheese lies, the pole stands, the feather falls or is
 * gold, the rune stone's state is its last word, the sheep's and the heron's lose their own name.
 */
export function thingState(sheet: string, frame: string): string {
  if (sheet === "skilling" || sheet === "bracteate") return "spinning";
  if (sheet === "cheese") return "lying";
  if (sheet === "pole") return "standing";
  if (sheet === "feather") return frame.includes("gold") ? "gold" : "as it falls";
  if (sheet === "rune stone") return frame.split(", ").at(-1)!;
  if (sheet === "sheep") return frame.replace(/^sheep, /, "");
  if (sheet === "heron") return frame.replace(/^heron, /, "").replace(/^heron$/, "standing");
  return frame;
}
