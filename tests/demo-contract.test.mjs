import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const component = await readFile(new URL("../app/resource-demo.tsx", import.meta.url), "utf8");
const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");

test("contains four deterministic fictional resource outcomes", () => {
  for (const name of [
    "Harbourview Welcome Centre",
    "North Junction Community Hub",
    "Harbourview Skills Bridge",
    "North Junction Career Commons",
  ]) assert.match(component, new RegExp(name));
  assert.match(component, /fixed four-row catalogue/i);
});

test("states fictional, privacy and non-advice boundaries", () => {
  assert.match(component, /Fictional newcomer profile/);
  assert.match(component, /not sent to an application backend or persisted/);
  assert.match(component, /does not provide legal advice/);
  assert.match(component, /Availability not checked/);
});

test("does not add persistence, network or identity inputs", () => {
  assert.doesNotMatch(component, /\bfetch\s*\(|XMLHttpRequest|WebSocket|localStorage|sessionStorage/);
  assert.doesNotMatch(component, /type=["'](?:email|file|tel)["']|<textarea|formAction|action=/);
});

test("implements result focus and expandable local details", () => {
  assert.match(component, /resultHeading\.current\?\.focus\(\)/);
  assert.match(component, /aria-expanded=\{showDetails\}/);
  assert.match(component, /aria-controls="fictional-resource-details"/);
});

test("does not surround the demo with false live or conversion claims", () => {
  assert.match(page, /no live case, document, AI or provider services/i);
  assert.match(page, /no government affiliation, provider network or institutional integration/i);
  assert.match(page, /No lead form, monitored mailbox, pilot or partnership workflow/i);
  assert.doesNotMatch(page, /partnerships@canpath\.ca|Personalized AI support|Discuss partnership|Show me/);
  assert.doesNotMatch(`${page}\n${component}`, /prototype|synthetic|proposed/i);
});
