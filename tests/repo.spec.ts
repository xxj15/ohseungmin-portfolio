import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

test('공개 PDF는 리서치 리포트만 포함한다', () => {
  const pdfs = readdirSync('public/reports').filter((file) => file.endsWith('.pdf')).sort();
  expect(pdfs).toEqual(['hanwha-solutions.pdf', 'krw.pdf', 'rfhic.pdf', 'us-macro.pdf']);
});

test('인벤토리 원문은 저장소에 없음', () => {
  const files = execFileSync('git', ['-c', `safe.directory=${resolve('.')}`, 'ls-files', '-z'], { encoding: 'utf8' }).split('\0');
  expect(files.some((file) => file.includes('인벤토리'))).toBe(false);
});
