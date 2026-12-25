import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
  "base64",
);

// The limiter counts per address, so every test sends from its own.
test.beforeEach(async ({ context }, info) => {
  await context.setExtraHTTPHeaders({ "x-forwarded-for": `test-${info.project.name}-${info.title}` });
});

async function mailFrom(request: APIRequestContext, sender: string) {
  const all: string[] = await (await request.get("http://localhost:3203/messages")).json();
  return all.filter((m) => m.includes(sender));
}

async function fillContact(page: Page, email: string) {
  await page.getByLabel("Full name").fill("Test Visitor");
  await page.getByLabel("Company name").fill("Example Bottling");
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Phone number").fill("+260 97 000 0000");
  await page.getByLabel("Country").selectOption("Zambia");
}

test("contact form explains what is missing", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Submit enquiry" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByText("Enter your email address.")).toBeVisible();
  await expect(page.getByText("Choose your country.")).toBeVisible();
  await expect(page.getByText("Tick the box so we may use your details to reply.")).toBeVisible();
  await expect(page.locator("[aria-invalid=true]").first()).toBeFocused();

  await page.getByLabel("Email address").fill("not-an-email");
  await page.getByRole("button", { name: "Submit enquiry" }).click();
  await expect(page.getByText("Enter a valid email address")).toBeVisible();
});

test("contact form delivers the enquiry", async ({ page, request }, info) => {
  const email = `contact-${info.project.name}@example.test`;
  await page.goto("/contact");
  await fillContact(page, email);
  await page.getByLabel("Service required").selectOption("Industrial cleaning");
  await page.getByLabel("Message").fill("Please call about cleaning our bottle washer.");
  await page.getByRole("checkbox").check();
  await page.waitForTimeout(3000); // The API ignores forms completed faster than a person could.
  await page.getByRole("button", { name: "Submit enquiry" }).click();
  await expect(page.getByRole("heading", { name: "Enquiry sent" })).toBeVisible();
  await expect(page.getByText("Our Lusaka office will reply")).toBeVisible();

  const [mail] = await mailFrom(request, email);
  expect(mail).toMatch(/^To: Kay@Kamuchi\.co\.za/im);
  expect(mail).toMatch(/Reply-To: .*Test Visitor/i);
  expect(mail).toContain("Office: Lusaka");
});

test("quotation form delivers the request with attachments", async ({ page, request }, info) => {
  const email = `quote-${info.project.name}@example.test`;
  await page.goto("/request-a-quote");
  await page.getByLabel("Service required").selectOption("Reverse engineering");
  await page.getByLabel("Your engineering requirements").fill("Twenty bottle pads matched to the attached sample.");
  const picker = page.getByLabel(/Documents or equipment photographs/);
  await picker.setInputFiles({ name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("x") });
  await expect(page.getByText("Attach JPG, PNG, WebP or PDF files only.")).toBeVisible();
  await picker.setInputFiles([
    { name: "pad.png", mimeType: "image/png", buffer: png },
    { name: "drawing.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4 test") },
  ]);
  await expect(page.getByRole("list", { name: "Attached files" }).getByRole("listitem")).toHaveCount(2);
  await page.getByRole("radio", { name: /Johannesburg/ }).check();
  await fillContact(page, email);
  await page.getByRole("checkbox").check();
  await page.waitForTimeout(3000);
  await page.getByRole("button", { name: "Send quotation request" }).click();
  await expect(page.getByRole("heading", { name: "Quotation request sent" })).toBeVisible();

  const [mail] = await mailFrom(request, email);
  expect(mail).toContain("filename=pad.png");
  expect(mail).toContain("filename=drawing.pdf");
  expect(mail).toContain("Office: Johannesburg");
});

test("without a mailbox, the form offers WhatsApp and email instead", async ({ page }) => {
  await page.goto("http://localhost:3204/contact");
  await fillContact(page, "fallback@example.test");
  await page.getByLabel("Service required").selectOption("Metal fabrication");
  await page.getByLabel("Message").fill("Two stainless conveyor stands, please.");
  await page.getByRole("checkbox").check();
  await page.waitForTimeout(3000);
  await page.getByRole("button", { name: "Submit enquiry" }).click();
  await expect(page.getByText("Online sending is not available at the moment.")).toBeVisible();
  const href = await page.getByRole("link", { name: "Send on WhatsApp" }).getAttribute("href");
  expect(href).toContain("wa.me/260975427800");
  expect(decodeURIComponent(href!)).toContain("Two stainless conveyor stands, please.");
  await expect(page.getByLabel("Full name")).toHaveValue("Test Visitor");
});

test.describe("API", () => {
  const valid = {
    kind: "contact", name: "Test Visitor", company: "", email: "api@example.test", phone: "+27 82 000 0000",
    country: "South Africa", service: "Metal fabrication", message: "Two conveyor stands, please.",
    consent: "yes", elapsed: "9000",
  };
  const origin = { origin: "http://localhost:3201" };

  test("rejects other origins and invalid data", async ({ request }) => {
    const foreign = await request.post("/api/enquiries", { headers: { origin: "https://evil.test" }, multipart: valid });
    expect(foreign.status()).toBe(403);
    const invalid = await request.post("/api/enquiries", { headers: origin, multipart: { ...valid, email: "x" } });
    expect(invalid.status()).toBe(422);
    const disguised = await request.post("/api/enquiries", {
      headers: origin,
      multipart: { ...valid, files: { name: "a.png", mimeType: "image/png", buffer: Buffer.from("<script>") } },
    });
    expect((await disguised.json()).fields.files).toContain("damaged");
  });

  test("drops spam without sending it", async ({ request }, info) => {
    const email = `bot-${info.project.name}@example.test`;
    const bait = await request.post("/api/enquiries", { headers: origin, multipart: { ...valid, email, website: "http://spam" } });
    const instant = await request.post("/api/enquiries", { headers: origin, multipart: { ...valid, email, elapsed: "20" } });
    expect([bait.status(), instant.status()]).toEqual([200, 200]);
    expect(await mailFrom(request, email)).toEqual([]);
  });

  test("limits repeated sends from one address", async ({ request }, info) => {
    const headers = { ...origin, "x-forwarded-for": `limit-${info.project.name}` };
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) statuses.push((await request.post("/api/enquiries", { headers, multipart: valid })).status());
    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
  });
});
