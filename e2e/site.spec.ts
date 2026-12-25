import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/** The browser skips the parts of a page that are far from the screen, and gives them no real colours or sizes yet.
 *  A check that reads the whole page first has them all drawn, as they are for a visitor who scrolls there. */
const drawWholePage = (page: Page) => page.addStyleTag({ content: "#top ~ section, body > footer { content-visibility: visible !important; }" });

const routes = ["", "/about", "/projects", "/projects/store", "/reels", "/tour", "/estimator", "/library", "/lab/quiz", "/lab/lighting", "/lab/panorama", "/lab/materials"];
const locales = [
  { l: "en", dir: "ltr" },
  { l: "ar", dir: "rtl" },
];

for (const { l, dir } of locales) {
  for (const r of routes) {
    test(`${l}${r || "/"} renders with ${dir}, no page errors, no serious axe issues`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => /Content Security Policy|violates/i.test(m.text()) && errors.push(m.text()));
      await page.route("**/villa-tour/**", (route) => route.abort());
      await page.route("**/*tiktok*", (route) => route.abort());
      await page.goto(`/${l}${r}/`, { waitUntil: "networkidle" });
      await expect(page.locator("html")).toHaveAttribute("lang", l);
      await expect(page.locator("html")).toHaveAttribute("dir", dir);
      await expect(page.locator("h1").first()).toBeVisible();
      await drawWholePage(page);
      await page.waitForTimeout(800); // let the 500 ms scroll reveal finish so axe does not read mid-fade colours
      // on a busy machine the reveals start late: also wait until every fade has ended
      await page.waitForFunction(() =>
        document.getAnimations().every((a) => !(a instanceof CSSTransition) || a.playState !== "running"),
      );
      const { violations } = await new AxeBuilder({ page }).analyze();
      const bad = violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
      expect(bad).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

test("estimator opens on the Essential range", async ({ page }) => {
  await page.goto("/en/estimator/");
  await expect(page.locator("aside")).toContainText("990,000 – 1,550,000");
  await expect(page.locator("aside")).toContainText("6,188 – 9,688");
});

test("projects open on nine picks, expand to 18, and Retail shows the Kabbani showroom", async ({ page }) => {
  await page.goto("/en/projects/");
  await expect(page.locator("article")).toHaveCount(9);
  await expect(page.locator("article").first()).toContainText("Built");
  await expect(page.locator("article", { hasText: "Kabbani" })).toContainText("Proposed design");
  await page.getByRole("button", { name: "Show all 18 projects" }).click();
  await expect(page.locator("article").nth(9).locator("a").first()).toBeFocused();
  await expect(page.locator("article")).toHaveCount(18);
  await page.getByRole("button", { name: "Retail & Commercial" }).click();
  await expect(page.locator("article")).toHaveCount(4);
  await expect(page.locator("article", { hasText: "Kabbani" })).toHaveCount(1);
  await page.getByRole("button", { name: "Interior" }).click();
  await expect(page.locator("article")).not.toHaveCount(18);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator("article")).toHaveCount(18);
});

test("quiz gives a result and retake restarts", async ({ page }) => {
  await page.goto("/en/lab/quiz/");
  for (let i = 0; i < 3; i++) await page.locator("main button").first().click();
  await expect(page.getByRole("button", { name: /retake/i })).toBeVisible();
  await page.getByRole("button", { name: /retake/i }).click();
  await expect(page.locator("main")).toContainText("Question 1");
});

test("locale switch goes to the other language", async ({ page }) => {
  await page.goto("/en/");
  await page.getByRole("link", { name: "العربية" }).first().click();
  await expect(page).toHaveURL(/\/ar\//);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("project quick view opens from the grid with URL state, deep link works, details page stays direct", async ({ page }) => {
  await page.goto("/en/projects/");
  await page.locator("article a").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page).toHaveURL(/\?project=[a-z0-9-]+/);
  const url = page.url();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).not.toHaveURL(/project=/);
  await page.goto(url);
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.goto("/en/projects/store/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("root always opens English: fresh, after an Arabic visit, with an Arabic browser language and a stale cookie", async ({ browser }) => {
  for (const opts of [{}, { locale: "ar-EG" }]) {
    const ctx = await browser.newContext(opts);
    await ctx.addCookies([{ name: "NEXT_LOCALE", value: "ar", url: "http://localhost:4173" }]).catch(() => {});
    const page = await ctx.newPage();
    await page.goto("/");
    await page.waitForURL(/\/en\/$/);
    await page.goto("/ar/");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await page.goto("/");
    await page.waitForURL(/\/en\/$/);
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await ctx.close();
  }
});

test("locale switch keeps the corresponding page and stores nothing", async ({ page }) => {
  await page.goto("/en/projects/");
  await page.getByRole("link", { name: "العربية" }).first().click();
  await expect(page).toHaveURL(/\/ar\/projects\/$/);
  expect(await page.evaluate(() => document.cookie)).not.toContain("NEXT_LOCALE");
  await page.getByRole("link", { name: "English" }).first().click();
  await expect(page).toHaveURL(/\/en\/projects\/$/);
});

test("CSP meta is present and the tour starts and loads under it", async ({ page }) => {
  const csp: string[] = [];
  page.on("console", (m) => /Content Security Policy|violates/i.test(m.text()) && csp.push(m.text()));
  await page.goto("/en/tour/");
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
  await page.getByRole("button").filter({ hasText: /start|begin|enter|explore/i }).first().click();
  const frame = page.locator("iframe").first();
  await expect(frame).toBeVisible();
  await expect(frame).toHaveAttribute("src", /villa-tour/);
  await page.waitForTimeout(1500);
  expect(csp).toEqual([]);
});

test("OpenGraph and Twitter image tags point at the shipped og.png", async ({ page, request }) => {
  await page.goto("/en/");
  const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
  expect(og).toMatch(/og\.png$/);
  expect((await request.get("/og.png")).status()).toBe(200);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
});

test("gallery full screen opens, steps, closes with Escape and returns focus", async ({ page }) => {
  await page.goto("/en/projects/store/");
  const expand = page.getByRole("button", { name: /expand|full/i }).first();
  await expand.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("1 /");
  await dialog.getByRole("button", { name: /next/i }).click();
  await expect(dialog).toContainText("2 /");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(expand).toBeFocused();
});

test("the Mountain View flat opens on a render, and its before/after line moves by mouse and keyboard", async ({ page }) => {
  await page.goto("/en/projects/neoclassical-apartment/");
  await expect(page.locator("main img").first()).toHaveAttribute("src", /mountain-view-roof-pergola-night/);
  await expect(page.getByRole("heading", { name: "Before and after, same spot" })).toBeVisible();
  const sliders = page.locator('input[type="range"]');
  await expect(sliders).toHaveCount(5);
  const first = sliders.first();
  const picture = first.locator("..");
  const box = (await picture.boundingBox())!;
  await picture.click({ position: { x: box.width * 0.2, y: box.height / 2 } });
  expect(Number(await first.inputValue())).toBeLessThan(35);
  const before = Number(await first.inputValue());
  await first.press("ArrowRight");
  expect(Number(await first.inputValue())).toBe(before + 1);
  // the arrow keys belong to the slider while it is focused, so the gallery stays on its first picture
  await expect(page.locator('a[aria-current="true"]')).toHaveAttribute("href", /mountain-view-roof-pergola-night/);
});

test("estimator has 4 unit types, a 50-600 step 5 slider at 160, 3 tiers and 4 add-ons", async ({ page }) => {
  await page.goto("/en/estimator/");
  const range = page.locator('input[type="range"]');
  await expect(range).toHaveAttribute("min", "50");
  await expect(range).toHaveAttribute("max", "600");
  await expect(range).toHaveAttribute("step", "5");
  await expect(range).toHaveValue("160");
  await expect(page.getByRole("radio")).toHaveCount(3);
  await expect(page.locator('input[type="checkbox"]')).toHaveCount(4);
  for (const n of ["Apartment", "Villa / Duplex", "Corporate Office", "Retail Store"]) await expect(page.getByRole("button", { name: n })).toBeVisible();
  await page.getByRole("button", { name: "Retail Store" }).click();
  await expect(page.locator("aside")).not.toContainText("990,000 –");
});

test("lab: lighting has 3 modes, materials 3 presets, panorama 2 rooms with auto-rotate and reset", async ({ page }) => {
  await page.goto("/en/lab/lighting/");
  const modes = ["Morning Sun", "Golden Hour", "Night Architectural Scene"];
  for (const m of modes) await page.getByRole("button", { name: new RegExp(m) }).click();
  await expect(page.getByText("09:00 PM").first()).toBeVisible();
  await page.goto("/en/lab/materials/");
  await expect(page.getByRole("button", { name: /Royal Neoclassical|Warm Modern|Modern Executive/ })).toHaveCount(3);
  await page.getByRole("button", { name: /Warm Modern/ }).click();
  await page.goto("/en/lab/panorama/");
  await page.getByRole("button", { name: /Panoramic Master Suite/ }).click();
  await page.getByRole("button", { name: "Auto-rotate" }).click();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.getByRole("button", { name: /Modern Kitchen/ })).toBeVisible();
});

test("reels: only one TikTok player at a time, six videos", async ({ page }) => {
  await page.route("**/player/v1/**", (r) => r.abort());
  await page.goto("/en/reels/");
  const grid = page.locator("ul").filter({ has: page.locator("button") }).first();
  await expect(grid.locator("> li")).toHaveCount(6);
  await grid.locator("> li button").nth(0).click();
  await expect(page.locator("iframe[src*=tiktok]")).toHaveCount(1);
  await grid.locator("> li button").nth(1).click();
  await expect(page.locator("iframe[src*=tiktok]")).toHaveCount(1);
});

test("tour: poster first, iframe only after start, gone after leaving the route", async ({ page }) => {
  await page.route("**/villa-tour/**", (r) => r.abort());
  await page.goto("/en/tour/");
  await expect(page.locator("iframe")).toHaveCount(0);
  await page.getByRole("button", { name: "Start the walkthrough" }).click();
  await expect(page.locator("iframe")).toHaveCount(1);
  await page.locator('header nav a[href$="/en/projects/"]').first().click();
  await expect(page).toHaveURL(/\/en\/projects\/$/);
  await expect(page.locator("iframe")).toHaveCount(0);
});

test("the newest tour: pressing the host opens the walk, the film loads only on play, then he asks for a message", async ({ page }) => {
  const films: string[] = [];
  page.on("request", (r) => r.url().includes("/tours/") && films.push(r.url()));
  await page.goto("/en/");
  await expect(page.locator("a.tour-figure")).toHaveAttribute("href", "/home-tour/?lang=en");
  await page.getByRole("link", { name: /Watch the film/ }).click();
  await expect(page).toHaveURL(/\/en\/tour\/#home-tour$/);
  const stage = page.locator("#home-tour .tour-stage");
  await expect(stage).toHaveAttribute("data-pose", "point");
  expect(films).toEqual([]);
  await stage.getByRole("button", { name: /Watch the film/ }).click();
  await expect(stage).toHaveAttribute("data-pose", "phone");
  await expect.poll(() => films.length).toBeGreaterThan(0);
  await expect(stage.getByRole("link", { name: /Message me/ })).toHaveAttribute("href", /^https:\/\/wa\.me\/\d+\?text=/);
});

test("the residence tour stands first on the tours page and its own page answers", async ({ page, request }) => {
  await page.goto("/en/tour/");
  await expect(page.locator("#residence-tour").getByRole("link", { name: "Enter the tour" })).toHaveAttribute("href", "/residence-tour/?lang=en");
  expect((await request.get("/residence-tour/")).status()).toBe(200);
  expect((await request.get("/residence-tour/data/tour.json")).ok()).toBe(true);
});

test("the residence tour starts when its button is pressed", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/residence-tour/?lang=en");
  await page.locator("#start").click({ timeout: 60_000 });
  await expect(page.locator("#tools")).toBeVisible();
});

test("mobile drawer opens, lists routes and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/en/");
  const toggle = page.locator('button[aria-controls="mobile-nav"]');
  await expect(page.locator("#mobile-nav")).toBeHidden();
  await toggle.click();
  await expect(page.locator("#mobile-nav")).toBeVisible();
  await expect(page.locator("#mobile-nav nav a").first()).toBeVisible();
  await toggle.click();
  await expect(page.locator("#mobile-nav")).toBeHidden();
});

test("every header link navigates on a click from another route", async ({ page }) => {
  for (const [from, to] of [["/en/about/", "/en/estimator/"], ["/en/estimator/", "/en/projects/"], ["/en/projects/", "/en/tour/"], ["/en/tour/", "/en/about/"], ["/en/about/", "/en/"]]) {
    await page.goto(from);
    await page.locator(`header nav a[href$="${to}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`${to}$`));
  }
});

test("analytics download only after the first interaction, and keep queued events", async ({ page }) => {
  const requested: string[] = [];
  await page.route(/googletagmanager\.com|clarity\.ms/, (route) => {
    requested.push(new URL(route.request().url()).host);
    return route.abort();
  });
  await page.goto("/en/");
  await page.waitForFunction(() => typeof (window as unknown as { gtag?: unknown }).gtag === "function");
  await page.waitForTimeout(1000);
  expect(requested).toEqual([]);
  await page.keyboard.press("Tab");
  await expect.poll(() => [...requested].sort()).toEqual(["www.clarity.ms", "www.googletagmanager.com"]);
  const queued = await page.evaluate(() => (window as unknown as { dataLayer: ArrayLike<unknown>[] }).dataLayer.map((entry) => entry[0]));
  expect(queued).toEqual(["js", "config"]);
});

test("content below the fold is revealed on scroll", async ({ page }) => {
  await page.goto("/en/");
  await drawWholePage(page);
  const card = page.locator("main div.transition-\\[opacity\\,transform\\]").last();
  await expect(card).toHaveCSS("opacity", "0");
  await page.emulateMedia({ media: "print" });
  await expect(card).toHaveCSS("opacity", "1");
  await page.emulateMedia({ media: "screen" });
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveCSS("opacity", "1");
});

test("canonical, sitemap and robots use the studio domain", async ({ page, request }) => {
  await page.goto("/ar/estimator/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:\/\/studio\.hassanlasheen\.net\/ar\/estimator\/?$/);
  for (const file of ["/sitemap.xml", "/robots.txt"]) {
    const body = await (await request.get(file)).text();
    expect(body).toContain("https://studio.hassanlasheen.net/");
    expect(body).not.toContain("github.io");
  }
});

test("home opens on the Kabbani facade and the featured projects, without the before/after pairs", async ({ page, request }) => {
  await page.goto("/ar/");
  await expect(page.locator("#night-scene .night-base")).toBeVisible();
  await expect(page.locator('#top a[href="/ar/projects/kabbani-facades/"]')).toBeVisible();
  const tiles = page.locator("#top + section li a");
  await expect(tiles).toHaveCount(7);
  await expect(tiles.first()).toHaveAttribute("href", "/ar/projects/retail-mivida/");
  await expect(tiles.nth(1)).toHaveAttribute("href", "/ar/projects/neoclassical-apartment/"); // the two built projects lead
  for (const href of await tiles.evaluateAll((links) => links.map((a) => a.getAttribute("href") ?? ""))) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
  await expect(page.locator('img[src*="before-after"]')).toHaveCount(0);
});

test("the night scene drives, breathes, pauses and plays sound only on request", async ({ page }) => {
  const audio: string[] = [];
  page.on("request", (request) => {
    if (request.url().endsWith(".mp3")) audio.push(request.url());
  });
  await page.goto("/en/");
  await page.locator("#night-scene").scrollIntoViewIfNeeded(); // it rests while out of sight
  const car = page.locator(".night-car").first();
  const left = () => car.evaluate((el) => el.getBoundingClientRect().left);
  const before = await left();
  await expect.poll(left).not.toBe(before);
  expect(await page.locator("#night-scene").evaluate((el) => el.clientWidth / el.clientHeight)).toBeCloseTo(2.5, 1);

  const wheel = page.locator(".night-wheel").first();
  await expect(wheel).toHaveCSS("animation-name", "night-turn");

  await page.getByRole("button", { name: "Pause the scene" }).click();
  await expect(car).toHaveCSS("animation-play-state", "paused");
  await expect(wheel).toHaveCSS("animation-play-state", "paused");
  await page.getByRole("button", { name: "Play the scene" }).click();
  await expect(car).toHaveCSS("animation-play-state", "running");

  expect(audio).toHaveLength(0);
  await page.getByRole("button", { name: "Play the night sound" }).click();
  await expect(page.getByRole("button", { name: "Mute" })).toBeVisible();
  await expect.poll(() => audio.length).toBe(1);
  await page.getByRole("button", { name: "Mute" }).click();
  await expect(page.getByRole("button", { name: "Play the night sound" })).toBeVisible();
});

for (const locale of ["en", "ar"]) {
  test(`people in the street show one step at a time (${locale})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/${locale}/`);
    const offsets = await page.locator(".night-walker").evaluateAll((walkers) =>
      walkers.map((walker) => walker.querySelector("img")!.getBoundingClientRect().left - walker.getBoundingClientRect().left),
    );
    expect(offsets.length).toBeGreaterThan(4);
    for (const offset of offsets) expect(Math.abs(offset)).toBeLessThan(1);
  });
}

test("the night scene is a still picture for visitors who prefer reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/");
  await expect(page.locator(".night-car").first()).toHaveCSS("animation-name", "none");
  await page.locator("#night-scene").scrollIntoViewIfNeeded();
  await expect(page.locator(".night-car").nth(4)).toBeInViewport();
  await expect(page.getByRole("button", { name: "Pause the scene" })).toBeHidden();
});

test("the Mivida proof opens its project, and the library is reached from the footer only", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator("main")).not.toContainText("Design Scape Library");
  await expect(page.locator('footer a[href="/en/library/"]')).toBeVisible();
  const proof = page.locator("#top").getByRole("link", { name: /280 m².*45 days/ });
  await expect(proof).toBeInViewport();
  for (const picture of await proof.locator("img").all()) await expect(picture).toHaveAttribute("src", /mivida-(lounge|partition|main-space)/);
  await proof.click();
  await expect(page).toHaveURL(/retail-mivida/);
  await expect(page.getByText("Built", { exact: true })).toBeVisible();
});

for (const l of ["en", "ar"]) {
  test(`${l}: the whole sound button takes clicks, the hero stage does not cover it`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/${l}/`);
    const button = page.getByRole("button", { name: l === "en" ? "Play the night sound" : "شغّل صوت الليل" });
    const covered = await button.evaluate((el) => {
      const { left, width, top, bottom } = el.getBoundingClientRect();
      return [top + 4, bottom - 4].filter((y) => !el.contains(document.elementFromPoint(left + width / 2, y)));
    });
    expect(covered).toEqual([]);
  });
}

test("the header offers only the other language, and Escape closes the phone menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/projects/");
  const header = page.locator("header").first();
  await expect(header.getByRole("link", { name: "English" })).toHaveCount(0);
  await header.getByRole("button", { name: "Menu" }).click();
  await expect(page.locator("#mobile-nav")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-nav")).toBeHidden();
  await expect(header.getByRole("button", { name: "Menu" })).toBeFocused();
  await header.getByRole("link", { name: "العربية" }).click();
  await expect(page).toHaveURL(/\/ar\/projects/);
  await expect(page.locator("header").first().getByRole("link", { name: "العربية" })).toHaveCount(0);
});

test("a weak connection shows the outline of the next page, then the page", async ({ page }) => {
  await page.route("**/*.txt*", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 2500));
    await route.continue().catch(() => {}); // the page may close before a prefetch is let through
  });
  await page.goto("/en/");
  await page.locator("header").getByRole("link", { name: "About", exact: true }).first().click();
  const outline = page.locator(".page-skeleton");
  await expect(outline).toBeVisible();
  await expect(page.getByRole("status").filter({ hasText: "Opening the page" })).toHaveCount(1);
  const headerBottom = await page.locator("header").first().evaluate((el) => el.getBoundingClientRect().bottom);
  const outlineTop = await outline.evaluate((el) => el.getBoundingClientRect().top);
  expect(outlineTop).toBeLessThanOrEqual(headerBottom + 1); // no strip of the old page between them
  await expect(page).toHaveURL(/\/en\/about\/$/, { timeout: 15_000 });
  await expect(outline).toHaveCount(0);
});

test("going back to the page already open cancels the wait, and the phone menu opens during one", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/*.txt*", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 6000));
    await route.continue().catch(() => {});
  });
  await page.goto("/en/");
  const outline = page.locator(".page-skeleton");
  const menu = page.locator("header button[aria-controls]");
  const about = page.locator("#mobile-nav").getByRole("link", { name: "About", exact: true });
  await expect(async () => { // a press before the page has come alive does nothing
    if (!(await about.isVisible())) await menu.click();
    await expect(about).toBeVisible({ timeout: 500 });
  }).toPass();
  await about.click();
  await expect(outline).toBeVisible();
  await menu.click();
  const home = page.locator("#mobile-nav").getByRole("link", { name: "Home", exact: true });
  await home.click(); // Playwright refuses this if the outline lies over the menu
  await expect(outline).toHaveCount(0);
  await page.waitForTimeout(700);
  await expect(outline).toHaveCount(0);
});

test("a picture's place glows until the picture arrives", async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route("**/images/projects/**", async (route) => {
    await held;
    await route.continue().catch(() => {});
  });
  await page.goto("/en/projects/", { waitUntil: "domcontentloaded" });
  const place = page.locator(".skeleton").first();
  const glow = () => place.evaluate((el) => getComputedStyle(el, "::before").content);
  expect(await glow()).toBe('""');
  release();
  await expect(place.locator("img").first()).toHaveAttribute("data-loaded", "");
  expect(await glow()).toBe("none");
});

test("on a phone an upright photo gets an upright frame", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ar/projects/neoclassical-apartment/");
  const picture = page.locator("main img").first();
  const frame = picture.locator("..");
  const shape = () => frame.evaluate((el) => el.clientHeight / el.clientWidth);
  await expect(picture).toHaveAttribute("src", /mountain-view-roof-pergola-night/);
  expect(await shape()).toBeLessThan(0.7);
  await page.locator('main a[href*="mountain-view-stair"]').click();
  await expect.poll(shape).toBeGreaterThan(1.2);
});

test("the page closes on the night colour of the header, with the booking button in orange", async ({ page }) => {
  const colour = (selector: string) => page.locator(selector).last().evaluate((el) => getComputedStyle(el).backgroundColor);
  for (const path of ["/ar/", "/en/about/"]) {
    await page.goto(path);
    const night = await colour("header.sticky");
    expect(await colour("main section"), path).toBe(night);
    expect(await colour("footer"), path).toBe(night);
  }
  await page.goto("/ar/");
  expect(await colour('main section a[href="/ar/book/"]')).toBe("rgb(255, 143, 58)");
});

test("no page paints anything in the old olive green", async ({ page }) => {
  for (const path of ["/ar/", "/en/about/", "/ar/estimator/", "/en/book/", "/ar/projects/", "/en/lab/quiz/"]) {
    await page.goto(path);
    const green = await page.evaluate(() => {
      const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
      const isGreen = (colour: string) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = colour;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
        return a > 60 && g >= r && g > b + 5;
      };
      return [...document.querySelectorAll("body *")]
        .filter((el) => {
          const style = getComputedStyle(el);
          return isGreen(style.color) || isGreen(style.backgroundColor);
        })
        .map((el) => el.outerHTML.slice(0, 120));
    });
    expect(green, path).toEqual([]);
  }
});

test("the drawing story moves from the plan to the finished store with the scroll", async ({ page }) => {
  await page.goto("/ar/");
  const step = (index: number) => page.locator(".story-step").nth(index);
  const photo = () => page.locator(".story").evaluate((el) => Number((el as HTMLElement).style.getPropertyValue("--photo")));
  await page.locator(".story").scrollIntoViewIfNeeded();
  await expect(step(0)).toHaveAttribute("data-on", "true");
  await step(2).getByRole("button").click();
  await expect(step(2)).toHaveAttribute("data-on", "true");
  await expect.poll(photo).toBe(1);
  await step(0).getByRole("button").click();
  await expect(step(0)).toHaveAttribute("data-on", "true");
  await expect.poll(photo).toBe(0);
});

test("with less motion the drawing story is one screen, and its steps are pressed", async ({ browser }) => {
  const page = await (await browser.newContext({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } })).newPage();
  await page.goto("/en/");
  await drawWholePage(page);
  const story = page.locator(".story");
  expect((await story.boundingBox())!.height).toBeLessThan(844);
  await story.getByRole("button", { name: /Built/ }).click();
  await expect(story.locator(".story-step").nth(2)).toHaveAttribute("data-on", "true");
});

test("on a phone held sideways the whole drawing story can be reached", async ({ browser }) => {
  const page = await (await browser.newContext({ viewport: { width: 844, height: 390 } })).newPage();
  await page.goto("/ar/");
  const link = page.locator(".story a");
  await link.scrollIntoViewIfNeeded();
  await expect(link).toBeInViewport({ ratio: 1 });
  await page.locator(".story-step").nth(1).getByRole("button").click();
  await expect(page.locator(".story-step").nth(1)).toHaveAttribute("data-on", "true");
});

test("a project's picture grows from its card into the window and back", async ({ page }) => {
  await page.goto("/en/projects/");
  await page.evaluate(() => {
    const seen: string[] = ((window as unknown as { seen: string[] }).seen = []);
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = ((change: ViewTransitionUpdateCallback) => {
      const transition = start(change);
      transition.ready.then(() => {
        const parts = document.getAnimations().map((a) => (a.effect as KeyframeEffect).pseudoElement ?? "");
        seen.push(parts.some((part) => part.includes("group(picture-morph)")) ? "grew" : "cut");
      });
      return transition;
    }) as typeof document.startViewTransition;
  });
  const seen = () => page.evaluate(() => (window as unknown as { seen: string[] }).seen);
  await page.locator("article a[data-in-place]").first().hover();
  await page.waitForLoadState("networkidle");
  await page.locator("article a[data-in-place]").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect.poll(seen).toEqual(["grew"]);
  await page.waitForTimeout(600);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect.poll(seen).toEqual(["grew", "grew"]);
});

test("dots on a project's picture name what is under them, and leave with the picture", async ({ page }) => {
  await page.goto("/en/projects/kabbani-facades/");
  const dots = page.getByRole("group", { name: "Details on the picture" }).getByRole("button");
  await expect(dots).toHaveCount(5);
  await dots.nth(3).click();
  await expect(page.getByText("A planted promenade in front")).toBeVisible();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByText("A planted promenade in front")).toHaveCount(0);
});

test("the Kabbani facade is at night until someone asks for the day", async ({ page }) => {
  const asked: string[] = [];
  page.on("request", (request) => asked.push(request.url()));
  await page.goto("/ar/projects/kabbani-facades/");
  const facade = page.locator(".facade-lights");
  await facade.scrollIntoViewIfNeeded();
  await expect(facade).toHaveAttribute("data-lit", "true");
  expect(asked.filter((url) => url.includes("front-day"))).toHaveLength(0);
  await facade.getByRole("button").click();
  await expect(facade).toHaveAttribute("data-lit", "false");
  await facade.getByRole("button").click();
  await expect(facade).toHaveAttribute("data-lit", "true");
});

test("the calculator counts to the same total the WhatsApp message carries", async ({ page }) => {
  await page.goto("/en/estimator/");
  const area = page.locator("input[type=range]");
  const total = page.locator("aside .tabular-nums").first();
  // on a busy machine the slider can be moved before the page is listening, so move it again
  await expect(async () => {
    await area.fill("500");
    await area.fill("450");
    await expect(total).toHaveText("2,744,500 – 4,319,500", { timeout: 1000 });
  }).toPass();
  await expect(page.locator("aside a[href*='wa.me']")).toHaveAttribute("href", /2%2C744%2C500/);
});

test("the light rests on the portrait, follows the scroll to the entrance and melts away", async ({ page }) => {
  await page.goto("/ar/");
  const top = page.locator("#top");
  await expect(top).toHaveAttribute("data-sun", "up");
  await expect(page.locator(".hero-sunlit")).toHaveCSS("opacity", "1");
  await page.locator("#night-scene").evaluate((scene) => scene.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(page.locator(".hero-sunlit")).toHaveCSS("opacity", "0");
  await expect(top).toHaveAttribute("data-sun", "set");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(top).toHaveAttribute("data-sun", "up");
});

test("the street is at night, and by day only when asked", async ({ page }) => {
  const asked: string[] = [];
  page.on("request", (request) => asked.push(request.url()));
  await page.goto("/en/");
  const day = page.locator(".night-day");
  await page.locator("#night-scene").evaluate((scene) => scene.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(page.locator(".night-base")).toBeVisible();
  await expect(day).toBeHidden();
  expect(asked.filter((url) => url.includes("/scene/day-"))).toHaveLength(0);
  await page.getByRole("button", { name: "See it by day" }).click();
  await expect(day).toHaveCSS("opacity", "1");
  await page.getByRole("button", { name: "Back to night" }).click();
  await expect(day).toHaveCSS("opacity", "0");
});

test("with reduced motion the light stays on the portrait", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/en/");
  await page.locator("#night-scene").evaluate((scene) => scene.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(page.locator("#top")).toHaveAttribute("data-sun", "up");
  await expect(page.locator(".hero-sunlit")).toHaveCSS("opacity", "1");
  await context.close();
});

test("the person at the gate says who he is in the same scene, and the street comes back", async ({ page }) => {
  await page.goto("/en/");
  const person = page.getByRole("button", { name: "Who is the light on?" });
  const panel = page.getByRole("group", { name: "Hassan Lasheen" });
  await expect(panel).toBeHidden();
  await person.click();
  await expect(panel).toBeVisible();
  // caught off guard first, then he introduces himself
  await expect(page.locator(".meet-words")).toBeVisible();
  await expect(page.locator(".meet")).toHaveAttribute("data-stage", "ready", { timeout: 10_000 });
  await expect(panel).toContainText("I designed the facade behind me");
  await expect(panel.getByRole("link")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Back to the street" })).toBeFocused();
  await expect(page).toHaveURL(/\/en\/$/);
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(person).toBeFocused();
});

test("the cartoon guide has a place of its own, asks three questions and writes the message", async ({ page }) => {
  await page.goto("/ar/projects/store/");
  const guide = page.locator("site-guide");
  await guide.locator(".go").click();
  for (const answer of ["فيلا", "من 100 لـ 200 م²", "خلال 3 شهور"]) await guide.getByRole("button", { name: answer }).click();
  const href = await guide.locator("a.go").getAttribute("href");
  const message = new URL(href!).searchParams.get("text");
  for (const part of ["المكان: فيلا", "المساحة: من 100 لـ 200 م²", "البداية: خلال 3 شهور", "متجر مجوهرات"]) expect(message).toContain(part);
  // a block in the page, never something that floats over it
  expect(await guide.evaluate((el) => getComputedStyle(el).position)).toBe("static");
});

test("the guide greets a returning visitor once and goes on from the open question", async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem("lds-guide")) localStorage.setItem("lds-guide", JSON.stringify({ last: 1, answers: { type: 1 }, seen: { title: "Store", url: "/en/projects/store/" } }));
  });
  await page.goto("/en/projects/");
  const guide = page.locator("site-guide");
  await expect(guide.locator(".text")).toContainText("Good to see you again");
  await expect(guide.getByRole("link", { name: /Store/ })).toBeVisible();
  await guide.locator(".go").click();
  await expect(guide.locator(".about")).toHaveText("Question 2 of 3");
  await page.reload();
  await expect(guide.locator(".text")).toContainText("This is my work");
});

test("the guide is silent until his sound button is pressed", async ({ page }) => {
  const recordings: string[] = [];
  page.on("request", (request) => { if (request.url().includes("/guide/voice/")) recordings.push(request.url()); });
  await page.goto("/en/about/");
  const guide = page.locator("site-guide");
  await expect(guide.locator(".text")).toBeVisible();
  expect(recordings).toEqual([]);
  await guide.getByRole("button", { name: "Hear this line" }).click();
  await expect.poll(() => recordings.length).toBeGreaterThan(0);
  expect(recordings[0]).toContain("/voice/en/about.mp3");
});
