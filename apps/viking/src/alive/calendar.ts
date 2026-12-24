// What day it is in Oslo, for the line map (order 127, ADR 0105): the year's few days it keeps, each a span of Oslo's own clock. A pure
// function of a moment: it asks no clock itself, so a test or a tool gives it the moment and gets the same answer on any day it is run.
// What the map does with them is `levels/kartDays.ts`. The snow (December to the end of February) and 17 May's flags are the kit's sky's
// (`skyFor` in `pixelkit/oslo.ts`), which knew them already; they are said here too, so the whole year is in one table.
import { osloClock } from "@larshansen/pixelkit/oslo";

const QUARTER = 900_000;
const HOUR = 3_600_000;
let quarter = NaN;
let ahead = 0;
/**
 * Oslo's wall clock at a moment, as milliseconds that read as it does in UTC. The offset is asked of the kit's clock once a quarter of an
 * hour (summer time begins and ends on one): a frame asks this, and the browser's formatter is dear.
 */
export function wallOf(now: Date): number {
  const ms = now.getTime();
  const q = Math.floor(ms / QUARTER);
  if (q !== quarter) (quarter = q), (ahead = osloClock(now).offset * HOUR);
  return ms + ahead;
}
/** The moment Oslo's clock shows `YYYY-MM-DD` or `YYYY-MM-DDTHH:MM[:SS]` (`?debug&date=`), or null where it cannot be read. */
export function momentOf(text: string): Date | null {
  const wall = Date.parse(`${text.length > 10 ? text : `${text}T12:00`}Z`);
  if (Number.isNaN(wall)) return null;
  // The offset at the moment itself: an hour's error in the first guess can only matter in the hour summer time changes.
  const first = wall - osloClock(new Date(wall)).offset * HOUR;
  return new Date(wall - osloClock(new Date(first)).offset * HOUR);
}

export interface Day {
  /** 1 December to the end of February: snow lies. */
  winter: boolean;
  /** 1 December to 13 January, the twentieth day, when it is carried out. */
  jul: boolean;
  /** 23 to 26 December. */
  porridge: boolean;
  /** New Year's night, from 18:00 to 02:00: seconds from midnight (before it, less than nothing); null outside it. */
  newYear: number | null;
  /** 17 May. */
  may17: boolean;
  /** Midsummer's eve, 23 June, from 19:00 to 01:00. */
  midsummer: boolean;
}

export function dayOf(now: Date): Day {
  const wall = wallOf(now);
  const d = new Date(wall);
  const month = d.getUTCMonth() + 1;
  const day = d.getUTCDate();
  const hour = d.getUTCHours();
  const on = (m: number, a: number, b = a) => month === m && day >= a && day <= b;
  return {
    winter: month === 12 || month <= 2,
    jul: month === 12 || on(1, 1, 13),
    porridge: on(12, 23, 26),
    newYear: on(12, 31) && hour >= 18 ? (wall - Date.UTC(d.getUTCFullYear() + 1, 0, 1)) / 1000 : on(1, 1) && hour < 2 ? (wall - Date.UTC(d.getUTCFullYear(), 0, 1)) / 1000 : null,
    may17: on(5, 17),
    midsummer: (on(6, 23) && hour >= 19) || (on(6, 24) && hour < 1)
  };
}
