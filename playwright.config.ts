import { defineConfig, devices } from "@playwright/test";

/**
 * Runs against a production build: `npm run build && npm run test:e2e`.
 * A small local mail server stands in for the real mailbox.
 */
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: "http://localhost:3201" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: [
    { command: "node tests/mail-server.mjs", url: "http://localhost:3203/messages" },
    {
      command: "npx next start -p 3201",
      url: "http://localhost:3201",
      env: { SMTP_HOST: "127.0.0.1", SMTP_PORT: "3202", ENQUIRY_FROM: "website@example.test" },
    },
    {
      // Same build with no mail settings, to test the fallback.
      command: "npx next start -p 3204",
      url: "http://localhost:3204",
      env: { SMTP_HOST: "" },
    },
  ],
});
