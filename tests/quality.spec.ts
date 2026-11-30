import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { SLUGS } from './fixtures';

test('CDN을 차단해도 한글과 영문 글꼴이 실제로 로드된다', async ({ page }) => {
  await page.route('https://**/*', (route) => route.abort());
  await page.goto('/');
  const fonts = await page.evaluate(async () => {
    const korean = await document.fonts.load('600 16px "Pretendard Variable"', '산업 구조를 분석하고 가치평가로 결론 내는 전략 분석가');
    const latin = await document.fonts.load('700 16px Inter', 'RFHIC 66,400');
    return {
      korean: korean.length > 0 && korean.every((font) => font.status === 'loaded'),
      latin: latin.length > 0 && latin.every((font) => font.status === 'loaded'),
    };
  });
  expect(fonts).toEqual({ korean: true, latin: true });
});

for (const width of [360, 768, 1440]) {
  test(`${width}px 전체 페이지: 깨진 문자·이미지·가로 넘침 검사와 화면 기록`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const output = '.superpowers/qa/refined';
    mkdirSync(output, { recursive: true });
    for (const slug of ['home', ...SLUGS]) {
      const response = await page.goto(slug === 'home' ? '/' : `/work/${slug}/`);
      expect(response?.status(), slug).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.locator('body').innerText(), slug).not.toMatch(/\uFFFD|\u0000/);
      for (const image of await page.locator('img:not(dialog img)').all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((el: HTMLImageElement) => el.decode());
        expect(await image.evaluate((el: HTMLImageElement) => el.naturalWidth), slug).toBeGreaterThan(0);
      }
      const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(documentWidth, slug).toBeLessThanOrEqual(width);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `${output}/${slug}-${width}.png`, fullPage: true });
    }
  });
}

test('모바일 비교 표는 이동 안내가 있고 키보드로 가려진 열에 접근할 수 있다', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('/work/hd-hyundai-heavy/');
  await expect(page.getByText('좌우로 움직여 전체 표를 확인할 수 있습니다.')).toBeVisible();
  const table = page.getByRole('region', { name: '비교 표 전체 보기' });
  await table.focus();
  await table.press('ArrowRight');
  await expect.poll(() => table.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});

test('낮은 모바일 화면에서도 장표 전체 보기와 닫기가 화면 안에 유지된다', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 520 });
  await page.goto('/work/confidential-im/');
  const viewer = page.locator('[data-image-viewer]').last();
  await viewer.locator('[data-image-open]').click();
  const dialog = viewer.locator('dialog');
  await expect(dialog).toBeVisible();
  const zoom = dialog.locator('[data-image-zoom]');
  const canvas = dialog.locator('.canvas');
  await zoom.click();
  await expect(zoom).toHaveAttribute('aria-pressed', 'false');
  expect(await canvas.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await expect(zoom).toHaveText('글자 확대');
  await zoom.click();
  expect(await canvas.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  const close = dialog.locator('[data-image-close]');
  const bounds = await close.boundingBox();
  expect(bounds!.y).toBeGreaterThanOrEqual(0);
  expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(520);
  mkdirSync('.superpowers/qa/refined', { recursive: true });
  await dialog.locator('img').evaluate((el: HTMLImageElement) => el.decode());
  await page.screenshot({ path: '.superpowers/qa/refined/im-modal-360.png' });
  await close.click();
  await expect(dialog).not.toBeVisible();
});
