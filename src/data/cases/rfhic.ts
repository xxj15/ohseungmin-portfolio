import type { CaseStudy } from '../types';

/** SWIC W팀 최종보고서(2026.11.26), 개인 기여 범위는 수정 메모 기준. */
export const rfhic: CaseStudy = {
  slug: 'rfhic',
  no: '04',
  name: 'RFHIC',
  card: {
    category: 'EQUITY RESEARCH · RF 반도체',
    org: 'RFHIC',
    role: '공동 리서치 · 통신 매출 추정 중심 참여',
    title: '통신 고객 다변화에 따른 RFHIC 매출 추정',
    summary: '통신사 설비투자를 고객 경로별 부품 매출로 연결하고, NXP 대체 공급의 시점과 신규 고객 매출 추정에 참여',
    outcome: '공동 리포트 35p · 팀 투자의견 HOLD',
  },
  eyebrow: 'Equity Research · RF 반도체 · 2026.11.26',
  title: '통신 고객 다변화에 따른 RFHIC 매출 추정',
  org: 'RFHIC (218410 KQ) · SWIC W팀',
  facts: [
    { label: 'ROLE', value: '공동 리서치 · 통신 매출 추정 중심 참여' },
    { label: 'SCOPE', value: '산업 · 기업분석 공동 수행, 통신 매출 추정' },
    { label: 'ORGANIZATION', value: 'SWIC W팀' },
    { label: 'DELIVERABLE', value: '공동 리포트 35p', links: [{ text: 'RFHIC 리포트 35p (PDF) ↗', href: '/reports/rfhic.pdf' }] },
  ],
  kpis: [
    { value: '4', unit: '개', label: '통신 매출 추정 경로' },
    { value: '35', unit: 'p', label: '공동 리서치 리포트' },
    { value: 'HOLD', label: '팀 투자의견 · 2026.11.26 기준' },
    { value: '66,400', unit: '원', label: '팀 목표주가 · 2026.11.26 기준' },
  ],
  blocks: [
    {
      label: 'SITUATION', title: '배경과 담당 범위',
      parts: [{
        kind: 'list',
        items: [
          '통신 기지국과 국방 레이더용 GaN 전력증폭 소자 · 증폭기를 만드는 RFHIC 분석',
          '팀원들과 산업 · 기업분석을 공동 수행하고, 매출 추정 중 <b>통신 부문에 중심적으로 참여</b>',
          '통신 · 방산 매출은 별도 공시되지 않아 업계 추정치를 기준점으로 사용. 통신은 설비투자에서 출발하고, 방산은 공급계약을 합산하는 방식으로 구분',
        ],
      }],
    },
    {
      label: 'QUESTION', title: '핵심 질문',
      parts: [{ kind: 'question', text: '통신사 설비투자와 공급망 재편은 RFHIC의 매출에 언제, 어떤 규모로 반영되는가' }],
    },
    {
      label: 'MODEL', title: '고객 경로별 매출 추정',
      parts: [
        {
          kind: 'exhibit',
          exhibit: {
            no: 1, title: '설비투자에서 부품 매출까지', source: 'SWIC W팀 RFHIC 보고서 19~21p',
            figure: {
              type: 'flow',
              steps: [
                { key: 'CAPEX', title: '통신사 설비투자', note: '기지국과 무관한 유선 투자 제외' },
                { key: 'RAN', title: '기지국 투자', note: 'Access Network · 5G RAN 비중' },
                { key: 'EQUIPMENT', title: '장비사 수주', note: '삼성전자 수주 비중' },
                { key: 'COMPONENT', title: 'RFHIC 매출', note: '장비 매출 대비 부품 비중' },
              ],
            },
            caption: 'Verizon향 매출은 CAPEX에서 Frontier 유선 투자를 제외하고 단계별 비중을 적용. 국내는 통신3사 CAPEX, 그 외 해외는 계약과 과거 실적을 기준으로 별도 추정',
          },
        },
        {
          kind: 'cards',
          items: [
            { key: 'SAMSUNG', title: '기존 고객 매출', body: '삼성전자 경유 매출을 Verizon · 그 외 해외 · 국내로 분리. 투자 규모와 5G 비중, 장비사 수주 비중, RFHIC 부품 비중을 연결' },
            { key: 'ERICSSON', title: 'NXP 대체 공급', body: '대체 물량 × 연중 반영 비율 × 동사 배분 비율 × ASP로 추정. 기존 재고 소진과 출하 시점을 별도로 계산' },
            { key: 'SPACEX', title: '신규 지상망 수요', body: '연간 구축 사이트 × 사이트당 트랜지스터 × 동사 배분 비율 × ASP로 추정. 장비사와 공급 계약이 정해지지 않은 가정 항목' },
            { key: 'OTHER', title: '기타 통신 매출', body: '고객별 추정 근거가 부족한 나머지 매출은 2021~2025년 평균 210억 원 유지' },
          ],
        },
      ],
    },
    {
      label: 'TIMING', title: '대체 공급의 매출 반영 시점',
      parts: [
        { kind: 'paragraph', text: 'NXP의 공급 종료를 곧바로 신규 매출로 연결하지 않고, 고객이 미리 확보한 재고와 Ericsson의 평균 재고 보유 기간을 반영해 <b>출하 시작 시점을 추정</b>' },
        {
          kind: 'exhibit',
          exhibit: {
            no: 2, title: '팀 모델의 공급 전환 일정', source: 'SWIC W팀 RFHIC 보고서 21p',
            figure: {
              type: 'flow',
              steps: [
                { key: '2027.09', title: 'NXP 최종 납품', note: '보고서 기준 공급 종료 일정' },
                { key: '2027.11E', title: '대체 공급 출하', note: '고객 재고 보유 기간 반영' },
                { key: '2028.01E', title: '기존 재고 소진', note: 'LTB 물량과 소비 속도로 추정' },
                { key: '2028E', title: '연간 매출 반영', note: 'Ericsson향 373억 원 추정' },
              ],
            },
            caption: '2027년에는 연중 반영 비율 16.3%를 적용해 62억 원으로 추정. 일정과 매출은 <b>실제 공급 계약이 확인되기 전의 모델 가정</b>',
          },
        },
      ],
    },
    {
      label: 'ESTIMATE', title: '통신 매출 구성 추정',
      parts: [{
        kind: 'exhibit',
        exhibit: {
          no: 3, title: '고객 다변화에 따른 통신 매출 추정', source: 'SWIC W팀 RFHIC 보고서 19 · 22p',
          figure: {
            type: 'stacked-bars', unit: '억 원', series: ['삼성전자 경유', 'Ericsson', 'SpaceX', '기타'],
            bars: [
              { label: '2026E', values: [451, 0, 0, 210] },
              { label: '2027E', values: [545, 62, 170, 210] },
              { label: '2028E', values: [661, 373, 166, 210] },
            ],
          },
          caption: '통신 매출을 2026E 661억 원에서 2028E 1,410억 원으로 추정. E는 팀 보고서의 추정치이며, Ericsson · SpaceX는 미계약 신규 매출 가정',
        },
      }],
    },
    {
      label: 'ASSUMPTIONS', title: '핵심 가정과 확인 항목',
      parts: [{
        kind: 'list',
        items: [
          'Ericsson향 대체 물량은 연 346만 개, 동사 배분 비율은 비중국 공급사 점유율을 기준으로 <b>11.3%</b> 적용',
          'SpaceX는 연간 8,000개 사이트와 사이트당 192개 트랜지스터를 가정. 기지국 장비사 선정과 실제 공급 계약 확인 필요',
          '환율은 2025년 연평균 1,422원/달러로 고정. 물량 · ASP · 공급 시작 시점이 바뀌면 추정 매출도 변동',
        ],
      }],
    },
    {
      label: 'TEAM CONCLUSION', title: '팀 보고서의 결론',
      parts: [{
        kind: 'outcome',
        headline: 'HOLD · 목표주가 66,400원',
        body: '2026.11.26 기준 팀 보고서의 DCF 결과. 기준주가 60,000원 대비 상승여력 10.7%. 성장 기대의 주가 반영과 계약 전 가정, LIG D&A 관련 리스크를 함께 고려해 HOLD 의견 제시.',
        pdf: '/reports/rfhic.pdf',
      }],
    },
  ],
};
