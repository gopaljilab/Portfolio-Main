import { expect, test } from "@playwright/test";

test("scrolling at the entry screen reveals the hero, and the intro can be replayed after refresh", async ({
  page,
}) => {
  await page.goto("/");
  const intro = page.getByRole("dialog", { name: "Portfolio Introduction" });
  await expect(intro).toBeVisible();
  await expect(page.getByRole("button", { name: "Skip intro" })).toBeFocused();

  await page.mouse.move(300, 240);
  await page.mouse.wheel(0, 400);
  await expect(intro).toHaveCount(0);
  await expect(page.locator("#portfolio-heading")).toBeFocused();
  await expect(page.locator("#portfolio-heading")).toHaveCSS("outline-style", "none");
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await page.keyboard.press("Tab");
  const work = page.getByRole("link", { name: "Explore my work" });
  await expect(work).toBeFocused();
  await expect(work).toHaveCSS("outline-style", "solid");

  await page.reload();
  await expect(intro).not.toBeVisible();
  await page.locator("#replay").click();
  await page.getByRole("button", { name: "Skip intro" }).click();
  await expect(page.locator("#portfolio-heading")).toBeFocused();
});

test("a deep link opens at its section with reduced motion", async ({
  page,
  request,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#contact");
  await expect(
    page.getByRole("dialog", { name: "Portfolio Introduction" }),
  ).toHaveCount(0);
  await expect
    .poll(() =>
      page
        .locator("#contact")
        .evaluate((section) => Math.round(section.getBoundingClientRect().top)),
    )
    .toBe(80);
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveCount(1);

  const résumé = await request.get("/resume.pdf");
  expect(résumé.ok()).toBeTruthy();
  expect(résumé.headers()["content-type"]).toContain("application/pdf");

  const anchorIds = await page
    .locator('main a[href^="#"], nav a[href^="#"]')
    .evaluateAll((links) =>
      links
        .map((link) => link.getAttribute("href")!.slice(1))
        .filter((id) => id && !document.getElementById(id)),
    );
  expect(anchorIds).toEqual([]);
});

test("the strip pauses on hover and both portraits follow the theme", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.locator("#skip").click();
  await expect(page.locator(".light-photo")).toBeVisible();
  const offset = () =>
    page.locator(".track").evaluate((e) => e.getBoundingClientRect().x);
  const first = await offset();
  await expect.poll(offset).toBeLessThan(first - 3);
  await page.locator(".marquee").hover();
  await expect(page.locator(".track")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  const stopped = await offset();
  await page.waitForTimeout(300);
  expect(await offset()).toBeCloseTo(stopped, 0);
  await page.mouse.move(20, 20);
  await expect.poll(offset).toBeLessThan(stopped - 3);
  await page.locator("#theme").click();
  await expect(page.locator(".dark-photo")).toBeVisible();
  await expect(page.locator(".light-photo")).toBeHidden();
});

test("project tabs return to earlier folders and previews open by keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/#projects");
  await expect(page.locator("#overture")).not.toBeVisible();
  const section = page.locator("#projects");
  await expect(section).toHaveAttribute("data-stacked", "true");
  const cards = section.locator("article");
  await expect(cards).toHaveCount(7);
  const spread = cards.first().locator(".spread");
  await cards
    .nth(2)
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await expect(spread).toHaveAttribute("inert", "");
  await cards.first().locator(".tab").press("Enter");
  await expect(spread).not.toHaveAttribute("inert", "");
  await spread.getByRole("button", { name: "View preview" }).press("Enter");
  await expect(page.getByRole("dialog")).toHaveAccessibleName("MUNIM");
  await page.keyboard.press("Escape");
  await expect(
    spread.getByRole("button", { name: "View preview" }),
  ).toBeFocused();
});

test("mobile keeps projects in flow and supports both themes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#projects");

  const section = page.locator("#projects");
  await expect(section).toHaveAttribute("data-stacked", "false");
  const lastProject = section.locator("article").last();
  await expect(lastProject).toHaveCSS("position", "relative");
  await lastProject.scrollIntoViewIfNeeded();
  await expect(lastProject.locator("img")).toBeInViewport();
  await expect
    .poll(() =>
      lastProject
        .locator("img")
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);

  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .locator("#nav")
    .getByRole("link", { name: /Experience/ })
    .click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator("#experience h2")).toBeFocused();

  const hasNoOverflow = () =>
    page.evaluate(() => document.documentElement.scrollWidth === innerWidth);
  expect(await hasNoOverflow()).toBe(true);
  await page
    .getByRole("button", { name: "Switch to Nordic Night dark mode" })
    .click();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  expect(await hasNoOverflow()).toBe(true);
});

test("theme toggle stays in sync when switching between mobile and desktop navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Skip intro" }).click();
  const toggle = page.getByRole("button", { name: /Switch to Nordic/ });
  await toggle.click();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(toggle).toHaveAccessibleName(/light mode/);
  await toggle.click();
  await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);
  await page.setViewportSize({ width: 360, height: 800 });
  await expect(toggle).toHaveAccessibleName(/dark mode/);
});

test("navigation tracks scrolling and follows the active section", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#projects");
  const header = page.locator("header[data-scrolled]");
  await expect(header).toHaveAttribute("data-scrolled", "true");
  await expect(header.locator('nav [aria-current="location"]')).toHaveText(
    "Work",
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).toHaveAttribute("data-scrolled", "false");
  await expect(header.locator('nav [aria-current="location"]')).toHaveText(
    "Home",
  );
});

test("theme survives reload and follows changes in another tab", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#rewind");
  await page.getByRole("button", { name: /Switch to Nordic Night/ }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
    "content",
    "#1c201e",
  );

  const other = await context.newPage();
  await other.emulateMedia({ reducedMotion: "reduce" });
  await other.goto("/#projects");
  await other.getByRole("button", { name: /Switch to Nordic Paper/ }).click();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
  await expect(
    page.getByRole("button", { name: /Switch to Nordic Night/ }),
  ).toBeVisible();
  await other.close();
});

test("theme switching still works when storage is disabled", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage blocked", "SecurityError");
      },
    });
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#home");
  await page.getByRole("button", { name: /Switch to Nordic Night/ }).click();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await page.getByRole("button", { name: /Switch to Nordic Paper/ }).click();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
});

test("activity filters, credentials, photo viewer and trophy filters", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#open-source");
  await page.locator("#week button").first().click();
  await expect(page.locator("#dayTotal")).toContainText("Monday");
  await page.locator("#resetDays").click();
  await expect(page.locator("#dayTotal")).toContainText("316");
  await page.locator("#next").click();
  await expect(page.locator("#position")).toContainText("2 / 10");
  await page.locator("#inspectCert").click();
  await expect(page.locator("#dialog img")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator(".room").first().click();
  await expect(page.locator("#dialog img")).toHaveAttribute(
    "src",
    "/gallery/aws-builder-meetup.jpg",
  );
  await page.keyboard.press("Escape");
  await page.locator("#year").selectOption("2025");
  await expect(page.locator("#trophyList time").first()).toContainText("2025");
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`contribution explorer at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/#open-source");
    const explorer = page.locator(".explorer");
    const buttons = explorer
      .getByRole("group", { name: "Repositories" })
      .getByRole("button");
    await expect(buttons).toHaveCount(7);
    await expect(explorer.locator("h3")).toHaveText("EcoPlay");
    await explorer.getByRole("button", { name: "Previous repository" }).click();
    await expect(explorer.locator("h3")).toHaveText("PRism");
    await buttons.first().press("ArrowLeft");
    await expect(buttons.last()).toBeFocused();
    await explorer.getByRole("button", { name: "Next repository" }).click();
    await expect(buttons.first()).toHaveAttribute("aria-pressed", "true");
    const urls = new Set<string>();
    for (let i = 0; i < 7; i++) {
      await buttons.nth(i).click();
      await expect(buttons.nth(i)).toHaveAttribute("aria-pressed", "true");
      const repo = await explorer.locator("h3 a").getAttribute("href");
      const links = explorer.locator(".ex-pr");
      await expect(links).toHaveCount([2, 3, 2, 2, 1, 1, 1][i]);
      for (const link of await links.all()) {
        const href = await link.getAttribute("href");
        expect(href).toBe(
          repo + "/pull/" + (await link.locator("span").innerText()).slice(1),
        );
        urls.add(href!);
      }
      expect(
        await explorer.evaluate(
          (el) =>
            document.documentElement.scrollWidth === innerWidth &&
            [...el.querySelectorAll("article, .ex-pr, .ex-scene")].every(
              (n) => n.scrollWidth <= n.clientWidth + 1,
            ),
        ),
      ).toBeTruthy();
    }
    expect(urls.size).toBe(12);
  });
}

test("Academic Ascent follows page scroll and year shortcuts", async ({ page }) => {
  await page.goto("/#education");
  const panel = page.locator(".ascent-panel");
  const title = panel.locator("h3");
  await expect(panel).toBeInViewport();
  await expect(title).toContainText("Advance Diploma");
  await page.evaluate(() => {
    const section = document.getElementById("education")!;
    const inner = section.firstElementChild as HTMLElement;
    scrollTo({top: scrollY + section.getBoundingClientRect().top - 80 +
      (section.offsetHeight - inner.offsetHeight) / 3, behavior: "instant"});
  });
  await expect(title).toContainText("Class 10");
  await panel.getByRole("button", {name: /B.E. in/}).click();
  await expect(title).toContainText("B.E. in");
  await page.emulateMedia({reducedMotion: "reduce"});
  await page.setViewportSize({width: 390, height: 844});
  await panel.getByRole("button", {name: /Class 10/}).click();
  await expect(panel).toContainText("J A S Inter College, Khurja");
  await expect(panel).toContainText("UP Board");
});

test("Career Tickets follows scrolling and supports direct selection", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#experience");
  const section = page.locator("#experience");
  const card = section.locator('article[aria-hidden="false"]');
  await expect(section.locator("h2")).toBeInViewport();
  await expect(section.locator("article")).toHaveCount(6);
  await expect(section).not.toHaveClass(/compact/);
  for (const step of [4, 5, 0]) {
    await section.evaluate((el, i) => {
      const panel = el.firstElementChild as HTMLElement;
      window.scrollTo({
        top: scrollY + el.getBoundingClientRect().top - 80 +
          (el.clientHeight - panel.offsetHeight) * i / 5,
        behavior: "instant",
      });
    }, step);
    await expect(card).toContainText(["Project Admin", "", "", "", "SQL Intern", "Java with JSP"][step]);
    await expect(card).toBeInViewport({ ratio: .95 });
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(section).toHaveClass(/compact/);
  await section.getByRole("button", { name: "NativeSoftTech" }).click();
  await expect(card).toContainText("Java Intern");
  await page.keyboard.press("ArrowRight");
  await expect(card).toContainText("SQL Intern");
});

for (const width of [390, 1280]) {
  test(`footer notebook opens, reads and rewinds at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 820 });
    await page.goto("/#contact");
    const area = page.locator(".last-page");
    const move = (fraction: number) => area.evaluate((el, t) => {
      const panel = el.firstElementChild as HTMLElement;
      window.scrollTo({
        top: scrollY + el.getBoundingClientRect().top - 80 + (el.offsetHeight - panel.offsetHeight) * t,
        behavior: "instant",
      });
    }, fraction);
    await expect(area).toBeAttached();
    await move(0);
    await expect(area.getByRole("button", { name: "Open notebook" })).toBeInViewport();
    await move(.18);
    await expect(area).toContainText("Keep scrolling");
    await move(.36);
    await expect(area.getByRole("button", { name: "Next phrase" })).toBeEnabled();
    await area.getByRole("button", { name: "बको ध्यानं" }).click();
    await expect(area).toContainText("Focus like a heron.");
    await move(1);
    await expect(area).toContainText("These are the five qualities of a student.");
    await move(0);
    await expect(area).toContainText("Scroll to open");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(area.locator(".book-cover")).toBeHidden();
    await area.getByRole("button", { name: "Next phrase" }).click();
    await expect(area).toContainText("Focus like a heron.");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test("More menu and minimal motion persist without changing the color theme", async ({ page }) => {
  await page.setViewportSize({width: 1280, height: 800});
  await page.goto("/#home");
  await page.locator("#more").click();
  await expect(page.locator("#extras")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#more")).toBeFocused();
  await page.locator("#more").click();
  await page.locator("#motion").click();
  await expect(page.locator(".last-page")).toHaveClass(/unfolded/);
  await page.reload();
  await expect(page.locator("#motion")).toHaveAttribute("aria-pressed","true");
  await expect(page.locator("#experience")).toHaveClass(/compact/);
  await expect(page.locator("#hero-photo")).toHaveAttribute("srcset",/hero-light-640.webp/);
  await page.locator(".translation").click();
  await expect(page.locator(".meaning-page p")).toHaveAttribute("lang","hi");
  await page.locator(".translation").click();
  await expect(page.locator(".meaning-page p")).toHaveAttribute("lang","en");
});

for (const width of [320,390,768]) {
  test(`mobile browsing and zoom at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:844});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto("/#projects");
    await page.getByLabel("Next project").click();
    await expect(page.locator("#currentProject")).toHaveText("02");
    await page.locator('#project-1 [data-study]').click();
    await expect(page.locator("#dialog")).toContainText("SHAP");
    await page.keyboard.press("Escape");
    await page.getByLabel("Next trophy").click();
    await expect(page.locator("#awardControls span")).toContainText("2 /");
    await page.getByLabel("Show photo 6").click();
    await expect(page.getByLabel("Show photo 6")).toHaveAttribute("aria-current", "step");
    await page.locator(".room").last().click();
    await page.getByText("Zoom in +",{exact:true}).click();
    await expect(page.locator(".zoom-frame")).toHaveClass(/zoomed/);
    await page.getByText("Zoom out −",{exact:true}).click();
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("#dialog img")).toHaveAttribute("src","/gallery/aws-builder-meetup.jpg");
    await page.keyboard.press("Escape");
    await expect(page.locator("#dialog")).not.toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
  });
}

test("activity calendar and credential viewer support keyboard navigation",async ({page})=>{
  await page.goto("/#rewind");
  const slider = page.getByRole("slider",{name:/GitHub activity/});
  await slider.press("ArrowLeft");
  await expect(page.locator(".year-map output")).toContainText("2026-11-23");
  await expect(page.locator("#fan img").first()).toHaveAttribute("src",/previews\/.+webp/);
  await page.locator("#inspectCert").click();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#position")).toContainText("2 / 10");
});
