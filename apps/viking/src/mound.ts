// The mound inside this page (order 98, ADR 0080): Jernhaugen opened over the page and taken away again, beside the maze's own code: its
// bar's words and numbers, the help line it borrows from the fjord, the page's look while it is open. Order 42 left this in the first
// script ("woven through the page's state"); it is a file of its own now, asked for with the maze's own files as he starts to walk into
// the mound (order 92), so nothing more is fetched and nothing sooner. The page keeps where he is (`mode`, `maze`), the way in and the
// way back to the fjord (`game/wayout.ts`).

import type { MazeHost, Maze } from "@larshansen/maze/scene";

/** What the page gives the mound: what the maze is made with, the address, and whether he is still on his way in. */
export interface MoundPage {
  host: MazeHost;
  params: URLSearchParams;
  debug: boolean;
  /** He has not gone elsewhere while the files came. */
  going(): boolean;
}

/** The maze's own files, as the page fetches them: its scene, its words, its rules. */
export type MazeFiles = [typeof import("@larshansen/maze/scene"), typeof import("@larshansen/maze/i18n"), typeof import("@larshansen/maze/rules")];

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
/** The maze's bar (the page's `#mazehud`) and the page's help line, found the first time the mound opens. */
let ui: { back: HTMLButtonElement; name: HTMLElement; level: HTMLButtonElement; clock: HTMLElement; best: HTMLElement; deaths: HTMLElement; help: HTMLElement } | null = null;
const shown = { name: "", level: "", clock: "", best: "", deaths: "" };
let text: { deaths(n: number): string; best(time: string): string; formatTime(ms: number): string } | null = null;
/** What the help line said and whether it was hidden, for after the mound (`hidden` as the DOM types it: newer libraries add "until-found"). */
const fjordHelp: { text: string; hidden: HTMLElement["hidden"] } = { text: "", hidden: false };
let maze: Maze | null = null;
let host: MazeHost | null = null;

/** The maze's bar: its name, level, clock, best and curses, each written only when it changes. Each frame in the mound. */
export function hud() {
  if (!maze || !text || !ui) return;
  // The help line goes at his first move, as on the maze's own page (it stayed up through the mound before order 36).
  if (maze.state.started && !ui.help.hidden) ui.help.hidden = true;
  const h = maze.hud();
  const next = { name: h.name, level: `${h.level} / ${h.of}`, clock: text.formatTime(h.ms), best: h.best === null ? "" : text.best(text.formatTime(h.best)), deaths: text.deaths(h.deaths) };
  for (const key of Object.keys(next) as (keyof typeof next)[]) {
    if (shown[key] === next[key]) continue;
    shown[key] = next[key];
    ui[key].textContent = next[key];
  }
}

/**
 * The mound opens over the page: the bar's words, the maze made, the page's look in it (the pad gone, the help line the maze's). Throws
 * if he has gone elsewhere while the files came. `?debug`: the maze's own checking aids (`@larshansen/maze/debug`, order 36), fetched
 * only then: the scripted player or a walk steering him, made-up records, a ghost.
 */
export async function open(page: MoundPage, [scene, words, rules]: MazeFiles) {
  if (!ui) {
    ui = { back: $("mz-back"), name: $("mz-name"), level: $("mz-level"), clock: $("mz-clock"), best: $("mz-best"), deaths: $("mz-deaths"), help: $("help") };
    const { back, level } = ui;
    level.addEventListener("click", () => {
      maze?.levels.toggle();
      level.blur();
    });
    back.addEventListener("click", () => {
      host?.onLeave({ cleared: false });
      back.blur();
    });
  }
  host = page.host;
  const mt = words.strings(host.lang);
  text = { deaths: mt.deaths, best: mt.best, formatTime: rules.formatTime };
  ui.level.title = mt.levelsButton;
  ui.level.setAttribute("aria-label", mt.levelsButton);
  ui.back.textContent = mt.back;
  ui.back.setAttribute("aria-label", mt.leaving);
  ui.deaths.title = mt.cursesLabel;
  ui.deaths.setAttribute("aria-label", mt.cursesLabel);
  if (!page.going()) throw new Error("left before the mound opened");
  host.input.clear();
  const { params } = page;
  const level = Number(params.get("level"));
  const aids = page.debug ? await import("@larshansen/maze/debug") : null;
  const first = Number.isFinite(level) && level > 0 ? Math.min(7, Math.round(level)) : undefined;
  const steer = aids?.debugSteer(params, first ?? 1, scene);
  maze = scene.createMaze(host, { level: first, steer });
  document.body.classList.add("in-maze");
  // On a touch screen the page keeps its touch styles in the mound (order 36: the bar's targets, the cards' buttons);
  // only the pad goes, since the maze is steered by a finger anywhere.
  document.body.classList.remove("on-map");
  $("pad").hidden = true;
  const { help } = ui;
  fjordHelp.text = help.textContent ?? "";
  fjordHelp.hidden = help.hidden;
  help.textContent = words.helpFor(mt, !!host.touch);
  help.hidden = false;
  host.el.style.cursor = "";
  shown.name = shown.level = shown.clock = shown.best = shown.deaths = "";
  hud();
  return { maze, aids, steer };
}

/** Out of the mound: the maze gone, the page's look and its help line back as they were. */
export function close() {
  maze?.destroy();
  maze = null;
  document.body.classList.remove("in-maze");
  if (!ui) return;
  const { help } = ui;
  help.textContent = fjordHelp.text || help.textContent;
  help.hidden = fjordHelp.text ? fjordHelp.hidden : help.hidden;
}
