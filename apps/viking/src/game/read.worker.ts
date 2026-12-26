import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { answer } from "../render/workers";
import { READ_AT, readWalk } from "./readwalk";

// One level's signs along its route with one body (`render/read.test.ts`, order 135), in a worker of its own. The suite asks the page's body at
// an iPhone both ways up, the smallest phone and a desktop, the classic one at the iPhone both ways up; `all`, every screen.
answer(({ id, snappy, all }: { id: string; snappy: boolean; all: boolean }) => readWalk(id, snappy ? SNAPPY : undefined, all ? READ_AT : READ_AT.filter((q) => (snappy ? ["iPhone", "small", "iPhone, side", "desktop"] : ["iPhone", "iPhone, side"]).includes(q.name))));
