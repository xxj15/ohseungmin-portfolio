import { expect, test } from '@playwright/test';

test('히어로', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('산업 구조를 분석하고 가치평가로 결론 내는 전략 분석가');
  await expect(page.locator('h1 b')).toHaveText(['산업 구조', '가치평가']);
  await expect(page.locator('.hero .eyebrow')).toHaveText(/Strategy & Financial Research/i);
  await expect(page.locator('.hero a', { hasText: 'Selected Work' })).toHaveAttribute('href', '/#work');
  await expect(page.locator('.hero a', { hasText: 'Research Reports' })).toHaveAttribute('href', '/#research');
  await expect(page.locator('[data-credentials] dd')).toHaveText([
    /서강대학교/, /Sogang Wise Investment Club 38기/, /RCI Financial/, /SG Fenero/,
  ]);
});

test('섹션 순서와 제목', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main h2')).toHaveText(['주요 프로젝트', '분석 방식', '리서치 리포트', '소개']);
});

test('이력서는 없어서 숨김, 리포트 PDF 4개는 링크', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('이력서 PDF')).toHaveCount(0);
  const pdfs = page.locator('#research a', { hasText: 'PDF' });
  await expect(pdfs).toHaveCount(4);
  for (const a of await pdfs.all()) {
    const res = await page.request.get(new URL((await a.getAttribute('href'))!, page.url()).href);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('pdf');
  }
  await expect(page.locator('#about a[href="mailto:seungmin.oh.0108@gmail.com"]')).toHaveText('seungmin.oh.0108@gmail.com');
  await expect(page.locator('#research blockquote')).toHaveText(['We GaN do it', 'Cellf-made Orange', '애국합시다', '걱정은 Kevin Warsh가 Wash~']);
});

test('소개 학력', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#about')).toContainText('유럽문화학과 (독일어심화) · 경영학 복수전공');
});

test('섹션 배경: 분석 방식만 옅은 Blue Gray, 나머지는 흰색', async ({ page }) => {
  await page.goto('/');
  const sections = await page.locator('main section').all();
  expect(sections.length).toBe(4);
  for (const s of sections) {
    const id = await s.getAttribute('id');
    if (id === 'approach') await expect(s).toHaveCSS('background-color', 'rgb(245, 247, 250)');
    else await expect(s).toHaveCSS('background-color', /rgb\(255, 255, 255\)|rgba\(0, 0, 0, 0\)/);
  }
});

test('케이스 상세: 리포트가 있는 케이스만 PDF 링크', async ({ page }) => {
  await page.goto('/work/hanwha-solutions/');
  await expect(page.locator('a[href$="/reports/hanwha-solutions.pdf"]')).toHaveCount(2); // 사실표 + 결과 버튼
  await page.goto('/work/swic-macro/');
  await expect(page.locator('a[href$="/reports/us-macro.pdf"]')).toHaveCount(1);
  await expect(page.locator('a[href$="/reports/krw.pdf"]')).toHaveCount(1);
  await page.goto('/work/rfhic/');
  await expect(page.locator('a[href$="/reports/rfhic.pdf"]')).toHaveCount(2);
  for (const slug of ['hd-hyundai-heavy', 'confidential-im', 'bok-competition', 'rci-financial', 'moon-sun-power']) {
    await page.goto(`/work/${slug}/`);
    await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0);
  }
});
