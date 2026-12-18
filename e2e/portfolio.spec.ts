import { test, expect } from "@playwright/test";
test("locale and project anchors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/#projects");
  await expect(page.locator("#projects article")).toHaveCount(7);
  await expect(page.locator("#projects article").first().locator("h3")).toHaveText("Radio Atlas");
  await expect(page.locator("#project-7 a").last()).toHaveAttribute(
    "href",
    "https://radio-atlas-mu.vercel.app/es",
  );
  await expect(page.locator("#project-1 h3")).toHaveText("Portfolio interactivo");
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en#projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#project-1 h3")).toHaveText("Interactive Portfolio");
  await expect(page.locator("#project-7 a").last()).toHaveAttribute(
    "href",
    "https://radio-atlas-mu.vercel.app/en",
  );
  await page.getByRole("button", { name: "ES", exact: true }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  expect(errors).toEqual([]);
});
test("mobile keyboard and scroll lock", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await page.goto("/en");
  const menu = page.getByRole("button", { name: "Open navigation menu" });
  await menu.click();
  await expect(page.locator("body")).toHaveCSS("position", "fixed");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("dialog").getByText("Experience").click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator("#experience h2")).toBeInViewport();
  await expect(page.locator('nav a[aria-current="location"]').first()).toHaveText("Experience");
  await menu.click();
  await expect(page.locator('dialog a[aria-current="location"]')).toHaveText("Experience");
  await page.keyboard.press("Escape");
  await expect(page.locator("#experience h2")).toBeInViewport();
});
test("mobile menu closes by touch and keeps the page position", async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 375, height: 667 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  await page.goto("/#projects");
  await expect(page.locator("#projects h2")).toBeInViewport();
  const trigger = page.getByRole("button", { name: "Abrir menú de navegación" });
  const dialog = page.getByRole("dialog");
  const position = await page.evaluate(() => window.scrollY);
  await trigger.tap();
  await expect(dialog).toBeVisible();
  const active = dialog.locator('a[aria-current="location"]');
  await expect(active).toHaveText("Proyectos");
  await expect(active).toHaveCSS("font-weight", "700");
  await expect(active).toHaveCSS("background-color", "rgba(255, 175, 140, 0.1)");
  await page.touchscreen.tap(365, 300);
  await expect(dialog).toBeHidden();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(position);
  await trigger.tap();
  await dialog.getByRole("button", { name: /Cerrar/ }).tap();
  await expect(dialog).toBeHidden();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(position);
  await page.close();
});

test("optional music", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Play background music" }).click();
  const lamp = page.locator(".cabin-light");
  await expect(lamp).toHaveCSS("opacity", "1");
  await page.getByRole("button", { name: "Pause background music" }).click();
  await expect(lamp).toHaveCSS("opacity", "0");
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
});
test("responsive layout and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    const light = await page.locator(".cabin-light").boundingBox();
    expect(light).not.toBeNull();
    const windowX = light!.x + light!.width * 0.8;
    expect(windowX).toBeGreaterThan(0);
    expect(windowX).toBeLessThan(width);
    await expect(page.locator(".cabin-light")).toHaveCSS("transition-duration", "0s");
    await expect(page.locator(".panorama")).toHaveCSS("transform", "none");
  }
});
test("semantic content without JS", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Sobre mí" })).toBeVisible();
  await expect(page.locator("#contact")).toHaveCSS("opacity", "1");
  await page.close();
});

test("contact, profile links and social metadata", async ({ page }) => {
  await page.goto("/#contact");
  const contact = page.locator("#contact");
  await expect(contact.locator(".contact-card")).toHaveCount(3);
  await expect(contact.getByRole("link", { name: /Escribime/ })).toHaveAttribute(
    "href",
    "mailto:maticarlosarias@gmail.com",
  );
  await expect(contact.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/matiasarias27",
  );
  await expect(contact.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
    "href",
    "https://github.com/matiarias",
  );
  await expect(page.locator(".hero .role")).toHaveText("Software Engineer");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /andes-social-es.jpg$/,
  );
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en#contact$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /andes-social.jpg$/,
  );
  await expect(contact.getByRole("button", { name: "Copy email" })).toBeVisible();
});
test("keyboard navigation to the AI project and visible achievements", async ({ page }) => {
  await page.goto("/#about");
  const project = page.getByRole("link", { name: "Ver Portfolio interactivo" });
  await project.press("Enter");
  await expect(page).toHaveURL(/#project-1$/);
  await expect(page.locator("#project-1")).toBeFocused();
  await expect(page.locator("#project-1 h3")).toBeInViewport();
  await expect(page.locator("#experience ul").first().locator("li").last()).toBeVisible();
});

test("Spanish is the default even with English browser preferences", async ({ browser }) => {
  const page = await browser.newPage({ locale: "en-US", javaScriptEnabled: false });
  await page.goto("/es?ref=legacy#projects");
  await expect(page).toHaveURL(/\/es\?ref=legacy#projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://matiasarias.vercel.app/",
  );
  const root = "https://matiasarias.vercel.app/";
  for (const [path, lang] of [
    ["", "es"],
    ["en", "en"],
  ]) {
    await page.goto("/" + path);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", root + path);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", root + path);
    const profile = JSON.parse(
      await page.locator('script[type="application/ld+json"]').innerText(),
    );
    expect(profile).toMatchObject({
      "@type": "ProfilePage",
      inLanguage: lang,
      url: root + path,
      mainEntity: { name: "Matias Arias" },
    });
    expect(profile.hasPart).toHaveLength(7);
    expect(profile.name).toBe(await page.title());
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      profile.description,
    );
    for (const [attr, prefix] of [
      ["property", "og"],
      ["name", "twitter"],
    ]) {
      for (const [field, value] of Object.entries({
        title: profile.name,
        description: profile.description,
        image: profile.primaryImageOfPage.url,
        "image:alt": profile.primaryImageOfPage.caption,
      })) {
        await expect(page.locator(`meta[${attr}="${prefix}:${field}"]`)).toHaveAttribute(
          "content",
          String(value),
        );
      }
    }
    const card = await page.request.get(new URL(profile.primaryImageOfPage.url).pathname);
    expect(card.headers()["content-type"]).toContain("image/jpeg");
    for (const language of ["es", "en", "x-default"]) {
      await expect(page.locator(`link[hreflang="${language}"]`)).toHaveAttribute(
        "href",
        root + (language === "en" ? "en" : ""),
      );
    }
    await expect(page.locator('link[rel="icon"][sizes="any"]')).toHaveAttribute(
      "href",
      "/favicon.svg",
    );
  }
  await page.close();
});

for (const path of ["/", "/en"]) {
  test(`stable previews and contact links ${path}`, async ({ page }) => {
    await page.goto(path);
    const link = page.locator("#project-7 a").last();
    await link.hover();
    await expect(link).toHaveCSS("text-decoration-line", "underline");
    await expect(page.locator("#project-7 img")).toHaveCSS("transform", "none");
    const contact = page.locator("a.contact-card").first();
    await contact.hover();
    await expect(contact).toHaveCSS("transform", "none");
    await expect(contact.locator(".action")).toHaveCSS("text-decoration-line", "underline");
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator("html")).toHaveCSS("touch-action", "pan-x pan-y");
    await expect(page.locator("#experience details")).toHaveCount(0);
  });
}
