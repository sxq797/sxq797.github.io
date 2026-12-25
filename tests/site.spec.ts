import { test, expect, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const screenshotDir = path.resolve('test-results/screenshots');

function attachErrorGuards(page: Page, errors: string[]) {
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(`Console error on ${page.url()}: ${msg.text()}`);
    }
  });
  page.on('pageerror', (err) => {
    errors.push(`Page error on ${page.url()}: ${err.message}`);
  });
}

test.beforeAll(() => {
  fs.mkdirSync(screenshotDir, { recursive: true });
});

test('桌面端：个人资料、日记列表、详情页图文 WebP、归档页、标签页与草稿隔离全流程验证', async ({
  page,
}) => {
  const errors: string[] = [];
  attachErrorGuards(page, errors);

  await page.setViewportSize({ width: 1280, height: 900 });

  // 1. 首页验证
  await page.goto('/');
  await expect(page.locator('.profile-name')).toHaveText('木白');
  await expect(page.locator('.profile-tagline')).toContainText('把日常记在纸上');
  await expect(page.locator('.post-item-title')).toContainText(['冬日下午的书桌与热茶']);

  // 草稿不得出现在首页
  await expect(page.locator('body')).not.toContainText('雨夜窗边的未完随记');
  await expect(page.locator('body')).not.toContainText('草稿测试标签');

  // 验证头像已转换为 WebP 且真实加载成功
  const avatarImg = page.locator('img.profile-avatar');
  await expect(avatarImg).toBeVisible();
  const avatarSrc = await avatarImg.getAttribute('src');
  expect(avatarSrc).toMatch(/\.webp(\?|$)/i);
  const avatarWidth = await avatarImg.evaluate((el: HTMLImageElement) => el.naturalWidth);
  expect(avatarWidth).toBeGreaterThan(0);

  // 验证全屏背景层指向 WebP 图片
  const backdropStyle = await page.locator('.site-backdrop').getAttribute('style');
  expect(backdropStyle).toMatch(/\.webp/i);

  await page.screenshot({
    path: path.join(screenshotDir, 'desktop-home.png'),
    fullPage: true,
  });

  // 2. 点击进入日记详情页验证 Markdown 排版与配图 WebP
  await page.getByRole('link', { name: '冬日下午的书桌与热茶' }).click();
  await expect(page).toHaveURL(/\/posts\/2026-12-20-winter-desk\/?$/);
  await expect(page.locator('.article-title')).toHaveText('冬日下午的书桌与热茶');
  await expect(page.locator('.prose h2')).toContainText('整理桌面的半小时');
  await expect(page.locator('.prose blockquote')).toContainText('器物不必多');

  // 详情页顶部配图 + 正文内嵌配图均须为 WebP 且 naturalWidth > 0
  const articleImages = page.locator('article img');
  await expect(articleImages).toHaveCount(2);
  for (let i = 0; i < 2; i++) {
    const img = articleImages.nth(i);
    const src = await img.getAttribute('src');
    expect(src).toMatch(/\.webp(\?|$)/i);
    const nw = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
    expect(nw).toBeGreaterThan(0);
  }

  await page.screenshot({
    path: path.join(screenshotDir, 'desktop-post.png'),
    fullPage: true,
  });

  // 3. 年月归档页验证
  await page.getByRole('link', { name: '归档', exact: false }).first().click();
  await expect(page).toHaveURL(/\/archive\/?$/);
  await expect(page.locator('.archive-year-title')).toContainText('2026 年');
  await expect(page.locator('.archive-month-label')).toContainText('12 月');
  await expect(page.locator('.archive-entries')).toContainText('冬日下午的书桌与热茶');
  await expect(page.locator('body')).not.toContainText('雨夜窗边的未完随记');

  await page.screenshot({
    path: path.join(screenshotDir, 'desktop-archive.png'),
    fullPage: true,
  });

  // 4. 标签页与按标签筛选验证（含草稿专属标签不泄露）
  await page.getByRole('link', { name: '标签', exact: false }).first().click();
  await expect(page).toHaveURL(/\/tags\/?$/);
  await expect(page.locator('.tag-directory')).toContainText('#日常');
  await expect(page.locator('.tag-directory')).toContainText('#读书');
  await expect(page.locator('.tag-directory')).not.toContainText('草稿测试标签');

  await page.screenshot({
    path: path.join(screenshotDir, 'desktop-tags.png'),
    fullPage: true,
  });

  await page.locator('.tag-slip', { hasText: '#读书' }).click();
  await expect(page.locator('.page-heading')).toHaveText('#读书');
  await expect(page.locator('.post-item-title')).toContainText(['冬日下午的书桌与热茶']);

  // 5. 直接访问草稿 URL 必须不存在（404），且不得出现在 sitemap 中
  const draftResp = await page.request.get('/posts/2026-12-24-rainy-window-draft/');
  expect(draftResp.status()).toBe(404);

  const sitemapResp = await page.request.get('/sitemap-0.xml');
  expect(sitemapResp.status()).toBe(200);
  const sitemapXml = await sitemapResp.text();
  expect(sitemapXml).toContain('2026-12-20-winter-desk');
  expect(sitemapXml).not.toContain('2026-12-24-rainy-window-draft');

  expect(errors).toEqual([]);
});

test('移动端（390x844）：窄屏布局自适应、无横向溢出且无控制台报错', async ({ page }) => {
  const errors: string[] = [];
  attachErrorGuards(page, errors);

  await page.setViewportSize({ width: 390, height: 844 });

  for (const [route, shotName] of [
    ['/', 'mobile-home.png'],
    ['/posts/2026-12-20-winter-desk/', 'mobile-post.png'],
    ['/archive/', 'mobile-archive.png'],
    ['/tags/', 'mobile-tags.png'],
  ] as const) {
    await page.goto(route);
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow, `Route ${route} should not overflow horizontally`).toBe(false);

    await page.screenshot({
      path: path.join(screenshotDir, shotName),
      fullPage: true,
    });
  }

  expect(errors).toEqual([]);
});
