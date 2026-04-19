import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(__dirname, "..", "trail-graphic.html");

test("trail-graphic.html exists and contains expected structure", () => {
  const html = readFileSync(htmlPath, "utf8");
  assert.match(html, /<!DOCTYPE html>/i);
  assert.match(html, /<canvas[^>]+id="targetMixChart"/);
  assert.match(html, /new Chart\(/);
});
