import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const component = await readFile(new URL("../app/resource-demo.tsx", import.meta.url), "utf8");

test("contains four deterministic fictional resource outcomes", () => {
  for (const name of [
    "Harbourview Welcome Centre",
    "North Junction Community Hub",
    "Harbourview Skills Bridge",
    "North Junction Career Commons",
  ]) assert.match(component, new RegExp(name));
  assert.match(component, /fixed four-row catalogue/i);
});

test("states synthetic, privacy and non-advice boundaries", () => {
  assert.match(component, /Synthetic newcomer profile/);
  assert.match(component, /Nothing is submitted, stored or shared/);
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
