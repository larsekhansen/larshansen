// For tests only, never imported by the page: jobs drawn in workers side by side (order 68). Drawn on the suite's own thread, a walk
// through stand-in canvases left every file after it slower (orders 56, 65): the light census, the frame test's walk and the quiet count
// went into workers of their own, and with order 68 the palette, the warning and the reduced-motion tests' drawing too. A test hands its
// jobs to a pool (`workerPool`, kept for the file's tests and closed after them) or to `inWorkers` (once); a worker module answers each
// job with `answer`.

/**
 * Up to `n` workers of the module at `url` (four, or fewer where the machine has fewer cores), made when first asked for and kept, so a
 * file's tests load the game in them once. `run` hands them jobs, each worker taking the next as it finishes one, the costliest first if
 * the caller sorts them so: the results in the jobs' order; the first error fails the run. `close` ends them.
 */
export function workerPool(url: string, n = 4) {
  const workers: Worker[] = [];
  return {
    async run<J, R>(jobs: J[]): Promise<R[]> {
      const out = new Array<R>(jobs.length);
      const queue = jobs.map((job, i) => ({ job, i }));
      const k = Math.max(1, Math.min(n, navigator.hardwareConcurrency || 4, queue.length));
      while (workers.length < k) workers.push(new Worker(url));
      await Promise.all(
        workers.slice(0, k).map(async (w) => {
          for (let q = queue.shift(); q; q = queue.shift()) {
            const { job, i } = q;
            out[i] = await new Promise<R>((done, fail) => {
              w.onmessage = (e: MessageEvent<{ ok: R } | { error: string }>) => ("error" in e.data ? fail(new Error(e.data.error)) : done(e.data.ok));
              w.onerror = (e) => fail(e);
              w.postMessage(job);
            });
          }
        })
      );
      return out;
    },
    close() {
      for (const w of workers) w.terminate();
      workers.length = 0;
    }
  };
}

/** Runs `jobs` once in a pool of `n` workers of the module at `url`, and ends them: the results in the jobs' order. */
export async function inWorkers<J, R>(url: string, jobs: J[], n = 4): Promise<R[]> {
  const pool = workerPool(url, n);
  try {
    return await pool.run<J, R>(jobs);
  } finally {
    pool.close();
  }
}

/** In a worker module: answers every job posted to it with what `run` makes of it, or with the error it threw. */
export function answer<J, R>(run: (job: J) => R | Promise<R>) {
  const self = globalThis as unknown as Worker;
  self.onmessage = async (e: MessageEvent<J>) => {
    try {
      self.postMessage({ ok: await run(e.data) });
    } catch (err) {
      self.postMessage({ error: String((err as Error)?.stack ?? err) });
    }
  };
}
