// Self-check for the build-time GitHub fallback: `bun run check`
import assert from "node:assert/strict";
import { repoStats } from "./github";

globalThis.fetch = (async () => { throw new TypeError("fetch failed"); }) as unknown as typeof fetch;
assert.deepEqual(await repoStats("dotfiles"), {}, "network error -> no stats");

globalThis.fetch = (async () => new Response("rate limited", { status: 403 })) as unknown as typeof fetch;
assert.deepEqual(await repoStats("dotfiles"), {}, "HTTP error -> no stats");

console.log("github fallback: ok");
