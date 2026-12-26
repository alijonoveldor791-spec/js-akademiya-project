import { test, expect } from '@playwright/test';

test('lesson menu always opens theory regardless of the previous or saved section', async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto('/learn/lesson-03?tab=practice');
    await expect(page.locator('#practicePanel')).toBeVisible();
    await page.goto('/learn/lesson-02?tab=notes');
    await expect(page.locator('#notesPanel')).toBeVisible();
    if (width <= 1000) await page.locator('#menu').click();
    await page.locator('#nav a[data-route="/learn/lesson-03?tab=lesson"]').click();
    await expect(page).toHaveURL(/\/learn\/lesson-03\?tab=lesson$/);
    await expect(page.locator('#lessonPanel')).toBeVisible();
    await expect(page.locator('#practicePanel')).toBeHidden();
    await expect(page.locator('#notesPanel')).toBeHidden();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

    // Selecting the current lesson in the menu must also return to theory.
    await page.locator('.tabs [data-tab="practice"]').click();
    await expect(page.locator('#practicePanel')).toBeVisible();
    if (width <= 1000) await page.locator('#menu').click();
    await page.locator('#nav a[data-route="/learn/lesson-03?tab=lesson"]').click();
    await expect(page.locator('#lessonPanel')).toBeVisible();
    await expect(page.locator('#practicePanel')).toBeHidden();
  }
});

test('lesson tabs appear in the pinned navbar on scroll on desktop and mobile', async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto('/learn/lesson-10?tab=lesson');
    const dock = page.locator('.navbar-lesson-tabs');
    await expect(dock).not.toHaveClass(/is-visible/);
    await page.evaluate(() => window.scrollTo(0, 900));
    await expect(dock).toHaveClass(/is-visible/);
    expect(await page.locator('.site-navbar').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(0);
    await dock.locator('[data-dock-tab="notes"]').click();
    await expect(page.locator('#notesPanel')).toBeVisible();
    await expect(dock.locator('[data-dock-tab="notes"]')).toHaveClass(/active/);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(dock).not.toHaveClass(/is-visible/);
  }
  await page.goto('/about');
  await expect(page.locator('.navbar-lesson-tabs')).toHaveCount(0);
});

test('bottom navigation opens lesson theory and section buttons switch the current lesson', async ({ page }) => {
  await page.goto('/learn/setup-01#/lesson-10');
  const sections = page.locator('#lessonSectionButtons');
  await expect(sections.locator('button')).toHaveCount(6);
  await sections.locator('[data-section-tab="notes"]').click();
  await expect(page.locator('#notesPanel')).toBeVisible();
  await page.locator('#next').click();
  await expect(page).toHaveURL(/\/learn\/lesson-11\?tab=lesson$/);
  await expect(page.locator('#lessonPanel')).toBeVisible();
  await page.locator('#prev').click();
  await expect(page).toHaveURL(/\/learn\/lesson-10\?tab=lesson$/);
  await expect(page.locator('#lessonPanel')).toBeVisible();
  await expect(page.locator('#notesPanel')).toBeHidden();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await page.goto('/learn/setup-01');
  await expect(sections.locator('button')).toHaveCount(3);
});
