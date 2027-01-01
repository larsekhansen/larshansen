import { rnd } from "./rnd";

// The snow in front of the talk in the lane (order 147): a few flakes, falling slowly. `t`, seconds; they hang where they are as long as it stands still.

export function snowfall(g: CanvasRenderingContext2D, size: { w: number; h: number }, where: { x: number; y: number; w: number; h: number }, t: number) {
  g.clearRect(0, 0, size.w, size.h);
  g.save();
  g.beginPath();
  g.rect(where.x, where.y, where.w, where.h);
  g.clip();
  const many = Math.round((size.w * size.h) / 4200);
  for (let k = 0; k < many; k++) {
    const near = rnd(k, 201);
    const speed = 9 + near * 20;
    const y = (rnd(k, 202) * (size.h + 20) + t * speed) % (size.h + 20);
    const x = (rnd(k, 203) * size.w + Math.sin(t * (0.3 + near * 0.4) + k) * (3 + near * 6) - t * 2 + size.w * 40) % size.w;
    const big = near > 0.82 ? 3 : near > 0.4 ? 2 : 1;
    g.fillStyle = near > 0.7 ? "#dfe6f6" : near > 0.4 ? "#a9b8d8" : "#6c7aa4";
    g.fillRect(Math.round(x), Math.round(y) - 10, big, big);
  }
  g.restore();
}
