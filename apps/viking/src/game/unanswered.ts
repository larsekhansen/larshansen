/**
 * `?debug&unanswered` (order 149): off, nobody answers him: the enemies of Langkaia and Akershus, the troll and the plough do what they did
 * before it. Read as the page opens, as `NOTICE` is.
 */
export const ANSWERED = { on: typeof location === "undefined" || !/[?&]debug\b/.test(location.search) || !/[?&]unanswered\b/.test(location.search) };
