import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import worker from "../worker/index.js";

test("serves existing static assets without a fallback", async () => {
  const calls = [];
  const response = await worker.fetch(new Request("https://example.test/assets/app.js"), {
    ASSETS: {
      fetch: async (request) => {
        calls.push(new URL(request.url).pathname);
        return new Response("asset", { status: 200 });
      },
    },
  });

  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["/assets/app.js"]);
});

test("falls back to index.html for an unknown app route", async () => {
  const calls = [];
  const response = await worker.fetch(
    new Request("https://example.test/flow/step-two?source=share", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async (request) => {
          const url = new URL(request.url);
          calls.push(url.pathname + url.search);
          return new Response(url.pathname === "/index.html" ? "app" : "missing", {
            status: url.pathname === "/index.html" ? 200 : 404,
          });
        },
      },
    },
  );

  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["/flow/step-two?source=share", "/index.html"]);
});

test("does not turn missing API or write requests into the app shell", async () => {
  for (const request of [
    new Request("https://example.test/api/missing", { headers: { accept: "application/json" } }),
    new Request("https://example.test/flow", { method: "POST", headers: { accept: "text/html" } }),
  ]) {
    let calls = 0;
    const response = await worker.fetch(request, {
      ASSETS: {
        fetch: async () => {
          calls += 1;
          return new Response("missing", { status: 404 });
        },
      },
    });

    assert.equal(response.status, 404);
    assert.equal(calls, 1);
  }
});

test("emits the files required by Sites packaging", async () => {
  await access(new URL("../dist/client/index.html", import.meta.url));
  await access(new URL("../dist/server/index.js", import.meta.url));
  await access(new URL("../dist/.openai/hosting.json", import.meta.url));
});

test("keeps the public evidence ledger on direct post URLs only", async () => {
  const source = await readFile(new URL("../src/App.jsx", import.meta.url), "utf8");
  const ledger = source.match(/const directEvidenceLedger = \[([\s\S]*?)\n\]\.sort/);
  const baseWorks = source.match(/const baseWorks = \[([\s\S]*?)\n\];/);
  const workIds = source.match(/const directNegativeWorkIds = \[([^\]]+)\]/);

  assert.ok(ledger, "direct evidence ledger must be present");
  assert.ok(baseWorks, "base work links must be present");
  assert.ok(workIds, "direct work id list must be present");

  const forbiddenSearchRoute = /douyin\.com\/search\/|xiaohongshu\.com\/search_result|s\.weibo\.com\/|modal_id=/;
  assert.doesNotMatch(ledger[1], forbiddenSearchRoute);
  assert.doesNotMatch(baseWorks[1], forbiddenSearchRoute);

  const explicitEvidenceCount = [...ledger[1].matchAll(/\n\s+id: "(?:R|XHS|WB)/g)].length;
  const directWorkCount = workIds[1].split(",").filter((value) => value.trim()).length;
  assert.equal(explicitEvidenceCount + directWorkCount, 64);
});
