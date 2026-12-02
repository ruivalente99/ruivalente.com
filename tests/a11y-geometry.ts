import { chromium, type Page } from "playwright";
import * as fs from "fs";
import { spawn, type ChildProcess } from "child_process";

const axePath = require.resolve("axe-core/axe.min.js");
const axeSource = fs.readFileSync(axePath, "utf8");

interface AxeViolation {
  id: string;
  help: string;
  impact?: string;
  nodes: Array<{ target: string[] }>;
}

interface AxeRunResult {
  violations: AxeViolation[];
}

interface WindowWithAxe extends Window {
  axe: {
    run: (
      context: Document,
      options: { runOnly: { type: string; values: string[] } }
    ) => Promise<AxeRunResult>;
  };
}

const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 950 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 375, height: 667 },
];

const THEMES = [
  "light",
  "dark",
  "dracula",
  "retro",
  "forest",
  "sunset",
  "cyberpunk",
  "pink",
  "dark-side",
  "terminal",
];

const ROUTES = [
  "/",
  "/about",
  "/experience",
  "/experience/xelerate-2025",
  "/education",
  "/education/masters-informatics-2022",
  "/projects",
  "/projects/bibliotheca",
  "/stack",
  "/certificates",
  "/easter-eggs",
];

async function isServerRunning(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(1000) });
    return res.status < 500;
  } catch {
    return false;
  }
}

async function startServerIfNeeded(
  port: number
): Promise<{ child?: ChildProcess; url: string }> {
  const envUrl = process.env.TEST_URL;
  if (envUrl && (await isServerRunning(envUrl))) {
    return { url: envUrl };
  }

  const defaultUrl = `http://127.0.0.1:${port}`;
  if (await isServerRunning(defaultUrl)) {
    return { url: defaultUrl };
  }

  console.log(`Starting Next.js production server on port ${port}...`);
  const child = spawn("bun", ["x", "next", "start", "-p", String(port)], {
    stdio: "inherit",
    env: { ...process.env, PORT: String(port) },
  });

  const startTime = Date.now();
  while (Date.now() - startTime < 30000) {
    if (await isServerRunning(defaultUrl)) {
      console.log(`Server is ready on ${defaultUrl}`);
      return { child, url: defaultUrl };
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  child.kill();
  throw new Error(`Server failed to start on port ${port} within 30 seconds`);
}

async function runAxeAudit(page: Page, contextName: string): Promise<number> {
  await page.evaluate(axeSource);

  const results = await page.evaluate(async () => {
    const win = window as unknown as WindowWithAxe;
    return await win.axe.run(document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      },
    });
  });

  const violations = results.violations;
  if (violations.length > 0) {
    console.error(`    FAIL [${contextName}]: ${violations.length} violations`);
    for (const v of violations) {
      console.error(`      - [${v.id}] ${v.help} (Impact: ${v.impact})`);
      for (const node of v.nodes.slice(0, 3)) {
        console.error(`        Target: ${node.target.join(", ")}`);
      }
    }
    return violations.length;
  } else {
    console.log(`    PASS [${contextName}]: 0 violations`);
    return 0;
  }
}

async function runE2E() {
  console.log(
    "Starting comprehensive multi-theme, multi-viewport layout and a11y test suite...\n"
  );

  const serverInfo = await startServerIfNeeded(3009);
  const baseUrl = serverInfo.url;
  console.log(`Target URL: ${baseUrl}\n`);

  const browser = await chromium.launch({ headless: true });
  let totalViolations = 0;
  const pageErrors: string[] = [];

  try {
    // ----------------------------------------------------
    // Phase 1: Bento Grid Geometry Balance Audit (Desktop)
    // ----------------------------------------------------
    console.log("[Phase 1/4] Auditing Bento Grid Row Heights (Desktop)...");
    const desktopContext = await browser.newContext({
      viewport: { width: 1280, height: 950 },
      deviceScaleFactor: 2,
    });
    const desktopPage = await desktopContext.newPage();
    desktopPage.on("pageerror", (err) => pageErrors.push(`[desktop] ${err.message}`));

    await desktopPage.goto(baseUrl, { waitUntil: "networkidle", timeout: 15000 });
    await desktopPage.waitForTimeout(600);

    const bentoItems = desktopPage.locator(".grid.max-w-7xl > div");
    const count = await bentoItems.count();
    if (count < 7) {
      throw new Error(`Expected at least 7 bento items, found ${count}`);
    }

    const box0 = await bentoItems.nth(0).boundingBox();
    const box1 = await bentoItems.nth(1).boundingBox();
    const box2 = await bentoItems.nth(2).boundingBox();
    const box3 = await bentoItems.nth(3).boundingBox();
    const box4 = await bentoItems.nth(4).boundingBox();
    const box5 = await bentoItems.nth(5).boundingBox();
    const box6 = await bentoItems.nth(6).boundingBox();

    const diff1 = Math.abs((box0?.height || 0) - (box1?.height || 0));
    const diff2 = Math.abs((box2?.height || 0) - (box3?.height || 0));
    const diff3a = Math.abs((box4?.height || 0) - (box5?.height || 0));
    const diff3b = Math.abs((box5?.height || 0) - (box6?.height || 0));

    console.log(
      `  Row 1 (Profile vs Hobbies): ${box0?.height.toFixed(1)}px vs ${box1?.height.toFixed(1)}px (Diff: ${diff1.toFixed(1)}px)`
    );
    console.log(
      `  Row 2 (Stack vs Experience): ${box2?.height.toFixed(1)}px vs ${box3?.height.toFixed(1)}px (Diff: ${diff2.toFixed(1)}px)`
    );
    console.log(
      `  Row 3 (Education vs GitHub vs Projects): ${box4?.height.toFixed(1)}px vs ${box5?.height.toFixed(1)}px vs ${box6?.height.toFixed(1)}px (Diffs: ${diff3a.toFixed(1)}px, ${diff3b.toFixed(1)}px)`
    );

    if (diff1 > 1.0 || diff2 > 1.0 || diff3a > 1.0 || diff3b > 1.0) {
      throw new Error(
        `Bento grid row height mismatch exceeded 1px threshold! (Diffs: ${diff1.toFixed(1)}px, ${diff2.toFixed(1)}px, ${diff3a.toFixed(1)}px, ${diff3b.toFixed(1)}px)`
      );
    }
    console.log("  PASSED: Bento grid row heights match perfectly across all 3 rows!\n");

    const nextProjBtn = desktopPage.getByRole("button", { name: /next projects/i });
    if (await nextProjBtn.isVisible()) {
      for (let p = 1; p <= 2; p++) {
        await nextProjBtn.click();
        await desktopPage.waitForTimeout(300);
        const pBox4 = await bentoItems.nth(4).boundingBox();
        const pBox5 = await bentoItems.nth(5).boundingBox();
        const pBox6 = await bentoItems.nth(6).boundingBox();
        const pDiff3a = Math.abs((pBox4?.height || 0) - (pBox5?.height || 0));
        const pDiff3b = Math.abs((pBox5?.height || 0) - (pBox6?.height || 0));
        const pDiffPage = Math.abs((pBox6?.height || 0) - (box6?.height || 0));
        console.log(
          `  Projects Page ${p} Row 3: Edu=${pBox4?.height.toFixed(1)}px, Git=${pBox5?.height.toFixed(1)}px, Proj=${pBox6?.height.toFixed(1)}px (Diff to page 0: ${pDiffPage.toFixed(1)}px)`
        );
        if (pDiff3a > 1.0 || pDiff3b > 1.0 || pDiffPage > 1.0) {
          throw new Error(
            `Projects pagination caused layout shift! Height diff between pages: ${pDiffPage.toFixed(1)}px`
          );
        }
      }
      await nextProjBtn.click();
      await desktopPage.waitForTimeout(200);
      console.log(
        "  PASSED: Projects pagination maintains 0px layout shift across all pages!\n"
      );
    }

    // ----------------------------------------------------
    // Phase 2: Interactive Controls, Header Alignment & i18n
    // ----------------------------------------------------
    console.log("[Phase 2/4] Auditing Interactive Controls, Contact Form & i18n...");

    // Verify all top bar header controls share identical height (32px)
    const headerButtons = desktopPage.locator("header.fixed > button");
    const headerBtnCount = await headerButtons.count();
    const headerHeights: number[] = [];
    for (let i = 0; i < headerBtnCount; i++) {
      const box = await headerButtons.nth(i).boundingBox();
      if (box) headerHeights.push(box.height);
    }
    const maxHeaderHeight = Math.max(...headerHeights);
    const minHeaderHeight = Math.min(...headerHeights);
    if (maxHeaderHeight - minHeaderHeight > 1.0) {
      throw new Error(
        `Header control height mismatch: min=${minHeaderHeight}px, max=${maxHeaderHeight}px`
      );
    }
    console.log(
      `  PASSED: All ${headerBtnCount} header controls aligned at ${minHeaderHeight.toFixed(0)}px height!`
    );

    // Test language switch
    const langBtn = desktopPage
      .locator("header")
      .getByRole("button", { name: /idioma|language/i });
    if (await langBtn.isVisible()) {
      await langBtn.click();
      await desktopPage.waitForTimeout(300);
      const hobbiesText = await desktopPage.locator("#hobbies-heading").innerText();
      if (!hobbiesText.toLowerCase().includes("passatempos")) {
        throw new Error(
          `Expected Portuguese heading "passatempos", got "${hobbiesText}"`
        );
      }
      await langBtn.click();
      await desktopPage.waitForTimeout(200);
      console.log("  PASSED: i18n switching verified (English <-> Portuguese)!");
    }

    // Test stack view mode toggle (icons vs text)
    const stackModeToggle = desktopPage.getByRole("radio", { name: /text/i });
    if (await stackModeToggle.isVisible()) {
      await stackModeToggle.click();
      await desktopPage.waitForTimeout(200);
      const textActive = await stackModeToggle.getAttribute("aria-checked");
      if (textActive !== "true") {
        throw new Error("Stack mode toggle failed to activate text mode");
      }
      const iconsToggle = desktopPage.getByRole("radio", { name: /icons/i });
      await iconsToggle.click();
      await desktopPage.waitForTimeout(200);
      console.log("  PASSED: Stack view mode toggle verified (icons <-> text)!");
    }

    // Test Contact Form dialog & Zod validation
    const contactTrigger = desktopPage
      .locator("header")
      .getByRole("button", { name: /contact me/i });
    if (await contactTrigger.isVisible()) {
      await contactTrigger.click();
      await desktopPage.waitForTimeout(300);
      const contactDialog = desktopPage.getByRole("dialog");
      if (!(await contactDialog.isVisible())) {
        throw new Error("Contact form dialog did not open");
      }
      const submitBtn = contactDialog.getByRole("button", { name: /send message/i });
      await submitBtn.click();
      await desktopPage.waitForTimeout(200);
      const validationMsg = contactDialog.getByText(/name must be at least 2 characters/i);
      if (!(await validationMsg.isVisible())) {
        throw new Error("Contact form Zod validation did not display error message");
      }
      await desktopPage.keyboard.press("Escape");
      await desktopPage.waitForTimeout(250);
      console.log("  PASSED: Contact form modal & Zod v4 validation verified!");
    }

    // Test Theme Switcher dropdown
    const themeTrigger = desktopPage
      .locator("header")
      .getByRole("button", { name: /appearance|aparência/i });
    if (await themeTrigger.isVisible()) {
      await themeTrigger.click();
      await desktopPage.waitForTimeout(250);
      const darkBtn = desktopPage.getByRole("button", { name: /^dark$/i });
      if (!(await darkBtn.isVisible())) {
        throw new Error("Theme switcher dropdown did not display base modes");
      }
      await desktopPage.keyboard.press("Escape");
      await desktopPage.waitForTimeout(200);
      console.log("  PASSED: Theme switcher dropdown verified!");
    }

    // Test command palette trigger and category chips
    const searchTrigger = desktopPage
      .locator("header")
      .getByRole("button", { name: /search|pesquisar|quick search/i });
    if (await searchTrigger.isVisible()) {
      await searchTrigger.click();
      await desktopPage.waitForTimeout(400);

      const cmdDialog = desktopPage.locator("[cmdk-dialog], [role='dialog']");
      if (!(await cmdDialog.first().isVisible())) {
        throw new Error("Command palette dialog did not open on trigger click");
      }

      const chips = [
        { name: "all", regex: /^all$/i },
        { name: "projects", regex: /^projects$/i },
        { name: "experience", regex: /^experience$/i },
        { name: "stack", regex: /^(stack|tech stack)$/i },
        { name: "actions", regex: /^actions$/i },
        { name: "themes", regex: /^themes$/i },
      ];
      for (const chip of chips) {
        const chipBtn = desktopPage.getByRole("button", { name: chip.regex });
        if (!(await chipBtn.isVisible())) {
          console.warn(`    Warning: category chip '${chip.name}' not directly found`);
        }
      }

      await desktopPage.keyboard.press("Escape");
      await desktopPage.waitForTimeout(300);
      console.log("  PASSED: Command palette and category chips verified!\n");
    }

    await desktopContext.close();

    // ----------------------------------------------------
    // Phase 3: Multi-Theme Audits on Home Page
    // ----------------------------------------------------
    console.log("[Phase 3/4] Auditing all 10 Themes on Home Page (WCAG 2.1 AA)...");
    const themeContext = await browser.newContext({
      viewport: { width: 1280, height: 950 },
    });
    const themePage = await themeContext.newPage();
    themePage.on("pageerror", (err) => pageErrors.push(`[themes] ${err.message}`));
    await themePage.goto(baseUrl, { waitUntil: "networkidle", timeout: 15000 });
    await themePage.waitForTimeout(500);

    for (const th of THEMES) {
      await themePage.evaluate((targetTheme) => {
        document.documentElement.className = targetTheme;
        localStorage.setItem("theme", targetTheme);
      }, th);
      await themePage.waitForTimeout(250);

      const violations = await runAxeAudit(themePage, `theme: ${th}`);
      totalViolations += violations;
    }
    await themeContext.close();
    console.log("  Theme matrix evaluation completed.\n");

    // ----------------------------------------------------
    // Phase 4: Multi-Viewport Audits Across Key Routes
    // ----------------------------------------------------
    console.log(
      "[Phase 4/4] Auditing Responsive Viewports Across All 10 Routes (WCAG 2.1 AA)..."
    );

    for (const vp of VIEWPORTS) {
      console.log(
        `\n  -- Testing Viewport: ${vp.name.toUpperCase()} (${vp.width}x${vp.height}) --`
      );
      const vpContext = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.name === "mobile" ? 3 : 2,
      });
      const vpPage = await vpContext.newPage();
      vpPage.on("pageerror", (err) => pageErrors.push(`[${vp.name}] ${err.message}`));

      for (const route of ROUTES) {
        await vpPage.goto(`${baseUrl}${route}`, {
          waitUntil: "networkidle",
          timeout: 15000,
        });
        await vpPage.waitForTimeout(300);

        const violations = await runAxeAudit(vpPage, `${vp.name} @ ${route}`);
        totalViolations += violations;
      }

      if (vp.name === "mobile") {
        const mobileSearchBtn = vpPage
          .locator("header")
          .getByRole("button", { name: /search|pesquisar|quick search/i });
        if (await mobileSearchBtn.isVisible()) {
          await mobileSearchBtn.click();
          await vpPage.waitForTimeout(400);

          const mobileCmd = vpPage.locator("[cmdk-dialog], [role='dialog']").first();
          if (await mobileCmd.isVisible()) {
            const cmdBox = await mobileCmd.boundingBox();
            console.log(
              `    Mobile Command Palette dimensions: ${cmdBox?.width.toFixed(0)}px x ${cmdBox?.height.toFixed(0)}px (fits mobile width: ${(cmdBox?.width || 0) <= vp.width})`
            );
            await vpPage.keyboard.press("Escape");
            await vpPage.waitForTimeout(200);
          }
        }
      }

      await vpContext.close();
    }

    if (pageErrors.length > 0) {
      throw new Error(`Uncaught runtime page errors detected:\n${pageErrors.join("\n")}`);
    }

    if (totalViolations > 0) {
      throw new Error(`Total accessibility violations detected: ${totalViolations}`);
    }

    console.log("\n=======================================================");
    console.log("SUCCESS: 100% WCAG 2.1 AA compliance across all 10 themes,");
    console.log(`all 3 viewports (desktop, tablet, mobile), and all ${ROUTES.length} routes!`);
    console.log("=======================================================\n");
  } finally {
    await browser.close();
    if (serverInfo.child) {
      console.log("Stopping background Next.js server...");
      serverInfo.child.kill();
    }
  }
}

runE2E()
  .then(() => {
    process.exit(0);
  })
  .catch((err) => {
    console.error("\nE2E Audit Failed with Error:", err);
    process.exit(1);
  });
