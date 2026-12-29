// The settings card (order 112, G95, G98, G82, ADR 0094): one card in the game's own hand (the pause card's board, letters and plates),
// reached from the pause card and from the line map (`alive/setup.ts` puts their buttons), in a chunk of its own fetched when it is
// first asked for (`vite.config.ts`). Its rows: the sound (the pause card's three choices, mirrored), the language, the motion, the
// pulses (where the device has a way), which thumb walks (on a touch screen; moved here from the pause card and the map), one line
// saying what the game does for access, and starting over behind a confirmation. Each row is a button: a press changes it (or opens its
// choices), its new value said in the live region. Keys (Tab or the arrows, Enter or Space, Escape back), touch, a pad (the cross or the
// stick, A, B) and a screen reader (a modal dialog, its title its name) all reach every row. A setting changes how the game is shown,
// heard or felt, never its rules; with nothing stored each is today's game (`game/settings.ts`).
import { CHOICES, choiceOf, musicTo, taste } from "../game/score/heard";
import { mono as monoNow } from "../game/score/pan";
import { VOLUME_STEPS, keep, langNow, movedVolume, shownVolume, motionNow, pulsesOn, putMotion, readSettings, startOver, type LangChoice, type MotionChoice, type Part } from "../game/settings";
import { setVolume, volumeNow } from "./feel";
import { view } from "@larshansen/pixelkit/paint";
import { browserLang } from "@larshansen/pixelkit/i18n";
import { letterCard, letterEl, lettered } from "./lettering";
import { createEdges, handOf, onSettings, padShown } from "../alive/padpause";

const NAME = { nb: "Norsk", en: "English" } as const;
const LANGS: LangChoice[] = ["device", "nb", "en"];
const MOTIONS: MotionChoice[] = ["device", "less", "full"];

export const SETTINGS_WORDS = {
  en: {
    title: "Settings",
    /** As the device, Norsk, English (`LANGS`' order). */
    lang: ["Language: as the device", "Language: Norsk", "Language: English"],
    langTitle: "Language",
    langDevice: (name: string) => `As the device (${name})`,
    langLine: "The game opens again in the language chosen, where you were.",
    /** As the device, less, full (`MOTIONS`' order). */
    motion: ["Motion: as the device", "Motion: less", "Motion: full"],
    vibration: ["Vibration: off", "Vibration: on"],
    mono: ["Mono: off", "Mono: on"],
    /** The two volumes (order 116): each row's name, its value of ten, and off. */
    volume: { music: "Music", effects: "Effects" },
    of: (n: number) => `${n} of 10`,
    off: "off",
    access:
      "For access: the system's reduced motion is followed, or chosen here; every sound has a sign on the screen; colour is never alone; keys, touch and a game pad all play; a screen reader hears what happens.",
    over: "Start over",
    overTitle: "Start over?",
    overLine:
      "Every rune and best time, the bracteates and skilling you found, the raven's feather and the mound's marks are lost, and the game begins at Langkaia as on a first visit. Your settings stay.",
    overKeep: "No, keep it all",
    overYes: "Yes, start over",
    back: "Back"
  },
  nb: {
    title: "Innstillinger",
    lang: ["Språk: som enheten", "Språk: Norsk", "Språk: English"],
    langTitle: "Språk",
    langDevice: (name: string) => `Som enheten (${name})`,
    langLine: "Spillet åpner igjen på språket du velger, der du var.",
    motion: ["Bevegelse: som enheten", "Bevegelse: mindre", "Bevegelse: full"],
    vibration: ["Vibrasjon: av", "Vibrasjon: på"],
    mono: ["Mono: av", "Mono: på"],
    volume: { music: "Musikk", effects: "Effekter" },
    of: (n: number) => `${n} av 10`,
    off: "av",
    access:
      "Tilgjengelighet: systemets reduserte bevegelse følges, eller velges her; hver lyd har et tegn på skjermen; farge står aldri alene; taster, berøring og spillkontroll virker; en skjermleser hører det som skjer.",
    over: "Begynn på nytt",
    overTitle: "Begynne på nytt?",
    overLine:
      "Alle runer og beste tider, brakteatene og skillingene du har funnet, ravnefjæra og haugens merker blir borte, og spillet begynner på Langkaia som første gang. Innstillingene dine blir.",
    overKeep: "Nei, behold alt",
    overYes: "Ja, begynn på nytt",
    back: "Tilbake"
  }
};

/** After a language is chosen the page loads again and the card opens where it was (`alive/setup.ts` reads it). */
export const AGAIN_KEY = "viking.settingsAgain";

type Panel = "main" | "lang" | "over";
const NEXT_MOTION: Record<MotionChoice, MotionChoice> = { device: "less", less: "full", full: "device" };

let card: ReturnType<typeof build> | null = null;

/**
 * Opens the card (`from`: the button that opened it, given the focus back when it closes; `panel`: the language's choices or the
 * confirmation, for `?debug&settings=lang|over` and for the card opened again after a language was chosen). `can`: whether this device
 * has a way to pulse (`alive/pulse.ts`).
 */
export function openSettings(o: { from?: HTMLElement | null; panel?: Panel; can: boolean; held: { on: boolean } }) {
  card ??= build(o.held);
  card.open(o.from ?? null, o.panel ?? "main", o.can);
  return card;
}

function build(held: { on: boolean }) {
  const lang = langNow();
  const w = SETTINGS_WORDS[lang];
  const doc = document;
  const dlg = doc.createElement("dialog");
  dlg.id = "settings";
  dlg.className = "card";
  dlg.setAttribute("aria-labelledby", "settings-title");
  const el = <K extends keyof HTMLElementTagNameMap>(parent: HTMLElement, tag: K, text = "", cls = "") => {
    const e = parent.appendChild(doc.createElement(tag));
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };
  const button = (parent: HTMLElement, text: string, primary = false) => {
    const b = el(parent, "button", text, primary ? "primary" : "");
    b.type = "button";
    return b;
  };
  const panels = {} as Record<Panel, HTMLElement>;
  const panel = (name: Panel, title: string, id = "") => {
    const p = el(dlg, "div", "", `panel ${name}`);
    const t = el(p, "strong", title);
    if (id) t.id = id;
    return (panels[name] = p);
  };
  // The rows.
  const main = panel("main", w.title, "settings-title");
  const rows = el(main, "span", "", "actions rows");
  const sound = button(rows, "");
  /**
   * The two volumes (order 116, G73, ADR 0097): a plate each, its name and value in the letters and a slider of ten steps under the
   * game's own look. Keys (left and right, Home, End), a pad (the cross's or the stick's left and right), a screen reader (a slider
   * named for its part, its value "7 of 10" or "off") and touch (a tap or a drag across the plate) each set it.
   */
  const slider = (part: Part) => {
    const row = el(rows, "label", "", "vol");
    // Its name and value are the slider's own to a screen reader (its name, its value): the words on the plate are for the eye.
    const name = el(row, "span");
    name.setAttribute("aria-hidden", "true");
    const input = el(row, "input");
    input.type = "range";
    input.min = "0";
    input.max = String(VOLUME_STEPS);
    input.step = "1";
    input.setAttribute("aria-label", w.volume[part]);
    if (lettered()) letterEl(name, "button");
    return { part, row, name, input };
  };
  const vols = [slider("music"), slider("effects")];
  // Every sound in the middle (order 119, ADR 0099, X1): for one ear or one earbud; off unless chosen, kept, kept by starting over.
  const mono = button(rows, "");
  const language = button(rows, "");
  const motion = button(rows, "");
  const vibration = button(rows, "");
  const walk = button(rows, "");
  const over = button(rows, w.over);
  el(main, "p", w.access, "access");
  const backRow = el(main, "span", "", "actions");
  const back = button(backRow, w.back, true);
  // The language's choices.
  const langs = panel("lang", w.langTitle);
  el(langs, "p", w.langLine);
  const langRow = el(langs, "span", "", "actions rows");
  const choices: [LangChoice, HTMLButtonElement][] = [
    ["device", button(langRow, w.langDevice(NAME[browserLang()]))],
    ["nb", button(langRow, NAME.nb)],
    ["en", button(langRow, NAME.en)]
  ];
  for (const [, b] of choices) b.lang = b.textContent === NAME.nb ? "nb" : b.textContent === NAME.en ? "en" : lang;
  // Not in the cream: the choice made is (marked pressed).
  const langBack = button(el(langs, "span", "", "actions"), w.back);
  // The confirmation: the safe way first and focused; the other is not where the row that opened it was.
  const sure = panel("over", w.overTitle);
  el(sure, "p", w.overLine);
  const sureRow = el(sure, "span", "", "actions");
  const keepAll = button(sureRow, w.overKeep, true);
  const yes = button(sureRow, w.overYes);
  doc.body.appendChild(dlg);
  if (lettered()) letterCard(dlg);

  const mute = () => doc.getElementById("mute");
  const walkEl = () => doc.getElementById("walk");
  const finishSound = () => doc.getElementById("finish-sound");
  const say = (text: string) => {
    const a = doc.getElementById("announce");
    if (a) a.textContent = text;
  };
  let can = false;
  let from: HTMLElement | null = null;
  let shown: Panel = "main";
  /** Each row's words as things are now. */
  const label = () => {
    const s = readSettings();
    const off = mute()?.getAttribute("aria-pressed") === "true";
    sound.textContent = CHOICES[lang][choiceOf(off)];
    // A volume says what is heard: the switch off, both off (and still until it is on); effects only, the music at 0.
    for (const v of vols) {
      const at = shownVolume(v.part, volumeNow(v.part), choiceOf(off));
      v.input.value = String(at);
      v.input.disabled = off;
      v.input.setAttribute("aria-valuetext", at ? w.of(at) : w.off);
      v.row.style.setProperty("--v", String(at));
      v.row.classList.toggle("off", off);
      v.name.textContent = `${w.volume[v.part]}: ${at || w.off}`;
    }
    language.textContent = w.lang[LANGS.indexOf(s.lang)];
    motion.textContent = w.motion[MOTIONS.indexOf(motionNow())];
    vibration.textContent = w.vibration[+pulsesOn(s.vibration, view.reduced)];
    mono.textContent = w.mono[+(s.mono === "on")];
    vibration.hidden = !can;
    const thumb = walkEl();
    walk.hidden = !doc.body.classList.contains("touch") || !thumb;
    walk.textContent = thumb?.textContent ?? "";
    for (const [c, b] of choices) {
      b.classList.toggle("primary", c === s.lang);
      b.setAttribute("aria-pressed", String(c === s.lang));
    }
  };
  const visible = () => [...panels[shown].querySelectorAll<HTMLButtonElement | HTMLInputElement>("button, input")].filter((b) => !b.hidden && !b.disabled);
  /** The volume whose slider has the focus, if any. */
  const volOf = (e: Element | null) => vols.find((v) => v.input === e && !v.input.disabled);
  /**
   * A volume set to a step (order 116): the music's 0 is the choice "effects only" (the level kept for when it plays again is then 10,
   * the game as it was), its 1 and up the music on again at that level; the effects' 0 is every effect silent. Heard at once, by a short
   * ramp, where the game goes on; under the pause card for some seconds (#502, `taste`), the effects' by a coin.
   */
  const set = (v: (typeof vols)[number], step: number) => {
    const was = choiceOf(mute()?.getAttribute("aria-pressed") === "true");
    const m = movedVolume(v.part, step, was);
    const before = volumeNow(v.part);
    // Off first (the synth's music down with it), then the level kept; on again after the level is kept (up to it).
    if (m.choice === 1 && was !== 1) musicTo(true);
    setVolume(v.part, m.step);
    if (m.choice === 0 && was === 1) musicTo(false);
    if (m.step !== before || m.choice !== was) taste(v.part === "effects");
    label();
  };
  /** A step up or down on the focused volume; false where the focus is on no volume. */
  const stepBy = (by: number) => {
    const v = volOf(doc.activeElement);
    if (v) set(v, Number(v.input.value) + by);
    return !!v;
  };
  const show = (p: Panel, focus?: HTMLButtonElement) => {
    shown = p;
    for (const [name, e] of Object.entries(panels)) e.hidden = name !== p;
    if (p === "main") dlg.setAttribute("aria-labelledby", "settings-title"), dlg.removeAttribute("aria-label");
    else dlg.removeAttribute("aria-labelledby"), dlg.setAttribute("aria-label", p === "lang" ? w.langTitle : w.overTitle);
    label();
    (focus ?? (p === "lang" ? choices.find(([c]) => c === readSettings().lang)?.[1] : p === "over" ? keepAll : visible()[0]))?.focus({ preventScroll: true });
  };
  const changed = (b: HTMLButtonElement) => (label(), say(b.textContent ?? ""));

  // Each row.
  for (const v of vols) {
    // Keys (Home, End, Page Up and Down; the arrows are the card's, below) and a screen reader's own gestures change the slider itself.
    v.input.addEventListener("input", () => set(v, Number(v.input.value)));
    // Touch and the mouse: a tap or a drag across the plate sets the step under it (the slider's own takes no pointer, so a press
    // anywhere on the plate counts); a drag that starts up or down is the card's scroll, and sets nothing.
    let down: { x: number; y: number; id: number; across: boolean } | null = null;
    const at = (x: number) => {
      const r = v.input.getBoundingClientRect();
      if (!v.input.disabled && r.width > 0) set(v, ((x - r.left) / r.width) * VOLUME_STEPS);
    };
    v.row.addEventListener("pointerdown", (e) => void (down = { x: e.clientX, y: e.clientY, id: e.pointerId, across: false }));
    v.row.addEventListener("pointermove", (e) => {
      if (!down || e.pointerId !== down.id) return;
      if (!down.across && Math.abs(e.clientX - down.x) > 6 && Math.abs(e.clientX - down.x) > Math.abs(e.clientY - down.y)) {
        down.across = true;
        v.row.setPointerCapture?.(e.pointerId);
      }
      if (down.across) at(e.clientX);
    });
    v.row.addEventListener("pointerup", (e) => {
      if (down && e.pointerId === down.id && (down.across || Math.abs(e.clientY - down.y) < 10)) at(e.clientX);
      down = null;
    });
    v.row.addEventListener("pointercancel", () => void (down = null));
    // A label's click would move the focus to the slider and press nothing more: the step is set above.
    v.row.addEventListener("click", (e) => e.preventDefault());
  }
  sound.addEventListener("click", () => {
    const f = finishSound();
    if (f) f.click();
    else mute()?.click();
    changed(sound);
  });
  language.addEventListener("click", () => show("lang"));
  for (const [c, b] of choices)
    b.addEventListener("click", () => {
      const was = langNow();
      keep("lang", c);
      if (langNow() === was) return void (show("main", language), say(language.textContent ?? ""));
      // The page loads again in the language chosen and the card opens where it was (a level comes back as any reload's does, ADR 0093).
      try {
        sessionStorage.setItem(AGAIN_KEY, "lang");
      } catch {
        // the card does not open again by itself
      }
      location.reload();
    });
  langBack.addEventListener("click", () => show("main", language));
  motion.addEventListener("click", () => {
    const next = NEXT_MOTION[motionNow()];
    keep("motion", next);
    putMotion(next);
    changed(motion);
  });
  mono.addEventListener("click", () => {
    const on = readSettings().mono !== "on";
    keep("mono", on ? "on" : "off");
    monoNow.on = on;
    changed(mono);
  });
  vibration.addEventListener("click", () => {
    const s = readSettings();
    const on = !pulsesOn(s.vibration, view.reduced);
    // The default kept as no key: a choice that is what the default gives now is the default.
    keep("vibration", on === pulsesOn("device", view.reduced) ? "device" : on ? "on" : "off");
    changed(vibration);
  });
  walk.addEventListener("click", () => {
    walkEl()?.click();
    changed(walk);
  });
  over.addEventListener("click", () => show("over"));
  keepAll.addEventListener("click", () => show("main", over));
  yes.addEventListener("click", () => {
    startOver();
    // The kept run is written again as the page goes (`alive/back.ts`): cleared again after it, and the game opened as a first visit is.
    const again = () => void startOver();
    addEventListener("pagehide", again);
    doc.addEventListener("visibilitychange", again);
    location.replace(location.pathname);
  });
  back.addEventListener("click", () => close());

  // Nothing pressed in the card reaches the game: no key moves him on the map, no click walks him.
  dlg.addEventListener("keydown", (e) => {
    e.stopPropagation();
    // P closes it on the map, where Escape and P open it as the map's pause (order 113); Escape closes it there and everywhere.
    if (e.code === "KeyP" && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey && from?.id === "setup") return void (e.preventDefault(), close());
    const k = e.key;
    if (k !== "ArrowDown" && k !== "ArrowUp" && k !== "ArrowLeft" && k !== "ArrowRight") return;
    e.preventDefault();
    // On a volume, left and right step it (order 116); up and down, and left and right on any other row, move between the rows.
    if ((k === "ArrowLeft" || k === "ArrowRight") && stepBy(k === "ArrowRight" ? 1 : -1)) return;
    move(k === "ArrowDown" || k === "ArrowRight" ? 1 : -1);
  });
  dlg.addEventListener("click", (e) => e.stopPropagation());
  // Escape: from a row's choices back to the rows; from the rows, the card closes.
  dlg.addEventListener("cancel", (e) => {
    e.preventDefault();
    if (shown === "main") close();
    else show("main", shown === "lang" ? language : over);
  });
  const move = (by: number) => {
    const all = visible();
    const at = all.indexOf(doc.activeElement as HTMLButtonElement);
    const to = all[Math.max(0, Math.min(all.length - 1, at < 0 ? 0 : at + by))];
    to?.focus({ preventScroll: true });
    // Upright the rows scroll under Back (order 116): the row moved to is brought clear of it (the card's scroll padding).
    to?.scrollIntoView?.({ block: "nearest" });
  };

  // A pad: the cross or the stick moves, A presses, B goes back a step. Start goes on (order 113): over the pause card the game resumes,
  // on the map the card closes, as one press of Start paused. What was held as the card came is let go first.
  const edges = createEdges();
  let polling = false;
  // A press on a volume presses nothing: its steps are the cross's or the stick's left and right.
  const press = () => volOf(doc.activeElement) || (doc.activeElement instanceof HTMLButtonElement && dlg.contains(doc.activeElement) ? doc.activeElement : visible()[0])?.click();
  const backOut = () => dlg.dispatchEvent(new Event("cancel", { cancelable: true }));
  const poll = () => {
    if (!(polling = dlg.open)) return;
    const g = navigator.getGamepads?.().find((x) => x?.connected);
    if (g) {
      const e = edges.read(handOf(g));
      if (Object.values(e).some(Boolean)) padShown();
      onSettings(e, { move, press, back: backOut, goOn, step: stepBy });
    }
    requestAnimationFrame(poll);
  };

  // The pause card under it: closed with it (resumed, Start again, To the map, the page hidden), as "How it ran" is.
  const finish = doc.getElementById("finish");
  if (finish && typeof MutationObserver === "function")
    new MutationObserver(() => {
      if (dlg.open && from?.id === "finish-set" && (finish.hidden || !finish.classList.contains("paused"))) close(false);
    }).observe(finish, { attributes: true, attributeFilter: ["hidden", "class"] });

  // However it closes (a browser may close it on a second Escape without asking), the game has its hand back.
  dlg.addEventListener("close", () => {
    held.on = false;
    doc.body.classList.remove("setting");
  });
  /** A pad's Start: the card closed from any panel, and over the pause card the game resumed (its Resume pressed). */
  function goOn() {
    const paused = from?.id === "finish-set";
    close(false);
    if (paused) doc.getElementById("finish-on")?.click();
  }
  /** Closed: the focus back on the pause card's Settings; on the map to the game (a key is the game's, not a button's). */
  function close(focus = true) {
    if (!dlg.open) return;
    dlg.close();
    held.on = false;
    doc.body.classList.remove("setting");
    if (focus && from?.id === "finish-set") from.focus({ preventScroll: true });
    else if (doc.activeElement instanceof HTMLElement) doc.activeElement.blur();
  }

  return {
    dlg,
    open(opener: HTMLElement | null, p: Panel, pulses: boolean) {
      from = opener;
      can = pulses;
      held.on = true;
      doc.body.classList.add("setting");
      if (!dlg.open) dlg.showModal();
      edges.hold();
      if (!polling) (polling = true), requestAnimationFrame(poll);
      show(p);
      say(p === "main" ? w.title : p === "lang" ? w.langTitle : w.overTitle);
    },
    close
  };
}
