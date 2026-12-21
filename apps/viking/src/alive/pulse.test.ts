import { describe, expect, test } from "bun:test";
import { PULSES, createPulse, pulseLog, pulseOf, type PulseKind } from "./pulse";
import { SHAKES } from "../render/feel";

// Order 112 (G20, ADR 0094): a pulse for each blow, ranked as the shake ranks them, sent to the last device used, and none while a card
// is up (the pause's too), on a `?debug` page unasked, with the pulses off, or by default where the motion is less.
const none = { lifeLost: false, hurt: false, splash: false, stomp: null, troll: null, boss: null } as const;

describe("which blow pulses", () => {
  test("each event its pulse, the largest of a step's", () => {
    expect(pulseOf(none, false)).toBeNull();
    expect(pulseOf(none, true)).toBe("land");
    expect(pulseOf({ ...none, stomp: 3 }, true)).toBe("stomp");
    expect(pulseOf({ ...none, troll: "hit" }, false)).toBe("stomp");
    expect(pulseOf({ ...none, boss: "hit" }, false)).toBe("stomp");
    expect(pulseOf({ ...none, hurt: true }, false)).toBe("hit");
    // A fall into water or a pit does not shake; it pulses only when it loses the life.
    expect(pulseOf({ ...none, hurt: true, splash: true }, false)).toBeNull();
    expect(pulseOf({ ...none, troll: "slam" }, false)).toBe("slam");
    expect(pulseOf({ ...none, boss: "slam" }, false)).toBe("slam");
    expect(pulseOf({ ...none, hurt: true, lifeLost: true }, false)).toBe("life");
    expect(pulseOf({ ...none, hurt: true, splash: true, lifeLost: true }, false)).toBe("life");
    expect(pulseOf({ ...none, boss: "beaten" }, false)).toBe("beaten");
    expect(pulseOf({ ...none, troll: "stone" }, false)).toBe("beaten");
    // Nothing else: a boss's windup, its wake, a gift or a rune.
    expect(pulseOf({ ...none, boss: "windup" }, false)).toBeNull();
    expect(pulseOf({ ...none, troll: "wake" }, false)).toBeNull();
  });

  test("ranked as the shake's sizes, each shorter than its shake and gentler than the next", () => {
    const shake: Partial<Record<PulseKind, keyof typeof SHAKES>> = { land: "land", stomp: "stomp", hit: "hurt", slam: "slam" };
    for (const [k, s] of Object.entries(shake) as [PulseKind, keyof typeof SHAKES][]) {
      expect(PULSES[k].rank).toBe(SHAKES[s].amp);
      expect(PULSES[k].ms).toBeLessThan((SHAKES[s].steps * 1000) / 60);
    }
    const size = (k: PulseKind) => [PULSES[k].ms, Math.max(PULSES[k].strong, PULSES[k].weak), PULSES[k].phone];
    for (const [a, b] of [["land", "stomp"], ["stomp", "slam"], ["hit", "slam"]] as [PulseKind, PulseKind][])
      size(a).forEach((v, i) => expect(v).toBeLessThan(size(b)[i]));
    for (const k of Object.keys(PULSES) as PulseKind[]) {
      expect(PULSES[k].ms).toBeLessThanOrEqual(100);
      expect(Math.max(PULSES[k].strong, PULSES[k].weak)).toBeLessThanOrEqual(0.75);
    }
    // The weak motor for what he does, the strong for what is done to him.
    expect(PULSES.stomp.weak).toBeGreaterThan(PULSES.stomp.strong);
    expect(PULSES.hit.strong).toBeGreaterThan(PULSES.hit.weak);
  });
});

/** A page's pulses with a pretended navigator: what was sent to a pad and a phone. */
function page(o: { search?: string; card?: boolean; store?: Record<string, string>; reduced?: boolean; touched?: boolean; pad?: boolean } = {}) {
  const sent: { pad: [string, Record<string, number>][]; phone: number[] } = { pad: [], phone: [] };
  const actuator = { playEffect: (t: string, p: Record<string, number>) => (sent.pad.push([t, p]), Promise.resolve("complete")) };
  const nav = {
    vibrate: (ms: number) => (sent.phone.push(ms), true),
    getGamepads: () => (o.pad === false ? [] : [null, { connected: true, vibrationActuator: actuator }])
  };
  const pulse = createPulse({
    nav,
    search: o.search ?? "",
    card: () => !!o.card,
    get: (k) => o.store?.[k] ?? null,
    reduced: () => !!o.reduced,
    touched: o.touched ?? true
  });
  return { pulse, sent };
}

describe("where a pulse goes", () => {
  test("a pad after a pad, a phone after a touch, nothing after the keys", () => {
    const a = page();
    a.pulse.feel("stomp", "pad", 10);
    expect(a.sent.pad).toEqual([["dual-rumble", { startDelay: 0, duration: 60, strongMagnitude: 0.15, weakMagnitude: 0.6 }]]);
    a.pulse.feel("hit", "touch", 100);
    expect(a.sent.phone).toEqual([20]);
    a.pulse.feel("slam", "key", 200);
    expect(a.sent.pad.length + a.sent.phone.length).toBe(2);
    // No step's blow, nothing.
    a.pulse.feel(null, "pad", 300);
    expect(a.sent.pad.length).toBe(1);
  });

  test("a phone only once it has been touched", () => {
    const a = page({ touched: false });
    a.pulse.feel("hit", "touch", 10);
    expect(a.sent.phone).toEqual([]);
  });

  test("none on a card, the pause's included", () => {
    const a = page({ card: true });
    for (const k of Object.keys(PULSES) as PulseKind[]) a.pulse.feel(k, "pad", 10), a.pulse.feel(k, "touch", 10);
    expect(a.sent).toEqual({ pad: [], phone: [] });
  });

  test("none on a ?debug page unasked; a pretended pad or phone logs and sends nothing", () => {
    const a = page({ search: "?debug&steps=40" });
    a.pulse.feel("slam", "pad", 10);
    a.pulse.feel("slam", "touch", 50);
    expect(a.sent).toEqual({ pad: [], phone: [] });
    pulseLog.length = 0;
    const b = page({ search: "?debug&pad" });
    b.pulse.feel("land", "key", 10);
    b.pulse.feel("life", "key", 40);
    expect(b.sent).toEqual({ pad: [], phone: [] });
    expect(pulseLog).toEqual([
      { step: 10, kind: "land", device: "pad", ms: 40, strong: 0, weak: 0.3 },
      { step: 40, kind: "life", device: "pad", ms: 100, strong: 0.75, weak: 0.35 }
    ]);
    pulseLog.length = 0;
    const c = page({ search: "?debug&vibrate", touched: false });
    c.pulse.feel("stomp", "key", 10);
    expect(pulseLog.map((p) => [p.device, p.ms])).toEqual([["phone", 20]]);
    pulseLog.length = 0;
  });

  test("off by the settings card, and by default where the motion is less", () => {
    const off = page({ store: { "viking.vibration": "0" } });
    off.pulse.feel("slam", "pad", 10);
    const less = page({ reduced: true });
    less.pulse.feel("slam", "pad", 10);
    expect(off.sent.pad.length + less.sent.pad.length).toBe(0);
    const chosen = page({ reduced: true, store: { "viking.vibration": "1" } });
    chosen.pulse.feel("slam", "pad", 10);
    expect(chosen.sent.pad.length).toBe(1);
    // A broken value is the default.
    const broken = page({ store: { "viking.vibration": "yes" } });
    broken.pulse.feel("slam", "pad", 10);
    expect(broken.sent.pad.length).toBe(1);
  });

  test("never continuous: a smaller blow inside a larger one's pulse is not sent", () => {
    const a = page();
    a.pulse.feel("slam", "pad", 10);
    a.pulse.feel("land", "pad", 12);
    a.pulse.feel("slam", "pad", 13);
    a.pulse.feel("land", "pad", 30);
    expect(a.sent.pad.map(([, p]) => p.duration)).toEqual([100, 100, 40]);
  });

  test("which devices can pulse", () => {
    expect(page().pulse.can(false)).toBe(true);
    expect(page({ pad: false }).pulse.can(true)).toBe(true);
    expect(page({ pad: false }).pulse.can(false)).toBe(false);
  });
});
