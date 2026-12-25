import { expect, test } from "@playwright/test";

const pages = [
  "/", "/about", "/services", "/industrial-cleaning", "/industries", "/projects",
  "/health-safety", "/contact", "/request-a-quote", "/privacy",
  ...[
    "air-conditioning-refrigeration", "industrial-plant-maintenance", "conveyor-maintenance-cleaning",
    "packaging-engineering", "metal-fabrication", "reverse-engineering", "plant-maintenance-automation",
    "industrial-spare-parts",
  ].map((id) => `/services/${id}`),
];

for (const path of pages) {
  test(`${path} is complete`, async ({ page, request }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(String(e)));
    page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));

    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    expect((await page.title()).length).toBeLessThanOrEqual(85);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description!.length).toBeGreaterThan(70);
    expect(description!.length).toBeLessThanOrEqual(160);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);

    // No sideways scrolling.
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

    // Every image shown at this width loads, and all of them have an alt attribute.
    await expect(page.locator("img:not([alt])")).toHaveCount(0);
    for (const img of await page.locator("main img, footer img").filter({ visible: true }).all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
    }

    // Every internal link resolves, including its #section.
    const links = await page.locator("a[href]").evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute("href")!))]);
    for (const href of links.filter((h) => h.startsWith("/") || h.startsWith("#"))) {
      const [target, hash] = href.split("#");
      const res = await request.get(target || path);
      expect(res.status(), href).toBe(200);
      const galleryFilter = target === "/projects" && hash;
      if (hash && !galleryFilter) expect(await res.text(), href).toContain(`id="${hash}"`);
    }

    // Phone and WhatsApp links only ever use the two current numbers.
    const phones = links.filter((h) => h.startsWith("tel:"));
    expect(new Set(phones)).toEqual(new Set(["tel:+27827930342", "tel:+260975427800"]));
    const chats = links.filter((h) => h.includes("wa.me")).map((h) => new URL(h).pathname);
    expect(new Set(chats)).toEqual(new Set(["/27827930342", "/260975427800"]));

    expect(problems).toEqual([]);
  });
}

test("each office shows its own details", async ({ page }) => {
  await page.goto("/contact");
  const sa = page.getByRole("article").filter({ hasText: "Johannesburg" });
  const zm = page.getByRole("article").filter({ hasText: "Lusaka" });

  await expect(sa).toContainText("2011/135696/07");
  await expect(sa).toContainText("4580262832");
  await expect(sa.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /wa\.me\/27827930342\?/);
  await expect(sa.getByRole("link", { name: "Call Johannesburg" })).toHaveAttribute("href", "tel:+27827930342");

  await expect(zm).toContainText("Kamuchi Plan Engineering Zambia Ltd");
  await expect(zm).toContainText("120150136175");
  await expect(zm.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /wa\.me\/260975427800\?/);
  await expect(zm.getByRole("link", { name: "Call Lusaka" })).toHaveAttribute("href", "tel:+260975427800");
});

test("navigation reaches every page", async ({ page, isMobile }) => {
  await page.goto("/");
  for (const [label, path] of [
    ["About us", "/about"], ["Services", "/services"], ["Industries", "/industries"], ["Projects", "/projects"],
    ["Health & safety", "/health-safety"], ["Contact", "/contact"], ["Home", "/"],
  ]) {
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    const nav = page.getByRole("navigation", { name: isMobile ? "Mobile" : "Main" });
    await nav.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(path);
    if (isMobile) await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
  }
});

test("gallery filters, opens and steps through images", async ({ page }) => {
  await page.goto("/projects");
  const tiles = page.locator("#gallery li");
  await expect(tiles).toHaveCount(25);
  await page.getByRole("button", { name: /Packaging machinery/ }).click();
  await expect(tiles).toHaveCount(2);

  await page.getByRole("button", { name: "Enlarge: Bottle washer" }).click();
  await expect(page.getByRole("dialog", { name: "Bottle washer" })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog", { name: "Contaminated case washer" })).toBeVisible();
  await page.getByRole("button", { name: "Next image" }).click();
  await expect(page.getByRole("dialog", { name: "Bottle washer" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  await page.goto("/services/reverse-engineering");
  await page.getByRole("link", { name: "See the engineering components in our gallery" }).click();
  await expect(page).toHaveURL("/projects#engineering-components");
  await expect(tiles).toHaveCount(13);
});

test("floating WhatsApp button offers both offices", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("button", { name: "Chat on WhatsApp" }).click();
  const panel = page.locator("#whatsapp-offices");
  await expect(panel.getByRole("link", { name: /Johannesburg/ })).toBeVisible();
  await expect(panel.getByRole("link", { name: /Lusaka/ })).toBeVisible();
});

test("unknown addresses get a helpful 404", async ({ page }) => {
  const res = await page.goto("/does-not-exist");
  expect(res!.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "We could not find that page" })).toBeVisible();
});

test("sitemap, robots and security headers are in place", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of pages.slice(1)) expect(sitemap).toContain(`${path}</loc>`);
  expect(await (await request.get("/robots.txt")).text()).toContain("sitemap.xml");
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
});
