import { expect, test } from '@playwright/test';
import { cases } from '../src/data/cases';
import { site } from '../src/data/site';
import { contactItems, hasContact, neighbors } from '../src/lib/content';

// 홈과 상세 페이지의 탐색 순서
const SLUGS = ['hanwha-solutions', 'confidential-im', 'rci-financial', 'rfhic', 'hd-hyundai-heavy', 'bok-competition', 'swic-macro', 'moon-sun-power'];

test('케이스 8개, 순서·번호', () => {
  expect(cases.map((c) => c.slug)).toEqual(SLUGS);
  expect(cases.map((c) => c.no)).toEqual(['01', '02', '03', '04', '05', '06', '07', '08']);
});

test('문구 규칙 위반 없음', () => {
  const all = JSON.stringify({ cases, site });
  for (const bad of ['해 봤습니다', '편하게', '번역하다', '닿기까지', '—', '입력 필요']) {
    expect(all, bad).not.toContain(bad);
  }
});

test('핵심 수치', () => {
  const h = cases[0];
  expect(h.kpis.map((k) => k.value)).toEqual(['43,300', '+30', '1조 7,361', '10.3']);
  expect(cases[1].card.org).toBe('SG Fenero');
  expect(cases.find((c) => c.slug === 'bok-competition')?.card.outcome).toBe('심리지표 VIX → NSI 교체 제안 · 채택');
});

test('연락처 헬퍼: 없음/있음 두 상태', () => {
  expect(hasContact({})).toBe(false);
  expect(contactItems({})).toEqual([]);
  expect(hasContact({ email: 'a@b.c' })).toBe(true);
  expect(contactItems({ email: 'a@b.c', linkedin: 'https://linkedin.com/in/x' }).map((i) => i.href)).toEqual([
    'mailto:a@b.c',
    'https://linkedin.com/in/x',
  ]);
});

test('이전/다음 헬퍼', () => {
  expect(neighbors(cases, 'hanwha-solutions').prev).toBeUndefined();
  expect(neighbors(cases, 'hanwha-solutions').next?.slug).toBe('confidential-im');
  expect(neighbors(cases, 'moon-sun-power').next).toBeUndefined();
});

test('site 현재 상태: 이메일·LinkedIn·리포트 PDF 4개 있음, 이력서 없음', () => {
  expect(site.contact).toEqual({ email: 'seungmin.oh.0108@gmail.com', linkedin: 'https://www.linkedin.com/in/seungmin-oh-8ab8a3351/' });
  expect(site.research.map((r) => r.pdf)).toEqual(['/reports/rfhic.pdf', '/reports/hanwha-solutions.pdf', '/reports/krw.pdf', '/reports/us-macro.pdf']);
});
