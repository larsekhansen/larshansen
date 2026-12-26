import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { answer } from "../render/workers";
import { READ_AT, readWalk } from "./readwalk";

// One level's signs along its route with one body (`render/read.test.ts`, order 135), in a worker of its own. The suite asks the page's body at
// the first six screens, the classic one at an iPhone both ways up; `all`, every screen.
answer(({ id, snappy, all }: { id: string; snappy: boolean; all: boolean }) => readWalk(id, snappy ? SNAPPY : undefined, all ? READ_AT : READ_AT.filter((_, i) => (snappy ? i < 6 : i === 0 || i === 3))));
