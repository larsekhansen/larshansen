/**
 * The help line's words for a gamepad (order 97, ADR 0079, #294): the page's words follow the last thing he played with, the keys, the
 * touch screen or a gamepad, switched as he picks it up (`main.ts`, `useDevice`). The pad's buttons as the kit reads them (`pollPad`, the
 * standard layout): the stick or the cross to walk, A (the bottom button) to jump, up at a door to go in, B or the right shoulder for the
 * dash, down for the shield. A file of its own, fetched the first time a pad is used.
 */
export const GAMEPAD_WORDS = {
  nb: {
    help: "Stikken eller korset for å gå, A for å hoppe, opp ved en dør for å gå inn.",
    level: (pole: boolean, shield: boolean) => `Stikken eller korset for å gå, A for å hoppe, opp ved en dør for å gå inn.${pole ? " B eller RB for et rykk." : ""}${shield ? " Hold ned for skjoldet." : ""}`,
    sledge: "På kjelken: A eller opp for å hoppe, ned for å dukke."
  },
  en: {
    help: "Stick or cross to walk, A to jump, up at a door to go in.",
    level: (pole: boolean, shield: boolean) => `Stick or cross to walk, A to jump, up at a door to go in.${pole ? " B or RB to dash." : ""}${shield ? " Hold down for the shield." : ""}`,
    sledge: "On the sledge: A or up to jump, down to duck."
  }
};
