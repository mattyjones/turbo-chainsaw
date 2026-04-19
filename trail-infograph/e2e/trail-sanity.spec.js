import { test, expect } from "@playwright/test";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pathToFileURL } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const pageUrl = pathToFileURL(path.join(root, "trail-graphic.html")).href;

function pause(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

test.describe("trail-graphic.html (headless)", () => {
  test("loads Chart.js, renders charts and directory, no console/page errors on hover", async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
    });

    await page.goto(pageUrl, { waitUntil: "networkidle", timeout: 60_000 });
    await page.waitForFunction(() => typeof Chart !== "undefined", null, {
      timeout: 30_000,
    });
    await pause(1500);

    await expect(page.locator("h1").first()).toContainText("North Shore MTB Guide");
    await expect(page.locator("canvas")).toHaveCount(3);

    for (const id of ["targetMixChart", "driveTimeChart", "terrainCompositionChart"]) {
      const canvas = page.locator(`#${id}`);
      const box = await canvas.boundingBox();
      if (box) {
        await canvas.hover({ position: { x: box.width / 2, y: box.height / 2 } });
        await pause(400);
      }
    }

    await expect(page.locator("#trailDirectory .glass-card")).toHaveCount(10);
    expect(errors, errors.join("\n")).toEqual([]);
  });
});
