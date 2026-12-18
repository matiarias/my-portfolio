import { portfolioContent } from "../data/portfolioContent.ts";
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";

const asset = (path) => readFileSync(path).toString("base64");
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const locale of ["es", "en"]) {
    const copy = portfolioContent[locale];
    const es = locale === "es";
    await page.setContent(`<!doctype html><html lang="${locale}"><meta charset="utf-8">
    <style>
      @font-face{font-family:Sora;src:url(data:font/woff2;base64,${asset("node_modules/@fontsource-variable/sora/files/sora-latin-wght-normal.woff2")})}
      @font-face{font-family:Lato;src:url(data:font/woff2;base64,${asset("node_modules/@fontsource/lato/files/lato-latin-400-normal.woff2")})}
      body{margin:0;color:#f6f1e9;background:linear-gradient(90deg,#101923f5,#101923c9 41%,transparent 77%),url(data:image/webp;base64,${asset("public/assets/andes.webp")}) center/cover;height:100vh;display:grid;align-content:center;padding-left:76px;font:30px Lato}
      header{color:#ffaf8c;font-size:23px;letter-spacing:2px}
      h1,h2{font-family:Sora;font-weight:600;letter-spacing:-.055em;margin:0}
      h1{font-size:92px;margin:22px 0 0}
      h2{font-size:45px;color:#b6c7fa}
      p{margin:30px 0 0}
    </style><header>${copy.hero.location}</header>
    <h1>Matias Arias</h1><h2>${copy.role}</h2>
    <p>${copy.metadata.cardLine}</p></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: `public/assets/andes-social${es ? "-es" : ""}.jpg`,
      quality: 92,
    });
  }
} finally {
  await browser.close();
}
