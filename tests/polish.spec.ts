import { expect, test } from '@playwright/test';

const LINKEDIN = 'https://www.linkedin.com/in/seungmin-oh-8ab8a3351/';

test('연락처는 소개 섹션 안 "연락처" 묶음에 있고, 따로 된 Contact 섹션·메뉴는 없음', async ({ page }) => {
  await page.goto('/');
  const group = page.locator('#about [data-contact]');
  await expect(group.locator('h3')).toHaveText('Contact');
  await expect(group.locator('a', { hasText: '프로필 보기' })).toHaveAttribute('href', LINKEDIN);
  await expect(page.locator('#contact')).toHaveCount(0);
  await expect(page.locator('nav a', { hasText: 'Contact' })).toHaveCount(0);
  await expect(page.getByText('이력서 PDF')).toHaveCount(0);
});

test('문구 점검 반영', async ({ page }) => {
  await page.goto('/');
  await page.goto('/work/moon-sun-power/');
  await expect(page.getByText('프롬프트 설계', { exact: true })).toBeVisible();
  await expect(page.getByText('프롬프트 설계 자청')).toHaveCount(0);
  await page.goto('/work/hd-hyundai-heavy/');
  await expect(page.locator('[data-kpi]').nth(1)).toContainText('억 달러');
});

test('파비콘', async ({ page, request }) => {
  await page.goto('/');
  const href = await page.locator('link[rel="icon"]').getAttribute('href');
  expect(href).toBe('/favicon.svg');
  const res = await request.get(href!);
  expect(res.status()).toBe(200);
  expect(await res.text()).toContain('SM');
});

test('링크 미리보기: 제목과 설명', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', '오승민 · Strategy & Financial Research');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /산업 구조를 분석하고 가치평가로 결론 내는 전략 분석가/);
  await expect(page.locator('meta[property="og:description"]')).toHaveCount(1);
});

test('이전/다음 이름 표기 통일', async ({ page }) => {
  await page.goto('/work/confidential-im/');
  await expect(page.locator('[data-pager-next] b')).toHaveText('RCI Financial · 월간 고객 신용위험 지표 산출·분석과 리스크 관리');
  await page.goto('/work/swic-macro/');
  await expect(page.locator('[data-pager-next] b')).toHaveText('MoonSunPower · AI 맞춤형 문해력 학습 플랫폼 기획·운영');
});

test('공유 미리보기 대표 이미지(og:image): 절대 주소, 실제 파일', async ({ page, request }) => {
  for (const path of ['/', '/work/hanwha-solutions/']) {
    await page.goto(path);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(og).toBe('https://ohseungmin.vercel.app/og.png');
  }
  const res = await request.get('/og.png');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/png');
});
