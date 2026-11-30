import { expect, test } from '@playwright/test';
import { cases } from '../src/data/cases';

for (const c of cases) {
  test(`${c.no} ${c.slug} 기본 구조`, async ({ page }) => {
    const res = await page.goto(`/work/${c.slug}/`);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText(c.title);
    await expect(page.locator('[data-fact]')).toHaveCount(4);
    await expect(page.locator('[data-kpi]')).toHaveCount(c.kpis.length);
    await expect(page.locator('[data-block] h2')).toHaveText(c.blocks.map((b) => b.title));
    await expect(page.locator('a', { hasText: '← 주요 프로젝트' })).toHaveAttribute('href', '/#work');
  });
}

test('이전/다음 순환', async ({ page }) => {
  await page.goto('/work/hanwha-solutions/');
  await expect(page.locator('[data-pager-prev]')).toHaveAttribute('href', '/#work');
  await expect(page.locator('[data-pager-next]')).toHaveAttribute('href', '/work/confidential-im/');
  await page.goto('/work/moon-sun-power/');
  await expect(page.locator('[data-pager-prev]')).toHaveAttribute('href', '/work/swic-macro/');
  await expect(page.locator('[data-pager-next]')).toHaveAttribute('href', '/#work');
});

test('IM: DIO·CCC와 장표 두 장, 불필요한 결과 블록 없음', async ({ page }) => {
  await page.goto('/work/confidential-im/');
  await expect(page.locator('[data-kpi]')).toHaveCount(1);
  await expect(page.locator('[data-kpi]')).toContainText('DIO · CCC');
  await expect(page.locator('[data-image-open]')).toHaveCount(2);
  await expect(page.locator('[data-block] h2')).toHaveText(['배경', '산업분석', 'Investment Highlights']);
});

test('RCI: 월간 업무가 참여 프로젝트보다 먼저 표시된다', async ({ page }) => {
  await page.goto('/work/rci-financial/');
  const headings = await page.locator('[data-block] h2').allTextContents();
  expect(headings.indexOf('월간 신용위험 관리')).toBeLessThan(headings.indexOf('보고 업무와 참여 프로젝트'));
  await expect(page.locator('[data-kpi]').first()).toContainText('월간');
});

test('HD: 입력 필요 표시 없음, 결과 문구', async ({ page }) => {
  await page.goto('/work/hd-hyundai-heavy/');
  await expect(page.getByText('입력 필요')).toHaveCount(0);
  await expect(page.locator('[data-block]').last()).toContainText('Comps · DCF 밸류에이션 모델 구축');
});

test('상세 페이지: 본문 블록은 흰 배경, 핵심 성과 띠만 옅은 Blue Gray', async ({ page }) => {
  await page.goto('/work/hanwha-solutions/');
  const blocks = await page.locator('[data-block]').all();
  expect(blocks.length).toBe(cases[0].blocks.length);
  for (const el of blocks) {
    await expect(el).toHaveCSS('background-color', /rgb\(255, 255, 255\)|rgba\(0, 0, 0, 0\)/);
  }
  await expect(page.locator('[data-kpi-strip]')).toHaveCSS('background-color', 'rgb(245, 247, 250)');
});
