import type { CaseStudy } from '../types';

export const rciFinancial: CaseStudy = {
  slug: 'rci-financial',
  no: '03',
  name: 'RCI Financial',
  card: {
    category: 'CREDIT RISK · 자동차금융',
    org: 'RCI Financial',
    role: 'Credit Risk 인턴 · 월간 신용위험 관리',
    title: '월간 고객 신용위험 지표 산출·분석과 리스크 관리',
    summary: 'EAD · PD · LGD 등 월간 신용위험 지표 산출과 원인 분석·대응, 규정 현지화와 내부통제 프로젝트 참여',
    outcome: 'SQL을 통한 데이터 추출 및 Excel을 활용한 포트폴리오 관리',
  },
  eyebrow: 'Credit Risk · 자동차금융 · 인턴십',
  title: '월간 고객 신용위험 지표 산출·분석과 리스크 관리',
  org: 'RCI Financial · Credit Risk팀',
  facts: [
    { label: 'ROLE', value: 'Credit Risk 인턴' },
    { label: 'SCOPE', value: '월간 신용위험 관리 · 규정 현지화 · 내부통제' },
    { label: 'TOOLS', value: 'SQL · Excel' },
    { label: 'DELIVERABLE', value: '월간 신용위험 지표 · 금감원 제출 자료 · 절차서' },
  ],
  kpis: [
    { value: '월간', label: '신용위험 지표 산출 · 분석 · 대응' },
    { value: 'EAD · PD · LGD', label: '고객 신용위험 지표' },
    { value: '7', unit: '/ 7', label: '참여 프로젝트 · Local Procedure 기한 내 제정' },
    { value: 'SQL', label: 'LTV · 계약기간 규정 위반 검증' },
  ],
  blocks: [
    {
      label: 'SITUATION',
      title: '배경',
      parts: [
        {
          kind: 'list',
          items: [
            '자동차금융은 차주 상환능력, 담보 차량 가치, 대출 조건에 따라 신용위험이 달라지는 사업',
            'Credit Risk팀은 포트폴리오 데이터로 리스크를 점검하고 <b>본사 규정 · 국내 규제 준수 여부</b>를 관리',
            '월간 고객 신용위험 지표를 산출하고 변동 원인을 분석하며 대응하는 정기 업무 수행',
            '정기 업무와 함께 프랑스 본사 규정 현지화, 감사 대응과 내부통제 프로젝트 참여',
          ],
        },
      ],
    },
    {
      label: 'MONTHLY RISK',
      title: '월간 신용위험 관리',
      parts: [
        { kind: 'paragraph', text: '<b>EAD · PD · LGD 등 고객 신용위험 지표</b>를 월간으로 산출·분석하고, 변동 원인을 파악해 대응하는 업무 수행' },
        {
          kind: 'exhibit',
          exhibit: {
            no: 1, title: '월간 신용위험 관리 업무',
            figure: {
              type: 'flow',
              steps: [
                { key: 'MEASURE', title: '지표 산출', note: 'EAD · PD · LGD 등' },
                { key: 'ANALYZE', title: '원인 분석', note: '월간 지표 변동 원인 파악' },
                { key: 'RESPOND', title: '대응', note: '분석 결과에 따른 리스크 대응' },
              ],
            },
          },
        },
      ],
    },
    {
      label: 'WORKSTREAMS',
      title: '보고 업무와 참여 프로젝트',
      parts: [
        {
          kind: 'workstreams',
          items: [
            {
              key: '01 · REPORTING',
              title: 'DSR 분석 · 대외보고',
              bullets: [
                '대출 원천데이터를 대출 종류 · 소득 · 신용점수 · 연령별로 분류',
                'Pivot Table로 그룹별 평균 · 최대 DSR 산출, 금융감독원 제출 자료 작성',
                '신용정보 대외보고 오류코드와 데이터 불일치 점검, 원인 확인',
              ],
            },
            {
              key: '02 · PROJECT',
              title: 'Global Procedure 현지화',
              bullets: [
                '주요 마일스톤 수립, 부서별 절차서 작성 현황 · 일정 관리',
                '운영본부 주간 회의 주관, 지연 가능 업무 사전 파악 · 조율',
                'Local Risk Committee에서 경영진 대상 진행 현황 보고',
              ],
              result: 'Local Procedure 7건 기한 내 제정',
            },
            {
              key: '03 · CONTROL',
              title: 'First Level of Control',
              bullets: [
                '본사 감사 전 규정별 점검 항목과 증빙자료 정리, Action Plan 수립',
                'SQL로 신차 · 중고차 금융의 LTV와 최대 계약기간 규정 위반 여부를 실제 포트폴리오에서 검증',
              ],
            },
            {
              key: '04 · FRAMEWORK',
              title: 'Forbearance 관리체계',
              bullets: [
                'EBA 가이드라인 · IFRS 9 기준 분류 기준과 사후 모니터링 요건 정리, 장표화',
                '신규 분류 규칙의 시스템 반영 데이터 요건 · 단계별 Action Plan 정리',
                '실무용 Excel 체크리스트 개발',
              ],
            },
          ],
        },
      ],
    },
    {
      label: 'PROCESS',
      title: '현지화 프로젝트 진행',
      parts: [
        {
          kind: 'exhibit',
          exhibit: {
            no: 2,
            title: 'Global Procedure 현지화 진행',
            figure: {
              type: 'flow',
              highlightLast: true,
              steps: [
                { key: 'STEP 1', title: '마일스톤 수립', note: '부서별 일정 · 담당 확정' },
                { key: 'STEP 2', title: '현황 관리', note: '절차서 작성 진척 추적' },
                { key: 'STEP 3', title: '주간 회의 주관', note: '지연 업무 사전 조율' },
                { key: 'STEP 4', title: 'Committee 보고', note: '경영진 대상 진행 보고' },
                { key: 'RESULT', title: '7건 제정', note: '전 건 기한 내 완료' },
              ],
            },
          },
        },
      ],
    },
    {
      label: 'OUTCOME',
      title: '결과',
      parts: [
        {
          kind: 'list',
          items: [
            'SQL을 통한 데이터 추출 및 Excel을 활용한 포트폴리오 관리',
            '핵심 Local Procedure <b>7건 전부 기한 내 제정</b>',
            '규제 조건을 문서가 아닌 <b>실제 대출 데이터로 검증</b>하는 내부통제 수행',
            '복잡한 금융규제를 실무 절차와 체크리스트로 전환',
          ],
        },
      ],
    },
  ],
};
