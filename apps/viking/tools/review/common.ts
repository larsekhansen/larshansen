export const V = "../../src";
export const PK = "../../../../packages/pixelkit/src";
const imp = (p: string) => import(`${V}/${p}`);
const _play = await imp("game/play.ts");
const _phys = await import(`${PK}/physics.ts`);
/** The shield's rules go into every play: in line 1 he does not have it, Bygdøy gives it at its prow, and after Bygdøy it is his. */
const _shield = (await imp("game/shield.ts")).SHIELD_RULES;
/**
 * The body the players play (order 71, ADR 0059): `FEEL=snappy` in the environment for the viking page's body; the classic one
 * otherwise, as every run file before order 71 was played (then no play is given a body, and the runs are as they were, byte for byte).
 */
export const FEEL: string = process.env.FEEL ?? "classic";
const _feel = FEEL === "classic" ? {} : { feel: (await import(`${PK}/snappy.ts`)).FEELS[FEEL] };
if (FEEL !== "classic" && !_feel.feel) throw new Error(`FEEL=${FEEL}: no such body`);
export const play = { ..._play, newPlay: (def: any, opts: any = {}) => _play.newPlay(def, { shield: _shield, hasShield: def.rune > 10 || def.id === "encore", ..._feel, ...opts }), placeBodyAt: (p: any, x: number, bottom: number) => _phys.placeBody(p.body, x, bottom) };
export const physics = _phys;
export const bot = await imp("game/bot.ts");
export const R = await imp("levels/routes.ts");
export const LEVELS = [
  ["langkaia", (await imp("levels/langkaia.ts")).LANGKAIA, R.LANGKAIA_ROUTE],
  ["akershus", (await imp("levels/akershus.ts")).AKERSHUS, R.AKERSHUS_ROUTE],
  ["radhuset", (await imp("levels/radhuset.ts")).RADHUSET, R.RADHUSET_ROUTE],
  ["slottet", (await imp("levels/slottet.ts")).SLOTTET, R.SLOTTET_ROUTE],
  ["holmenkollen", (await imp("levels/holmenkollen.ts")).HOLMENKOLLEN, R.HOLMENKOLLEN_ROUTE],
  ["akerselva", (await imp("levels/akerselva.ts")).AKERSELVA, R.AKERSELVA_ROUTE],
  ["nordmarka", (await imp("levels/nordmarka.ts")).NORDMARKA, R.NORDMARKA_ROUTE],
  ["stortinget", (await imp("levels/stortinget.ts")).STORTINGET, R.STORTINGET_ROUTE],
  ["ekeberg", (await imp("levels/ekeberg.ts")).EKEBERG, R.EKEBERG_ROUTE],
  ["nabolaget", (await imp("levels/nabolaget.ts")).NABOLAGET, R.NABOLAGET_ROUTE],
  ["bygdoy", (await imp("levels/bygdoy.ts")).BYGDOY, R.BYGDOY_ROUTE],
  ["vigelandsparken", (await imp("levels/vigelandsparken.ts")).VIGELANDSPARKEN, R.VIGELANDSPARKEN_ROUTE],
  ["korketrekkeren", (await imp("levels/korketrekkeren.ts")).KORKETREKKEREN, R.KORKETREKKEREN_ROUTE],
  ["ostensjovannet", (await imp("levels/ostensjovannet.ts")).OSTENSJOVANNET, R.OSTENSJOVANNET_ROUTE],
  ["bjorvika", (await imp("levels/bjorvika.ts")).BJORVIKA, R.BJORVIKA_ROUTE],
  ["gamlebyen", (await imp("levels/gamlebyen.ts")).GAMLEBYEN, R.GAMLEBYEN_ROUTE],
  // The encore (order 29): every rune is held, so he has the pole and the shield.
  ["encore", (await imp("levels/encore.ts")).ENCORE, R.ENCORE_ROUTE],
] as const;
export const POLE = new Set(["akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen", "encore"]);

