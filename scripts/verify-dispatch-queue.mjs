import { spawn } from "node:child_process";
import { access } from "node:fs/promises";
import process from "node:process";
import { chromium } from "playwright-core";

const macChromeFallback =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const chromeExecutable = process.env.CHROME_PATH || macChromeFallback;
const port = Number(process.env.DISPATCH_QUEUE_PORT ?? 3417);
const baseUrl = `http://127.0.0.1:${port}`;
const widths = [375, 768, 1024, 1440];

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function waitForServer(server, output) {
  const deadline = Date.now() + 30_000;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `Next.js exited before verification began.\n${output.join("")}`,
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

async function tabTo(page, expectedText) {
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    window.scrollTo(0, 0);
  });

  for (let index = 0; index < 60; index += 1) {
    await page.keyboard.press("Tab");
    const activeText = await page.evaluate(
      () => document.activeElement?.textContent?.trim() ?? "",
    );
    if (activeText.includes(expectedText)) return;
  }

  throw new Error(`Keyboard navigation did not reach "${expectedText}"`);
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

async function verifyWidth(browser, width) {
  const usesTouch = width < 1024;
  const context = await browser.newContext({
    viewport: { width, height: 1000 },
    hasTouch: usesTouch,
    isMobile: usesTouch,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  try {
    await page.goto(baseUrl, { waitUntil: "load" });

    const queue = page.locator(
      'section[aria-labelledby="transport-services-heading"]',
    );
    const heading = queue.locator("#transport-services-heading");
    const buttons = queue.locator('button[aria-expanded]');

    assert((await queue.count()) === 1, `${width}px: queue is missing`);
    assert(
      (await heading.textContent())?.trim() === "Transport Services",
      `${width}px: queue heading is missing`,
    );
    assert(
      (await buttons.count()) === 7,
      `${width}px: expected seven disclosure buttons`,
    );

    const initialOverflow = await page.evaluate(
      () =>
        Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) -
        document.documentElement.clientWidth,
    );
    assert(
      initialOverflow <= 0,
      `${width}px: document overflows horizontally by ${initialOverflow}px`,
    );

    const europeanButton = buttons.nth(1);
    assert(
      (await europeanButton.getAttribute("aria-expanded")) === "false",
      `${width}px: expected European row to begin inactive`,
    );
    if (usesTouch) {
      await europeanButton.tap();
    } else {
      await page.mouse.move(0, 0);
      await europeanButton.locator("xpath=ancestor::article").hover();
    }
    assert(
      (await europeanButton.getAttribute("aria-expanded")) === "true",
      `${width}px: ${usesTouch ? "touch" : "mouse hover"} did not expand the European row`,
    );

    await tabTo(page, "Temperature Controlled Transport");
    const temperatureButton = buttons.nth(2);
    const keyboardState = await temperatureButton.evaluate((button) => {
      const style = getComputedStyle(button);
      return {
        focused: document.activeElement === button,
        focusVisible: button.matches(":focus-visible"),
        boxShadow: style.boxShadow,
        expanded: button.getAttribute("aria-expanded"),
      };
    });
    assert(
      keyboardState.focused && keyboardState.expanded === "true",
      `${width}px: keyboard focus did not activate the temperature row`,
    );
    assert(
      keyboardState.focusVisible && keyboardState.boxShadow !== "none",
      `${width}px: focused disclosure has no visible focus indicator`,
    );

    const sameDayLink = queue.locator('a[href="/same-day-uk"]');
    await sameDayLink.evaluate((link) => link.focus());
    assert(
      !(await sameDayLink.evaluate((link) => document.activeElement === link)),
      `${width}px: inactive Same Day link accepted focus`,
    );

    const sameDayButton = buttons.nth(0);
    if (usesTouch) {
      await sameDayButton.tap();
    } else {
      await page.mouse.move(0, 0);
      await sameDayButton.locator("xpath=ancestor::article").hover();
    }
    assert(
      (await sameDayButton.getAttribute("aria-expanded")) === "true",
      `${width}px: Same Day row did not reactivate`,
    );
    await sameDayLink.waitFor({ state: "visible" });
    await sameDayButton.evaluate(async (button) => {
      const article = button.closest("article");
      await Promise.all(
        (article?.getAnimations({ subtree: true }) ?? []).map((animation) =>
          animation.finished.catch(() => undefined),
        ),
      );
    });
    await sameDayButton.focus();
    await page.keyboard.press("Tab");
    assert(
      await sameDayLink.evaluate((link) => document.activeElement === link),
      `${width}px: active Same Day link was not reachable by Tab`,
    );

    const activeVisuals = await sameDayButton.evaluate((button) => {
      const article = button.closest("article");
      const panelId = button.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      const detail = panel?.querySelector("p");
      const image = article?.querySelector("img");
      const media = article?.querySelector("[data-service-media]");
      const protectionLayer = article?.querySelector(
        "[data-directional-mask]",
      );

      if (
        !article ||
        !panel ||
        !detail ||
        !image ||
        !media ||
        !protectionLayer
      ) {
        return null;
      }

      const imageStyle = getComputedStyle(image);
      const articleStyle = getComputedStyle(article);
      const mediaStyle = getComputedStyle(media);
      const panelStyle = getComputedStyle(panel);
      const detailStyle = getComputedStyle(detail);
      const layerStyle = getComputedStyle(protectionLayer);

      return {
        imageOpacity: Number(imageStyle.opacity),
        imageNaturalWidth: image.naturalWidth,
        mediaWidthRatio:
          media.getBoundingClientRect().width /
          article.getBoundingClientRect().width,
        panelHeight: panel.getBoundingClientRect().height,
        panelOpacity: Number(panelStyle.opacity),
        detailHeight: detail.getBoundingClientRect().height,
        detailColor: detailStyle.color,
        layerOpacity: Number(layerStyle.opacity),
        layerBackground: layerStyle.backgroundImage,
        reducedMotionDetails: {
          article: `${articleStyle.transitionProperty} / ${articleStyle.transitionDuration}`,
          image: `${imageStyle.transitionProperty} / ${imageStyle.transitionDuration}`,
          media: `${mediaStyle.transitionProperty} / ${mediaStyle.transitionDuration}`,
          panel: `${panelStyle.transitionProperty} / ${panelStyle.transitionDuration}`,
          animations: article.getAnimations({ subtree: true }).length,
        },
        reducedMotion:
          [articleStyle, imageStyle, mediaStyle, panelStyle].every((style) =>
            style.transitionProperty === "none" ||
            style.transitionDuration
              .split(",")
              .every((duration) => Number.parseFloat(duration) === 0),
          ) && article.getAnimations({ subtree: true }).length === 0,
        layerBeforeDetails: Boolean(
          protectionLayer.compareDocumentPosition(panel) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ),
      };
    });
    assert(activeVisuals, `${width}px: active visual layers are incomplete`);
    assert(
      activeVisuals.imageOpacity > 0 &&
        activeVisuals.imageNaturalWidth > 0 &&
        activeVisuals.panelHeight > 0 &&
        activeVisuals.panelOpacity > 0 &&
        activeVisuals.detailHeight > 0,
      `${width}px: active image failed to load or details are not visible`,
    );
    assert(
      width < 1024 ||
        (activeVisuals.mediaWidthRatio >= 0.45 &&
          activeVisuals.mediaWidthRatio <= 0.58),
      `${width}px: active image is not a narrow right-side band`,
    );
    assert(
      activeVisuals.layerOpacity > 0 &&
        activeVisuals.layerBackground.includes("linear-gradient") &&
        activeVisuals.layerBeforeDetails &&
        activeVisuals.detailColor.includes("255"),
      `${width}px: active text is not visibly protected by the navy layer`,
    );
    assert(
      activeVisuals.reducedMotion,
      `${width}px: reduced motion did not disable queue transitions: ${JSON.stringify(activeVisuals.reducedMotionDetails)}`,
    );

    const imageLoadStates = await queue.locator("img").evaluateAll((images) =>
      images.map((image) => ({
        complete: image.complete,
        naturalWidth: image.naturalWidth,
      })),
    );
    assert(
      imageLoadStates.length === 7 &&
        imageLoadStates.every(
          ({ complete, naturalWidth }) => complete && naturalWidth > 0,
        ),
      `${width}px: one or more service images failed to load`,
    );

    const howWeDeliver = page.getByText("How We Deliver", { exact: true });
    const ordering = await howWeDeliver.evaluate((label, queueElement) => {
      const section = label.closest("section");
      return Boolean(
        section &&
          queueElement &&
          queueElement.nextElementSibling === section,
      );
    }, await queue.elementHandle());
    assert(ordering, `${width}px: How We Deliver is not directly after queue`);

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
      `PASS ${width}px: overflow, 7 disclosures, ${usesTouch ? "touch" : "mouse hover"}, keyboard focus, inert link, loaded image band, reduced motion, active visuals, and section order`,
    );
  } finally {
    await context.close();
  }
}

await requireChromeExecutable();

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
server.stdout.on("data", (chunk) => serverOutput.push(chunk.toString()));
server.stderr.on("data", (chunk) => serverOutput.push(chunk.toString()));

let browser;
try {
  await waitForServer(server, serverOutput);
  browser = await chromium.launch({
    executablePath: chromeExecutable,
    headless: true,
  });

  for (const width of widths) {
    await verifyWidth(browser, width);
  }

  console.log(`PASS all runtime checks using ${chromeExecutable}`);
} finally {
  await browser?.close();
  server.kill("SIGTERM");
}
