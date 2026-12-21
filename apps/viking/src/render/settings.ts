// The settings card (order 112, G95, G98, G82, ADR 0094): one card in the game's own hand (the pause card's board, letters and plates),
// reached from the pause card and from the line map (`alive/setup.ts` puts their buttons), in a chunk of its own fetched when it is
// first asked for (`vite.config.ts`). Its rows: the sound (the pause card's three choices, mirrored), the language, the motion, the
// pulses (where the device has a way), which thumb walks (on a touch screen; moved here from the pause card and the map), one line
// saying what the game does for access, and starting over behind a confirmation. Each row is a button: a press changes it (or opens its
// choices), its new value said in the live region. Keys (Tab or the arrows, Enter or Space, Escape back), touch, a pad (the cross or the
// stick, A, B) and a screen reader (a modal dialog, its title its name) all reach every row. A setting changes how the game is shown,
// heard or felt, never its rules; with nothing stored each is today's game (`game/settings.ts`).
import { CHOICES, choiceOf } from "../game/score/heard";
import { keep, langNow, motionNow, pulsesOn, putMotion, readSettings, startOver, type LangChoice, type MotionChoice } from "../game/settings";
import { view } from "@larshansen/pixelkit/paint";
import { browserLang } from "@larshansen/pixelkit/i18n";
import { letterCard, lettered } from "./lettering";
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
    sound.textContent = CHOICES[lang][choiceOf(mute()?.getAttribute("aria-pressed") === "true")];
    language.textContent = w.lang[LANGS.indexOf(s.lang)];
    motion.textContent = w.motion[MOTIONS.indexOf(motionNow())];
    vibration.textContent = w.vibration[+pulsesOn(s.vibration, view.reduced)];
    vibration.hidden = !can;
    const thumb = walkEl();
    walk.hidden = !doc.body.classList.contains("touch") || !thumb;
    walk.textContent = thumb?.textContent ?? "";
    for (const [c, b] of choices) {
      b.classList.toggle("primary", c === s.lang);
      b.setAttribute("aria-pressed", String(c === s.lang));
    }
  };
  const visible = () => [...panels[shown].querySelectorAll<HTMLButtonElement>("button")].filter((b) => !b.hidden);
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
    all[Math.max(0, Math.min(all.length - 1, at < 0 ? 0 : at + by))]?.focus({ preventScroll: true });
  };

  // A pad: the cross or the stick moves, A presses, B goes back a step. Start goes on (order 113): over the pause card the game resumes,
  // on the map the card closes, as one press of Start paused. What was held as the card came is let go first.
  const edges = createEdges();
  let polling = false;
  const press = () => (doc.activeElement instanceof HTMLButtonElement && dlg.contains(doc.activeElement) ? doc.activeElement : visible()[0])?.click();
  const backOut = () => dlg.dispatchEvent(new Event("cancel", { cancelable: true }));
  const poll = () => {
    if (!(polling = dlg.open)) return;
    const g = navigator.getGamepads?.().find((x) => x?.connected);
    if (g) {
      const e = edges.read(handOf(g));
      if (Object.values(e).some(Boolean)) padShown();
      onSettings(e, { move, press, back: backOut, goOn });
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
