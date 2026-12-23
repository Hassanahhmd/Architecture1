import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "./worker.js";

const ORIGIN = "https://studio.hassanlasheen.net";
const env = { ALLOWED_ORIGINS: ORIGIN, GEMINI_API_KEY: "test-key", MODEL: "test-model" };
const image = { image: "aGVsbG8=", media_type: "image/jpeg" };

const request = (body, { origin = ORIGIN, method = "POST" } = {}) =>
  new Request("https://ai.example/", {
    method,
    headers: { origin, "content-type": "application/json" },
    body: method === "POST" ? JSON.stringify(body) : undefined,
  });

const withFetch = async (reply, run) => {
  const real = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return reply();
  };
  try {
    return { response: await run(), calls };
  } finally {
    globalThis.fetch = real;
  }
};

const ok = () => Response.json({ candidates: [{ content: { parts: [{ text: '{"rooms":[]}' }] } }] });

test("returns the model text for an allowed site", async () => {
  const { response, calls } = await withFetch(ok, () => worker.fetch(request(image), env));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { text: '{"rooms":[]}' });
  assert.equal(response.headers.get("access-control-allow-origin"), ORIGIN);
  assert.match(calls[0].url, /models\/test-model:generateContent$/);
  assert.equal(calls[0].init.headers["x-goog-api-key"], "test-key");
});

test("refuses another site without calling the model", async () => {
  const { response, calls } = await withFetch(ok, () => worker.fetch(request(image, { origin: "https://evil.example" }), env));
  assert.equal(response.status, 403);
  assert.equal(calls.length, 0);
});

test("answers the browser preflight", async () => {
  const response = await worker.fetch(request(null, { method: "OPTIONS" }), env);
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-methods"), "POST");
});

test("rejects a bad type, a missing image and an oversized one", async () => {
  for (const [body, status] of [
    [{ ...image, media_type: "text/html" }, 400],
    [{ media_type: "image/png" }, 400],
    [{ ...image, image: "a".repeat(6_000_001) }, 413],
  ]) {
    const { response, calls } = await withFetch(ok, () => worker.fetch(request(body), env));
    assert.equal(response.status, status);
    assert.equal(calls.length, 0);
  }
});

test("passes on the busy signal and hides other upstream errors", async () => {
  for (const [upstream, status] of [[429, 429], [500, 502], [403, 502]]) {
    const { response } = await withFetch(
      () => new Response("secret detail", { status: upstream }),
      () => worker.fetch(request(image), env)
    );
    assert.equal(response.status, status);
    assert.doesNotMatch(await response.text(), /secret detail/);
  }
});

test("moves to the next model when one is busy or gone", async () => {
  const replies = [new Response("", { status: 503 }), new Response("", { status: 404 }), ok()];
  const { response, calls } = await withFetch(
    () => replies.shift(),
    () => worker.fetch(request(image), { ...env, MODEL: "first,second,third" })
  );
  assert.equal(response.status, 200);
  assert.deepEqual(calls.map((c) => c.url.match(/models\/(\w+):/)[1]), ["first", "second", "third"]);
});

test("moves to the next model when one does not answer in time", async () => {
  let calls = 0;
  const { response } = await withFetch(
    () => {
      calls += 1;
      if (calls === 1) throw new DOMException("too slow", "TimeoutError");
      return ok();
    },
    () => worker.fetch(request(image), { ...env, MODEL: "first,second" })
  );
  assert.equal(response.status, 200);
  assert.equal(calls, 2);
});

test("applies the per-visitor limit", async () => {
  const limited = { ...env, LIMITER: { limit: async () => ({ success: false }) } };
  const { response, calls } = await withFetch(ok, () => worker.fetch(request(image), limited));
  assert.equal(response.status, 429);
  assert.equal(calls.length, 0);
});
