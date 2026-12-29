import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { puzzles } from "../src/campaign.js";
import { initialState } from "../src/state.js";
import { transition, score } from "../src/rules.js";
import { solve } from "../src/solver.js";
import { voltage } from "../src/voltage.js";
import { railLayout, nodeX, WIDTH, HEIGHT } from "../src/render/geometry.js";

const base = process.env.BASE_URL || "http://127.0.0.1:4199";
const server = process.env.BASE_URL
  ? null
  : spawn(process.execPath, ["tools/serve.mjs"], {
      env: { ...process.env, PORT: "4199" },
      stdio: "inherit",
    });
const screenshotDir = process.env.SCREENSHOT_DIR || "test-results";
mkdirSync(screenshotDir, { recursive: true });
const windowsChrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const windowsEdge =
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const executablePath =
  process.env.CHROME_PATH || [windowsChrome, windowsEdge].find(existsSync);
let browser;
try {
  for (let tries = 0; tries < 100; tries++) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {}
    if (tries === 99) throw new Error("Game server did not become ready");
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 960 },
    deviceScaleFactor: 1,
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(response.status() + " " + response.url());
  });
  await page.addInitScript(() => {
    const AudioContextOriginal = window.AudioContext;
    window.geodeToneStarts = 0;
    if (AudioContextOriginal)
      window.AudioContext = class extends AudioContextOriginal {
        createOscillator() {
          const oscillator = super.createOscillator(),
            start = oscillator.start.bind(oscillator);
          oscillator.start = (...args) => {
            window.geodeToneStarts++;
            return start(...args);
          };
          return oscillator;
        }
      };
  });
  const shot = async (name) => {
    await page.waitForTimeout(100);
    await page.screenshot({
      path: screenshotDir + "/" + name + ".png",
      fullPage: true,
    });
  };
  await page.goto(base);
  await page.locator(".hero").waitFor();
  await shot("01-campaign");
  await page.locator("#menu-guide").click();
  await page.locator("#demo-slider").fill("6");
  assert.match(
    await page.locator("#demo-message").textContent(),
    /Exact match/,
  );
  await page.locator("#close-guide").click();
  await page.locator('.circuit[data-puzzle="q1"]').click();
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.locator("#current-a").textContent(), "30 V");
  assert.ok(
    await page.evaluate(() => window.geodeToneStarts > 0),
    "Web Audio started original feedback oscillators",
  );
  await page.keyboard.press("r");
  const tonesBeforeMute = await page.evaluate(() => window.geodeToneStarts);
  await page.locator("#audio").click();
  assert.equal(await page.locator("#audio").textContent(), "Sound off");
  const canvas = page.locator("#board");
  const clickNode = async (puzzle, index, node) => {
    await canvas.scrollIntoViewIfNeeded();
    const box = await canvas.boundingBox(),
      rail = railLayout(puzzle)[index];
    await page.mouse.click(
      box.x + (nodeX(rail, node) * box.width) / WIDTH,
      box.y + (rail.y * box.height) / HEIGHT,
    );
  };
  const check = async (puzzle, state) => {
    const [a, b] = voltage(puzzle, state.nodes);
    assert.equal(
      await page.locator("#current-a").textContent(),
      a + " V",
      puzzle.id + " Motor A",
    );
    assert.equal(
      await page.locator("#current-b").textContent(),
      b + " V",
      puzzle.id + " Motor B",
    );
    assert.equal(
      Number(await page.locator("#moves").textContent()),
      state.remaining,
      puzzle.id + " moves",
    );
  };
  // Drag the first rail through two detents, then reset by keyboard.
  const q1 = puzzles[0],
    q1Rail = railLayout(q1)[0];
  await canvas.scrollIntoViewIfNeeded();
  let box = await canvas.boundingBox();
  const px = (node) => box.x + (nodeX(q1Rail, node) * box.width) / WIDTH,
    py = box.y + (q1Rail.y * box.height) / HEIGHT;
  await page.mouse.move(px(2), py);
  await page.mouse.down();
  await page.mouse.move(px(4), py, { steps: 10 });
  await page.mouse.up();
  let drag = initialState(q1);
  for (let i = 0; i < 2; i++)
    drag = transition(q1, drag, { type: "step", index: 0, delta: 1 });
  await check(q1, drag);
  assert.match(await page.locator("#feedback").textContent(), /Exact voltage/);
  assert.equal(
    await page.evaluate(() => window.geodeToneStarts),
    tonesBeforeMute,
    "Muted actions do not trigger sound",
  );
  await page.keyboard.press("r");
  await check(q1, initialState(q1));
  const collisionActions = {
    q3: { type: "step", index: 0, delta: 1 },
    a3: { type: "step", index: 1, delta: 1 },
    r1: { type: "step", index: 0, delta: 1 },
  };
  const worldShots = {
    q3: "02-blue-quartz",
    a3: "03-purple-amethyst",
    r3: "04-crimson-reactor",
  };
  for (let i = 0; i < puzzles.length; i++) {
    const puzzle = puzzles[i];
    await canvas.waitFor();
    let expected = initialState(puzzle);
    await check(puzzle, expected);
    if (worldShots[puzzle.id]) await shot(worldShots[puzzle.id]);
    if (collisionActions[puzzle.id]) {
      const action = collisionActions[puzzle.id];
      await clickNode(
        puzzle,
        action.index,
        expected.nodes[action.index] + action.delta,
      );
      expected = transition(puzzle, expected, action);
      assert.equal(expected.last, "collision");
      await check(puzzle, expected);
      assert.match(await page.locator("#feedback").textContent(), /Collision/);
      while (expected.status === "playing") {
        await page.keyboard.press("Space");
        expected = transition(puzzle, expected, { type: "wait" });
        await check(puzzle, expected);
      }
      await page.locator("#result-title").waitFor();
      assert.equal(
        await page.locator("#result-title").textContent(),
        "Power depleted",
      );
      assert.equal(await page.locator("#result-score").textContent(), "0");
      await page.locator("#result-retry").click();
      expected = initialState(puzzle);
      await check(puzzle, expected);
      await page.keyboard.press("Space");
      await page.locator("#restart").click();
      await check(puzzle, expected);
      console.log(
        "PASS " + puzzle.level.name + " collision, loss, wait, mouse restart",
      );
    }
    const solution = solve(puzzle);
    assert.ok(solution);
    let selected = 0;
    for (let stepIndex = 0; stepIndex < solution.path.length; stepIndex++) {
      const action = solution.path[stepIndex];
      if (action.type === "wait") await page.keyboard.press("Space");
      else if (stepIndex % 2 === 0) {
        while (selected !== action.index) {
          await page.keyboard.press("ArrowDown");
          selected = (selected + 1) % puzzle.weights.length;
        }
        await page.keyboard.press(
          action.delta > 0 ? "ArrowRight" : "ArrowLeft",
        );
      } else {
        await clickNode(
          puzzle,
          action.index,
          expected.nodes[action.index] + action.delta,
        );
        selected = action.index;
      }
      expected = transition(puzzle, expected, action);
      await check(puzzle, expected);
    }
    await page.locator("#result-title").waitFor();
    assert.equal(expected.status, "won");
    assert.equal(
      Number(await page.locator("#result-score").textContent()),
      score(expected),
    );
    console.log(
      "PASS " +
        puzzle.id +
        " " +
        puzzle.name +
        " exact " +
        puzzle.target +
        "/" +
        (100 - puzzle.target) +
        " V, " +
        expected.moves +
        " actions, score " +
        score(expected),
    );
    if (i === 8) {
      await shot("05-campaign-complete");
      await page.locator("#result-next").click();
      break;
    }
    if (puzzle.number === 3) {
      await page.locator("#result-map").click();
      await page.reload();
      await page.locator(".hero").waitFor();
      assert.equal(await page.locator("#audio").textContent(), "Sound off");
      assert.equal(
        await page
          .locator('.circuit[data-puzzle="' + puzzles[i + 1].id + '"]')
          .isEnabled(),
        true,
      );
      await page
        .locator('.circuit[data-puzzle="' + puzzles[i + 1].id + '"]')
        .click();
    } else await page.locator("#result-next").click();
  }
  await page.locator(".hero").waitFor();
  assert.equal(await page.locator(".circuit:not([disabled])").count(), 9);
  assert.match(
    await page.locator(".section-head .muted").textContent(),
    /9\/9/,
  );
  await page.reload();
  await page.locator(".hero").waitFor();
  assert.match(
    await page.locator(".section-head .muted").textContent(),
    /9\/9/,
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.circuit[data-puzzle="r3"]').click();
  await canvas.waitFor();
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    true,
  );
  await page.locator('[data-step="1"][data-index="0"]').click();
  const mobileState = transition(puzzles[8], initialState(puzzles[8]), {
    type: "step",
    index: 0,
    delta: 1,
  });
  await check(puzzles[8], mobileState);
  await shot("06-mobile-reactor");
  const touch = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 1,
  });
  touch.on("pageerror", (error) => errors.push(error.message));
  touch.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await touch.goto(base);
  await touch.locator(".hero").waitFor();
  await touch.locator('.hero [data-puzzle="q1"]').tap();
  await touch.locator('[data-step="1"][data-index="0"]').tap();
  assert.equal(await touch.locator("#current-a").textContent(), "30 V");
  await touch.close();
  assert.deepEqual(errors, [], "Browser console and request errors");
  console.log(
    "PASS interactive tutorial, Web Audio/mute, drag, keyboard + mouse, all nine wins, all three losses/collisions, exact refunds, score, saved progress, mobile touch; zero console or HTTP errors",
  );
} finally {
  await browser?.close();
  server?.kill();
}
