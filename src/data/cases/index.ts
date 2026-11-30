/** 케이스 8개: 홈 Work 순서와 상세 페이지 번호 · 이전/다음 순서의 단일 출처. */
import type { CaseStudy } from '../types';
import { hanwhaSolutions } from './hanwha-solutions';
import { hdHyundaiHeavy } from './hd-hyundai-heavy';
import { rciFinancial } from './rci-financial';
import { moonSunPower } from './moon-sun-power';
import { confidentialIm } from './confidential-im';
import { bokCompetition } from './bok-competition';
import { swicMacro } from './swic-macro';
import { rfhic } from './rfhic';

export const cases: readonly CaseStudy[] = [
  hanwhaSolutions,
  confidentialIm,
  rciFinancial,
  rfhic,
  hdHyundaiHeavy,
  bokCompetition,
  swicMacro,
  moonSunPower,
];
