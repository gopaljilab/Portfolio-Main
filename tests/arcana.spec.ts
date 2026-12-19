import { expect, test } from "@playwright/test";

const names = [
  "React",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Java",
  "Spring Boot",
  "REST APIs",
  "PostgreSQL",
  "SQL & MySQL",
  "Docker",
  "AWS",
  "Git & GitHub",
];

for (const [width, columns] of [
  [1440, 4],
  [768, 3],
  [390, 3],
]) {
  test(`Tech Arcana selections and keyboard navigation at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/#skills");
    const deck = page.getByRole("group", { name: "Choose a technology" });
    const cards = deck.getByRole("button");
    const panel = page.locator(columns < 4 ? ".skill-modal" : "#skillDetail");
    await expect(cards).toHaveCount(names.length);
    await expect(cards.nth(4)).toHaveAttribute("aria-pressed", "true");
    await expect(panel.locator("h3")).toHaveText("Java");
    expect(
      await deck.evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
      ),
    ).toBe(columns);
    for (const [index, name] of names.entries()) {
      const card = cards.nth(index);
      await expect(card).toHaveAccessibleName(name);
      if (index < 2) await card.press(index === 0 ? "Enter" : "Space");
      else await card.click();
      await expect(panel.locator("h3")).toHaveText(name);
      await expect(card).toHaveAttribute("aria-pressed", "true");
      await expect(deck.locator('[aria-pressed="true"]')).toHaveCount(1);
      await expect(panel.getByRole("img")).toHaveAccessibleName(/.+/);
      await expect(panel.locator("h4")).toHaveText([
        "Where I learned",
        "What I learned",
        "Used in",
      ]);
      expect(await panel.locator("li").count()).toBeGreaterThanOrEqual(3);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      if (columns < 4) {
        await expect(
          panel.getByRole("button", { name: "Back to cards" }),
        ).toBeFocused();
        await expect(panel).toBeInViewport();
        await panel.getByRole("button", { name: "Back to cards" }).click();
        await expect(card).toBeFocused();
      }
      if (index === 5)
        await page
          .getByRole("button", { name: /Switch to Nordic Night/ })
          .click();
    }
    await expect(
      page
        .locator("#skillDetail")
        .locator("a")
        .filter({ hasText: "TheAlgorithms/Java" }),
    ).toHaveAttribute("href", "https://github.com/TheAlgorithms/Java");
  });
}

test("mobile skill dialog dismisses with Escape and restores keyboard focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#skills");
  const card = page.locator("#arc-react");
  await card.click();
  const dialog = page.getByRole("dialog", { name: "React" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(card).toBeFocused();
});
