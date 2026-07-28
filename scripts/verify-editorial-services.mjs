import { spawn } from "node:child_process";
import { access } from "node:fs/promises";
import process from "node:process";
import { chromium } from "playwright-core";
import {
  allocateEphemeralPort,
  hasExited,
  stopOwnedProcess,
  waitForOwnedProcessReady,
} from "./editorial-verifier-helpers.mjs";

const macChromeFallback =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const chromeExecutable = process.env.CHROME_PATH || macChromeFallback;

const viewports = [
  { width: 375, touch: true },
  { width: 768, touch: true },
  { width: 1024, touch: false },
  { width: 1440, touch: false },
];

const services = [
  {
    name: "Same Day Courier UK",
    summary: "Dedicated UK delivery, one vehicle and one job.",
    status: "SD-01 · UK nationwide",
    proof: "Van collection aimed within 60 minutes, subject to availability",
    imageAlt: "Dedicated same day courier van travelling on a UK route",
  },
  {
    name: "European Dedicated Transport",
    summary: "Door-to-door UK and European road freight.",
    status: "EU-02 · UK ↔ Europe",
    proof: "In-house customs paperwork support",
    imageAlt: "Dedicated European road freight vehicle carrying a direct load",
  },
  {
    name: "Temperature Controlled Transport",
    summary: "Dedicated cold-chain transport from -25°C to +25°C.",
    status: "TC-03 · Cold chain",
    proof: "-25°C to +25°C capability",
    imageAlt: "Refrigerated vehicle used for temperature controlled transport",
  },
  {
    name: "Hazardous Freight Transport",
    summary:
      "Dedicated dangerous-goods movements across the UK and Europe.",
  },
  {
    name: "HIAB Crane & Moffett Transport",
    summary: "Specialist delivery with lifting and unloading on site.",
  },
  {
    name: "Aircraft on Ground Courier",
    summary: "Priority aviation logistics for urgent aircraft parts.",
  },
  {
    name: "FORS Accredited Transport",
    summary: "Safety-led transport for construction and major projects.",
  },
];

const journeyTitles = [
  "Brief the Job",
  "Confirm Collection",
  "Drive Direct",
  "Stay Updated",
  "Receive Proof",
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function requireChromeExecutable() {
  try {
    await access(chromeExecutable);
  } catch {
    throw new Error(
      `Chrome executable not found at "${chromeExecutable}". Set CHROME_PATH to a Chromium-compatible browser executable.`,
    );
  }
}

async function waitForHttpReady(baseUrl, server, output) {
  const deadline = Date.now() + 60_000;

  while (Date.now() < deadline) {
    if (hasExited(server)) {
      throw new Error(
        `Owned Next.js process exited before HTTP readiness.\n${output.join("")}`,
      );
    }

    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // The production server is still starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(`Timed out waiting for ${baseUrl}.\n${output.join("")}`);
}

async function tabTo(page, label) {
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  });

  for (let index = 0; index < 80; index += 1) {
    await page.keyboard.press("Tab");
    const activeLabel = await page.evaluate(
      () => document.activeElement?.getAttribute("aria-label") ?? "",
    );
    if (activeLabel === label) return;
  }

  throw new Error(`Keyboard navigation did not reach "${label}"`);
}

async function assertSelection(routeBook, service, width) {
  const selected = routeBook.getByRole("button", {
    name: service.name,
    exact: true,
  });
  await selected.waitFor();

  assert(
    (await selected.getAttribute("aria-pressed")) === "true",
    `${width}px: ${service.name} is not selected`,
  );
  assert(
    (await routeBook.locator('[aria-pressed="true"]').count()) === 1,
    `${width}px: Route Book does not have exactly one selected service`,
  );

  const stage = routeBook.getByTestId("route-book-stage");
  await stage.getByText(service.status, { exact: true }).waitFor();
  assert(
    (await stage.getByTestId("route-book-active-proof").textContent())?.trim() ===
      service.proof,
    `${width}px: shared proof did not update for ${service.name}`,
  );
  assert(
    (await stage.getByRole("img", { name: service.imageAlt }).count()) === 1,
    `${width}px: shared image did not update for ${service.name}`,
  );
}

async function verifyRouteBook(page, width, touch) {
  const routeBook = page.locator(
    'section[aria-labelledby="transport-services-heading"]',
  );
  assert((await routeBook.count()) === 1, `${width}px: Route Book is missing`);

  const titles = routeBook.getByRole("heading", { level: 3 });
  assert(
    (await titles.count()) === services.length,
    `${width}px: expected seven service titles`,
  );

  for (const service of services) {
    assert(
      await routeBook
        .getByRole("heading", { level: 3, name: service.name, exact: true })
        .isVisible(),
      `${width}px: service title "${service.name}" is not visible`,
    );
    assert(
      await routeBook.getByText(service.summary, { exact: true }).isVisible(),
      `${width}px: service summary "${service.summary}" is not visible`,
    );
  }

  const links = routeBook.getByRole("link");
  assert(
    (await links.count()) === 1,
    `${width}px: expected exactly one Route Book link`,
  );
  assert(
    (await links.first().getAttribute("href")) === "/same-day-uk",
    `${width}px: Route Book link does not point to /same-day-uk`,
  );

  const media = routeBook.getByTestId("route-book-media");
  assert(
    (await media.count()) === services.length,
    `${width}px: expected seven shared media images`,
  );
  assert(
    (await media.evaluateAll(
      (items) =>
        items.filter((item) => item.getAttribute("aria-hidden") === "true")
          .length,
    )) === 6,
    `${width}px: expected six inactive media items hidden from accessibility`,
  );
  assert(
    (await routeBook.getByRole("img").count()) === 1,
    `${width}px: inactive media remains in the accessibility tree`,
  );

  const initialMediaState = await media.evaluateAll((items) =>
    items.map((item) => ({
      ariaHidden: item.getAttribute("aria-hidden"),
      opacity: Number(getComputedStyle(item).opacity),
      transform: getComputedStyle(item).transform,
      transitionProperty: getComputedStyle(item).transitionProperty,
    })),
  );
  assert(
    initialMediaState.filter(({ ariaHidden, opacity }) =>
      ariaHidden === "true" ? opacity === 0 : opacity > 0,
    ).length === services.length,
    `${width}px: inactive Route Book media is not visually hidden`,
  );
  assert(
    initialMediaState.every(
      ({ transform, transitionProperty }) =>
        (transform === "none" ||
          transform === "matrix(1, 0, 0, 1, 0, 0)") &&
        !transitionProperty.split(",").map((value) => value.trim()).includes(
          "transform",
        ),
    ),
    `${width}px: reduced motion did not keep Route Book media static`,
  );

  const europeanControl = routeBook.getByRole("button", {
    name: services[1].name,
    exact: true,
  });
  if (touch) {
    await europeanControl.tap();
  } else {
    await page.mouse.move(0, 0);
    await europeanControl.locator("xpath=ancestor::li").hover();
  }
  await assertSelection(routeBook, services[1], width);

  if (!touch) await page.mouse.move(0, 0);
  await tabTo(page, services[2].name);
  await assertSelection(routeBook, services[2], width);
  assert(
    await routeBook
      .getByRole("button", { name: services[2].name, exact: true })
      .evaluate((button) => document.activeElement === button),
    `${width}px: keyboard focus did not select the temperature service`,
  );

  await page.waitForTimeout(250);
  assert(
    (await media.evaluateAll((items) =>
      items.every((item) => item.getAnimations({ subtree: true }).length === 0),
    )),
    `${width}px: reduced-motion Route Book media kept moving`,
  );

  const imageStates = await media.locator("img").evaluateAll((images) =>
    images.map((image) => ({
      complete: image.complete,
      naturalWidth: image.naturalWidth,
    })),
  );
  assert(
    imageStates.length === services.length &&
      imageStates.every(({ complete, naturalWidth }) => complete && naturalWidth > 0),
    `${width}px: one or more Route Book images failed to load`,
  );
}

async function verifyJourney(page, width) {
  const journey = page.locator(
    'section[aria-labelledby="delivery-journey-heading"]',
  );
  assert((await journey.count()) === 1, `${width}px: Delivery Journey is missing`);

  const chapters = journey.getByTestId("journey-chapter");
  assert(
    (await chapters.count()) === journeyTitles.length,
    `${width}px: expected five journey chapters`,
  );
  assert(
    JSON.stringify(
      await chapters.locator("h3").allTextContents().then((titles) =>
        titles.map((title) => title.trim()),
      ),
    ) === JSON.stringify(journeyTitles),
    `${width}px: journey chapters are not in the expected order`,
  );

  const phoneLinks = journey.locator('a[href^="tel:"]');
  assert(
    (await phoneLinks.count()) === 1 &&
      (await phoneLinks.first().getAttribute("href")) === "tel:03300430093",
    `${width}px: journey does not have exactly one expected phone CTA`,
  );

  const mobileRoute = journey.getByTestId("mobile-route");
  const desktopRoute = journey.getByTestId("desktop-route");
  const routeLayout = await Promise.all([
    mobileRoute.evaluate((route) => {
      const rect = route.getBoundingClientRect();
      return {
        display: getComputedStyle(route).display,
        width: rect.width,
        height: rect.height,
      };
    }),
    desktopRoute.evaluate((route) => {
      const rect = route.getBoundingClientRect();
      return {
        display: getComputedStyle(route).display,
        width: rect.width,
        height: rect.height,
      };
    }),
  ]);
  const desktop = width >= 1024;
  assert(
    desktop
      ? routeLayout[0].display === "none" &&
          routeLayout[1].display !== "none" &&
          routeLayout[1].width > routeLayout[1].height
      : routeLayout[0].display !== "none" &&
          routeLayout[1].display === "none" &&
          routeLayout[0].height > routeLayout[0].width,
    `${width}px: journey route does not use the expected ${desktop ? "horizontal" : "vertical"} orientation`,
  );

  await page.waitForFunction(() => {
    const mobileProgress = document.querySelector(
      '[data-testid="mobile-route-progress"]',
    );
    const desktopProgress = document.querySelector(
      '[data-testid="desktop-route-progress"]',
    );
    return (
      mobileProgress?.getAttribute("style")?.includes("scaleY(1)") &&
      desktopProgress?.getAttribute("style")?.includes("scaleX(1)")
    );
  });

  const reducedMotionState = await journey.evaluate((section) => {
    const readTransform = (testId) =>
      section
        .querySelector(`[data-testid="${testId}"]`)
        ?.getAttribute("style") ?? "";
    return {
      mobileRoute: readTransform("mobile-route-progress"),
      desktopRoute: readTransform("desktop-route-progress"),
      mobileMarker: readTransform("mobile-vehicle-marker"),
      desktopMarker: readTransform("desktop-vehicle-marker"),
    };
  });
  assert(
    reducedMotionState.mobileRoute.includes("scaleY(1)") &&
      reducedMotionState.desktopRoute.includes("scaleX(1)") &&
      reducedMotionState.mobileMarker.includes(
        "translate3d(0px, 100%, 0px)",
      ) &&
      reducedMotionState.desktopMarker.includes(
        "translate3d(100%, -50%, 0px)",
      ),
    `${width}px: reduced motion did not complete the journey route and markers: ${JSON.stringify(reducedMotionState)}`,
  );

  const scrollAttempt = await page.evaluate(() => {
    const before = window.scrollY;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    const target =
      before < maxScroll
        ? Math.min(maxScroll, before + 200)
        : Math.max(0, before - 200);
    window.scrollTo(0, target);
    return { before, target };
  });
  assert(
    scrollAttempt.target !== scrollAttempt.before,
    `${width}px: page has no available distance for the reduced-motion scroll test`,
  );
  await page.waitForFunction(
    (before) => window.scrollY !== before,
    scrollAttempt.before,
  );
  const changedScrollY = await page.evaluate(() => window.scrollY);
  assert(
    changedScrollY !== scrollAttempt.before,
    `${width}px: attempted reduced-motion scroll did not change window.scrollY`,
  );
  await page.waitForTimeout(100);
  const afterScroll = await journey.evaluate((section) =>
    [
      "mobile-route-progress",
      "desktop-route-progress",
      "mobile-vehicle-marker",
      "desktop-vehicle-marker",
    ].map(
      (testId) =>
        section
          .querySelector(`[data-testid="${testId}"]`)
          ?.getAttribute("style") ?? "",
    ),
  );
  assert(
    JSON.stringify(afterScroll) ===
      JSON.stringify([
        reducedMotionState.mobileRoute,
        reducedMotionState.desktopRoute,
        reducedMotionState.mobileMarker,
        reducedMotionState.desktopMarker,
      ]),
    `${width}px: reduced-motion journey marker moved after scrolling`,
  );

  const industriesFollows = await journey.evaluate((section) => {
    const nextSection = section.nextElementSibling;
    return (
      nextSection?.tagName === "SECTION" &&
      nextSection.querySelector("h2")?.textContent?.trim() ===
        "Industries We Serve"
    );
  });
  assert(
    industriesFollows,
    `${width}px: Industries does not immediately follow the journey`,
  );
}

async function verifyViewport(browser, { width, touch }) {
  let context;

  try {
    context = await browser.newContext({
      viewport: { width, height: 1000 },
      hasTouch: touch,
      isMobile: touch,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(baseUrl, { waitUntil: "load" });

    const initialOverflow = await page.evaluate(
      () =>
        Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) -
        document.documentElement.clientWidth,
    );
    assert(
      initialOverflow <= 0,
      `${width}px: document overflows horizontally by ${initialOverflow}px`,
    );

    await verifyRouteBook(page, width, touch);
    await verifyJourney(page, width);

    const finalOverflow = await page.evaluate(
      () =>
        Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) -
        document.documentElement.clientWidth,
    );
    assert(
      finalOverflow <= 0,
      `${width}px: interactions caused ${finalOverflow}px horizontal overflow`,
    );

    console.log(
      `PASS ${width}px: overflow, Route Book content/interactions/media, Journey layout/motion, images, links, and section order`,
    );
  } finally {
    await context?.close();
  }
}

await requireChromeExecutable();

const port = await allocateEphemeralPort();
const baseUrl = `http://127.0.0.1:${port}`;
const serverOutput = [];
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    String(port),
  ],
  {
    cwd: process.cwd(),
    env: { ...process.env, NODE_ENV: "production" },
    stdio: ["ignore", "pipe", "pipe"],
  },
);

let browser;
let cleanupError;
try {
  await waitForOwnedProcessReady(server, serverOutput);
  await waitForHttpReady(baseUrl, server, serverOutput);
  browser = await chromium.launch({
    executablePath: chromeExecutable,
    headless: true,
  });

  for (const viewport of viewports) {
    await verifyViewport(browser, viewport);
  }

  console.log(`PASS all editorial runtime checks using ${chromeExecutable}`);
} finally {
  try {
    await browser?.close();
  } catch (error) {
    cleanupError = error;
  }

  try {
    await stopOwnedProcess(server);
  } catch (error) {
    cleanupError ??= error;
  }

  if (cleanupError) throw cleanupError;
}
