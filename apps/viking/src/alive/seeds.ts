// Seeds made from parts, hashed (order 86, #253). The kit's `seeded` is Lehmer's: its first number is the seed times 16807 over 2^31 - 1,
// so a small seed's first number is near 0 and near seeds' sequences run in step. Things seeded by an index (a streak's k, a piece's shape
// numbers) then share their first draws: every streak's left end alike, every ridge's largest wave at the same phase, every ship's hull
// the first colour. The kit's generator stays as it is (the front page's 28 pictures are byte-identical); the viking game hashes its own
// seeds here before it hands them over. FNV-1a over the parts' whole numbers.

/** A seed for the kit's `seeded`, made from parts and hashed: 1 to 2^31 - 2. */
export function hashed(...parts: number[]): number {
  let h = 0x811c9dc5;
  for (const p of parts) h = Math.imul(h ^ Math.floor(p), 16777619);
  return 1 + ((h >>> 0) % 2147483645);
}
