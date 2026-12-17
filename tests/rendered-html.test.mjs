import assert from "node:assert/strict";
import test from "node:test";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

test("renders development preview metadata", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  const html = await response.text();
  assert.match(html, developmentPreviewMeta);
  assert.match(html, /Chris Koslowski/);
  assert.match(html, /Co-founder &amp; CEO/);
  assert.match(html, /Lina Franco/);
  assert.match(html, /Co-founder &amp; CSO · Chief Strategy Officer/);
  assert.doesNotMatch(html, /Ayush Ranjan|Saksham Sharma|Proposed internal project roles|owner confirmation required|Proposed project lead|Proposed operations role|Proposed finance role|Proposed technology role/i);
  assert.match(html, /property="og:image" content="https:\/\/canpath-b2c\.vercel\.app\/canpath-hero-family\.jpg\?v=20261216"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /name="twitter:image" content="https:\/\/canpath-b2c\.vercel\.app\/canpath-hero-family\.jpg\?v=20261216"/);
  assert.match(html, /canpath-river-logo-v2\.png/);
  assert.doesNotMatch(html, /prototype|synthetic|proposed/i);
});
