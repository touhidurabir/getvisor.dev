import { defineConfig, devices } from "@playwright/test";

// The tests run against the built site in out/, served the way a static host
// would serve it (the `start` script). Build first: `npm test` does.
const PORT = Number(process.env.PORT ?? 4173);

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  // Each WebKit worker runs axe-core over a whole page, which is CPU-heavy: with
  // one worker per core the slowest pages ran past the 30 s timeout. Four workers
  // finish about as fast and leave headroom; CI runners have fewer cores still.
  workers: process.env.CI ? 2 : 4,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [{ name: "webkit", use: { ...devices["Desktop Safari"] } }],
  webServer: {
    command: `npm run start -- --no-port-switching -l ${PORT}`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
