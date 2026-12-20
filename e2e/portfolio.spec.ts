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
  const navLang = page.locator(".nav-lang");
  await expect(navLang.locator(".lang-sweep")).toHaveCount(0);
  await navLang.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en#projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#project-1 h3")).toHaveText("Interactive Portfolio");
  await expect(page.locator("#project-7 a").last()).toHaveAttribute(
    "href",
    "https://radio-atlas-mu.vercel.app/en",
  );
  const enOption = navLang.getByRole("button", { name: "EN", exact: true });
  await expect(enOption).toHaveClass(/lang-option--sweep/);
  await expect(enOption.locator(".lang-sweep")).toHaveAttribute("aria-hidden", "true");
  await navLang.getByRole("button", { name: "ES", exact: true }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  const esOption = navLang.getByRole("button", { name: "ES", exact: true });
  await expect(esOption).toHaveClass(/lang-option--sweep/);
  await expect(enOption).not.toHaveClass(/lang-option--sweep/);
  await expect(enOption.locator(".lang-sweep")).toHaveCount(0);
  await expect(navLang.locator(".lang-sweep")).toHaveAttribute("aria-hidden", "true");
  expect(errors).toEqual([]);
});

test("branded navigation, scrolled state and ridge progress", async ({ page }) => {
  await page.goto("/");
  const nav = page.locator(".site-nav");
  const brand = nav.locator(".brand").first();
  await expect(brand).toHaveAttribute("aria-label", "Matias Arias — Inicio");
  await expect(brand.locator("img")).toHaveAttribute("src", /\/favicon\.svg$/);
  await expect(brand.locator("img")).toHaveAttribute("alt", "");
  await expect(brand).toContainText("Matias Arias");
  const chipBox = await page.locator(".site-nav .player-chip").boundingBox();
  const langBox = await page.locator(".nav-lang .lang-switch").boundingBox();
  expect(langBox!.height).toBe(chipBox!.height);
  expect(Math.abs(langBox!.y - chipBox!.y)).toBeLessThanOrEqual(0.5);
  for (const option of await page.locator(".nav-lang .lang-option").all()) {
    const optionBox = await option.boundingBox();
    expect(optionBox!.height).toBeGreaterThanOrEqual(44);
    expect(optionBox!.width).toBeGreaterThanOrEqual(44);
  }
  await expect(nav).not.toHaveClass(/is-scrolled/);
  const ridgeClip = page.locator("#nav-ridge-clip rect");
  await expect(ridgeClip).toHaveAttribute("width", "0");
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 900);
  });
  await expect(nav).toHaveClass(/is-scrolled/);
  await expect.poll(async () => Number(await ridgeClip.getAttribute("width"))).toBeGreaterThan(0);
  await expect.poll(async () => Number(await ridgeClip.getAttribute("width"))).toBeLessThan(1200);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect
    .poll(async () => Number(await ridgeClip.getAttribute("width")))
    .toBeGreaterThan(1199.5);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(nav).not.toHaveClass(/is-scrolled/);
  await expect.poll(async () => Number(await ridgeClip.getAttribute("width"))).toBe(0);
});

test("mobile keyboard, focus and scroll lock", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await page.goto("/en");
  const menu = page.getByRole("button", { name: "Open navigation menu" });
  await menu.click();
  await expect(page.locator("body")).toHaveCSS("position", "fixed");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("dialog").getByRole("link", { name: "Experience", exact: true }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator("#experience h2")).toBeInViewport();
  await expect(page.locator("#experience")).toBeFocused();
  await expect(page.locator('nav a[aria-current="location"]').first()).toHaveText("Experience");
  await expect(page.locator("#mobile-navigation")).toHaveCount(0);
  await menu.click();
  await expect(page.locator('dialog a[aria-current="location"]')).toHaveText("Experience");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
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

test("language switch inside the drawer updates copy and keeps the section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#projects");
  await expect(page.locator(".nav-lang")).toBeHidden();
  await page.getByRole("button", { name: "Abrir menú de navegación" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const drawerLang = dialog.getByRole("group", { name: "Cambiar idioma" });
  await expect(drawerLang.getByRole("button", { name: "ES", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await drawerLang.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en#projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#project-1 h3")).toHaveText("Interactive Portfolio");
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("group", { name: "Change language" }).getByRole("button", {
      name: "EN",
      exact: true,
    }),
  ).toHaveAttribute("aria-pressed", "true");
  await dialog.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page).toHaveURL(/\/en#contact$/);
  await expect(page.locator("#contact")).toBeFocused();
  await expect(page.locator("#contact")).toBeInViewport();
  await expect(dialog).toBeHidden();
  await expect(page.locator("body")).not.toHaveCSS("position", "fixed");
});

test("optional music, time and persistence across locales", async ({ page }) => {
  await page.goto("/en");
  const audio = page.locator("audio");
  await expect(audio).toHaveCount(1);
  await expect(audio).toHaveJSProperty("paused", true);
  await page.locator(".player-deck .player-toggle").click();
  const lamp = page.locator(".cabin-light");
  await expect(lamp).toHaveCSS("opacity", "1");
  await expect(audio).toHaveJSProperty("paused", false);
  await expect(page.locator(".player-deck")).toHaveAttribute("data-playing", "true");
  await expect(page.locator(".site-nav .player-chip")).toHaveAttribute("data-playing", "true");
  await expect(page.locator(".site-nav .player-chip")).toHaveAccessibleName(
    "Pause background music",
  );
  await expect(page.locator(".player-time")).toBeVisible();
  await expect(page.locator(".player-time")).toHaveText(/\d+:\d{2}\s*\/\s*\d+:\d{2}/);

  await page.getByRole("button", { name: "ES", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(audio).toHaveCount(1);
  await expect(audio).toHaveJSProperty("paused", false);
  await expect(page.locator(".player-deck")).toHaveAttribute("data-playing", "true");
  await expect(page.locator(".site-nav .player-chip")).toHaveAttribute("data-playing", "true");
  await expect(page.locator(".site-nav .player-chip")).toHaveAccessibleName(
    "Pausar música de fondo",
  );
  await expect(page.locator(".player-deck")).toHaveAttribute("data-playing", "true");
  await expect(lamp).toHaveCSS("opacity", "1");

  await page.locator(".site-nav .player-chip").click();
  await expect(lamp).toHaveCSS("opacity", "0");
  await expect(audio).toHaveJSProperty("paused", true);
  await expect(page.locator(".player-deck")).toHaveAttribute("data-playing", "false");
  await expect(page.locator(".player-deck .player-toggle")).toHaveAccessibleName(
    "Reproducir música de fondo",
  );
});

test("drawer player reflects playback in the hero deck", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menú de navegación" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.locator(".player-chip-drawer").click();
  await expect(dialog.locator(".player-chip-drawer")).toHaveAttribute("data-playing", "true");
  await expect(page.locator("audio")).toHaveJSProperty("paused", false);
  await page.keyboard.press("Escape");
  await expect(page.locator(".player-deck")).toHaveAttribute("data-playing", "true");
  await page.locator(".player-deck .player-toggle").click();
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
});

test("player deck ridge follows playback progress", async ({ page }) => {
  await page.goto("/");
  const clip = page.locator("#player-ridge-clip rect");
  const ridge = page.locator(".player-ridge");
  await expect(ridge).toHaveAttribute("aria-hidden", "true");
  await expect(clip).toHaveAttribute("width", "0");
  await page.locator(".player-deck .player-toggle").click();
  await expect(page.locator("audio")).toHaveJSProperty("paused", false);
  await expect.poll(async () => Number(await clip.getAttribute("width"))).toBeGreaterThan(0);
  await page.evaluate(() => {
    const audio = document.querySelector("audio")!;
    audio.currentTime = audio.duration / 2;
  });
  await expect.poll(async () => Number(await clip.getAttribute("width"))).toBeGreaterThan(100);
  await expect.poll(async () => Number(await clip.getAttribute("width"))).toBeLessThan(140);
  await page.evaluate(() => {
    document.querySelector("audio")!.currentTime = 0;
  });
  await expect.poll(async () => Number(await clip.getAttribute("width"))).toBeLessThan(1);
  await page.locator(".player-deck .player-toggle").click();
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
});

test("music load failure is announced", async ({ page }) => {
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = () =>
      Promise.reject(new DOMException("Blocked", "NotAllowedError"));
  });
  await page.goto("/en");
  await page.locator(".player-deck .player-toggle").click();
  await expect(page.locator("#audio-status")).toBeVisible();
  await expect(page.locator("#audio-status")).toHaveText("Music could not be played.");
  await expect(page.locator(".player-deck")).toHaveAttribute("data-playing", "false");
  await expect(page.locator(".player-deck .player-toggle")).toHaveAccessibleName(
    "Play background music",
  );
});

test("responsive layout and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveCSS("touch-action", "pan-x pan-y");
  await expect(page.locator(".hero .cta")).toHaveCSS("touch-action", "manipulation");
  await expect(page.locator(".player-deck .player-toggle")).toHaveCSS(
    "touch-action",
    "manipulation",
  );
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
  await expect(page.locator("html")).not.toHaveClass(/\bjs\b/);
  await expect(page.getByRole("heading", { name: "Sobre mí" })).toBeVisible();
  await expect(page.locator("#contact .postcard")).toBeVisible();
  await expect(page.locator("#contact")).toHaveCSS("opacity", "1");
  await page.close();
});

test("contact postcard, profile links and social metadata", async ({ page }) => {
  await page.goto("/#contact");
  const contact = page.locator("#contact");
  await expect(contact.locator(".postcard")).toHaveCount(1);
  await expect(contact.locator(".contact-card")).toHaveCount(0);
  await expect(contact.locator(".profile-row")).toHaveCount(2);
  await expect(contact.locator(".postcard-email .address")).toHaveText("maticarlosarias@gmail.com");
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
  await expect(contact.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("target", "_blank");
  await expect(page.locator(".hero .role")).toHaveText("Software Engineer");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /andes-social-es.jpg$/,
  );
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en#contact$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /andes-social\.jpg$/,
  );
  await expect(contact.getByRole("button", { name: "Copy email" })).toBeVisible();
  await expect(contact.getByRole("link", { name: /Email me/ })).toHaveAttribute(
    "href",
    "mailto:maticarlosarias@gmail.com",
  );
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

test("projects grid and list views keep anchors, links and focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#projects");
  const gridButton = page.getByRole("button", { name: "Cuadrícula" });
  const listButton = page.getByRole("button", { name: "Lista" });
  const featured = page.locator("#project-7");
  await expect(gridButton).toHaveAttribute("aria-pressed", "true");
  await expect(listButton).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("#projects article")).toHaveCount(7);
  await expect(featured).toHaveClass(/project-featured/);
  await expect(featured.locator(".project-label")).toHaveText("Destacado");
  await expect(featured.locator("img").first()).toBeVisible();

  await listButton.click();
  await expect(listButton).toHaveAttribute("aria-pressed", "true");
  await expect(gridButton).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("#projects article")).toHaveCount(7);
  await expect(featured).toHaveClass(/project-row/);
  await expect(featured).not.toHaveClass(/project-featured/);
  await expect(featured.locator(".project-label")).toHaveText("Destacado");
  await expect(featured.locator("h3")).toHaveText("Radio Atlas");
  await expect(page.locator("#projects img")).toHaveCount(0);
  await expect(featured.locator("a").last()).toHaveAttribute(
    "href",
    "https://radio-atlas-mu.vercel.app/es",
  );

  await page.getByRole("link", { name: "Ver Portfolio interactivo" }).click();
  await expect(page).toHaveURL(/#project-1$/);
  await expect(page.locator("#project-1")).toBeFocused();
  await expect(page.locator("#project-1 h3")).toBeInViewport();
  await expect(listButton).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#projects article")).toHaveCount(7);

  await gridButton.click();
  await expect(gridButton).toHaveAttribute("aria-pressed", "true");
  await expect(listButton).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("#projects article")).toHaveCount(7);
  await expect(featured).toHaveClass(/project-featured/);
  await expect(featured.locator("img").first()).toBeVisible();
  await expect(featured.locator("a").last()).toHaveAttribute(
    "href",
    "https://radio-atlas-mu.vercel.app/es",
  );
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
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const link = page.locator("#project-7 a").last();
    await link.hover();
    await expect(link).toHaveCSS("text-decoration-line", "underline");
    await expect(page.locator("#project-7 img").first()).toHaveCSS("transform", "none");
    const contact = page.locator("#contact .profile-row").first();
    await contact.scrollIntoViewIfNeeded();
    await contact.hover();
    await expect(contact).toHaveCSS("transform", "none");
    await expect(contact.locator(".profile-icon")).toHaveCSS("transform", "none");
    await expect(contact.locator(".profile-name")).toHaveCSS("text-decoration-line", "underline");
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator("html")).not.toHaveCSS("touch-action", "pan-x pan-y");
    await expect(page.locator("#contact .cta")).toHaveCSS("touch-action", "manipulation");
    await expect(page.locator("#experience details")).toHaveCount(0);
  });
}
