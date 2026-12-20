import { expect, test } from "@playwright/test";
import axe from "axe-core";

for (const locale of ["es", "en"]) {
  test(`project layout, visible achievements and accessibility in ${locale}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(locale === "es" ? "/" : "/en");
    await page.addScriptTag({ content: axe.source });
    await expect(page.locator("#experience details")).toHaveCount(0);
    const image = page.locator("#project-7 img");
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute("src", new RegExp("radio-atlas-" + locale));
    await image.evaluate((img: HTMLImageElement) => img.decode());
    for (const width of [1360, 390]) {
      await page.setViewportSize({ width, height: 850 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      const layout = await page
        .locator("#project-7")
        .evaluate((card) => card.clientWidth / card.nextElementSibling!.clientWidth);
      if (width > 1000) expect(layout).toBeGreaterThan(2);
      else expect(layout).toBe(1);
      const issues = await page.evaluate(async () => {
        const engine: typeof axe = Reflect.get(window, "axe");
        const report = await engine.run({
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        });
        return report.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]);
      });
      expect.soft(issues).toEqual([]);
    }

    await page.getByRole("button", { name: locale === "es" ? "Lista" : "List" }).click();
    await expect(page.locator("#projects article")).toHaveCount(7);
    await expect(page.locator("#projects img")).toHaveCount(0);
    for (const width of [1360, 390]) {
      await page.setViewportSize({ width, height: 850 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      const issues = await page.evaluate(async () => {
        const engine: typeof axe = Reflect.get(window, "axe");
        const report = await engine.run({
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        });
        return report.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]);
      });
      expect.soft(issues).toEqual([]);
    }
  });
}
