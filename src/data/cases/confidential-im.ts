import type { CaseStudy } from '../types';

/** 기존 상세 주소를 유지한다. 장표의 출처·각주·원본 표기를 보존한다. */
export const confidentialIm: CaseStudy = {
  slug: 'confidential-im',
  no: '02',
  name: 'Classys IM',
  card: {
    category: 'M&A ADVISORY · 미용의료기기',
    org: 'SG Fenero',
    role: 'IM 작성 참여 · 산업분석, 장표 제작',
    title: 'Information Memorandum (Classys)',
    summary: 'EBD 산업 구조와 Peer 재무지표를 분석하고, DIO · CCC를 중심으로 투자 포인트 장표 작성',
  },
  eyebrow: 'M&A Advisory · 미용의료기기 · 2025',
  title: 'Information Memorandum (Classys)',
  org: 'SG Fenero 프로젝트',
  facts: [
    { label: 'ROLE', value: 'IM 작성 참여' },
    { label: 'SCOPE', value: '산업분석 · Peer 재무 비교 · 장표 제작' },
    { label: 'ORGANIZATION', value: 'SG Fenero' },
    { label: 'DELIVERABLE', value: 'Information Memorandum' },
  ],
  kpis: [{ value: 'DIO · CCC', label: '핵심 분석 지표' }],
  blocks: [
    {
      label: 'SITUATION', title: '배경',
      parts: [{
        kind: 'list',
        items: [
          '투자자에게 대상회사의 사업구조, 경쟁력, 재무 특성, 투자 매력도를 전달하는 <b>IM 작성</b> 프로젝트',
          '산업 구조와 Peer 재무지표를 분석하고, 투자 포인트를 정량 근거로 뒷받침하는 장표 작성',
        ],
      }],
    },
    {
      label: 'INDUSTRY', title: '산업분석',
      parts: [
        {
          kind: 'list',
          items: [
            '시술 효과 유지를 위한 <b>재방문 수요</b>로 고객 기반이 안정적이고 경기 민감도가 상대적으로 낮다는 점에 주목',
            'Energy-Based Device(EBD)를 에너지원에 따라 레이저 · RF · MNRF · HIFU의 4개 기술군으로 분류',
          ],
        },
        {
          kind: 'exhibit',
          exhibit: {
            no: 1, title: 'EBD 산업 정의 및 분류', source: 'Fenero Research · IM 산업분석 장표',
            caption: '기술 원리 · 소모품 · 시술 목적과 목표 피부층을 비교해 산업 구조 정리',
            figure: { type: 'image', src: '/images/im-ebd.webp', alt: 'EBD 산업 정의 및 분류 장표', zoom: true },
          },
        },
      ],
    },
    {
      label: 'HIGHLIGHTS', title: 'Investment Highlights',
      parts: [
        { kind: 'paragraph', text: 'Peer 재무지표의 산출 기준을 통일하고, <b>DIO · CCC</b>를 비교해 재고 관리와 현금 순환 구조 분석. Lean 공정의 재고 효율성을 투자 포인트로 연결' },
        {
          kind: 'exhibit',
          exhibit: {
            no: 2, title: '낮은 DIO 기반의 효율적인 현금 순환 구조', source: '대상회사, DART, Fenero Research · IM Investment Highlights 장표',
            figure: { type: 'image', src: '/images/im-cash-cycle.webp', alt: 'DIO와 CCC 및 영업현금흐름을 Peer와 비교한 분석 장표', zoom: true },
          },
        },
      ],
    },
  ],
};
