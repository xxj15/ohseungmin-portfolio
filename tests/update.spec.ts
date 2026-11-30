import { expect, test } from '@playwright/test';

test('RFHIC: 개인 기여 범위와 팀 추정치, PDF 연결', async ({ page, request }) => {
  await page.goto('/work/rfhic/');
  await expect(page.locator('[data-fact]').first()).toContainText('공동 리서치 · 통신 매출 추정 중심 참여');
  await expect(page.locator('[data-stacked-bars] thead th')).toHaveText(['고객 경로', '2026E', '2027E', '2028E']);
  await expect(page.locator('[data-stacked-bars] tr.sum td')).toHaveText(['661', '987', '1,410']);
  await expect(page.locator('[data-block]')).toContainText(['배경과 담당 범위', '핵심 질문', '고객 경로별 매출 추정', '대체 공급의 매출 반영 시점', '통신 매출 구성 추정', '핵심 가정과 확인 항목', '팀 보고서의 결론']);
  await expect(page.getByText('실제 공급 계약이 확인되기 전의 모델 가정', { exact: false })).toBeVisible();
  const pdf = await request.get('/reports/rfhic.pdf');
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()['content-type']).toContain('pdf');
});

test('홈 IM 장표 확대: 상세 페이지로 이동하지 않고 열기, Escape와 포커스 복원', async ({ page }) => {
  await page.goto('/');
  const viewer = page.locator('[data-featured="confidential-im"] [data-image-viewer]');
  const open = viewer.locator('[data-image-open]');
  await open.click();
  await expect(viewer.locator('dialog')).toBeVisible();
  expect(new URL(page.url()).pathname).toBe('/');
  await page.keyboard.press('Escape');
  await expect(viewer.locator('dialog')).not.toBeVisible();
  await expect(open).toBeFocused();
});

test('모바일 IM 장표 확대: 원본 크기 스크롤과 닫기', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('/work/confidential-im/');
  const viewer = page.locator('[data-image-viewer]').last();
  await viewer.locator('[data-image-open]').click();
  const dialog = viewer.locator('dialog');
  await expect(dialog).toBeVisible();
  const canvas = dialog.locator('.canvas');
  expect(await canvas.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  const rect = await dialog.boundingBox();
  expect(rect!.x).toBeGreaterThanOrEqual(0);
  expect(rect!.x + rect!.width).toBeLessThanOrEqual(360);
  await dialog.getByRole('button', { name: '닫기' }).click();
  await expect(dialog).not.toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('홈 분석 방식과 소개: CASE 제거, SG Fenero 활동 분류', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#approach .step')).toHaveCount(4);
  await expect(page.locator('#approach .ex')).toHaveCount(0);
  const experience = page.locator('#about .grp').filter({ has: page.getByRole('heading', { name: 'Professional Experience' }) });
  await expect(experience).toContainText('RCI Financial');
  await expect(experience).not.toContainText('SG Fenero');
  const activities = page.locator('#about .grp').filter({ has: page.getByRole('heading', { name: 'Activities & Awards' }) });
  await expect(activities).toContainText('Classys Information Memorandum 작성');
});
