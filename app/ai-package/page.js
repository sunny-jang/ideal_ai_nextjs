import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: '기업·공공기관용 AI 구축 패키지: SaaS · 온프레미스 · 레거시 연동',
  description: '보안·내부망·책임·유지보수까지 포함한 기업/기관 전용 AI 패키지. SaaS 클라우드형, 온프레미스 내부망 구축형, 엔터프라이즈 레거시 연동형 3종과 데이터허브 애드온. 공공기관은 5,000만 원 이하 1인 견적 수의계약 가능.',
  path: '/ai-package',
  ogTitle: '기업·공공기관용 AI 구축 패키지 | Ideal AI',
  ogDescription: '단순 챗봇이 아닌, 내부망 보안·사내 데이터 연동·1년 유지보수까지 책임지는 AI 구축 패키지.',
})

const CONTACT_EMAIL = 'eunseon@ideal-tech.co.kr'
const CONTACT_TEL = '+821076529798'
const CONTACT_TEL_LABEL = '010-7652-9798'

function inquiryHref(planName) {
  const subject = planName ? `[AI 구축 패키지 문의] ${planName}` : '[AI 구축 패키지 문의] 도입 상담 / 견적 요청'
  const body = [
    '기관(회사)명:',
    '담당자 / 연락처:',
    `관심 패키지: ${planName ?? ''}`,
    '도입 목적 및 대상 문서(대략적인 분량):',
    '희망 일정 / 예산:',
  ].join('\n')
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const plans = [
  {
    key: 'saas',
    tier: 'Starter',
    name: 'SaaS 클라우드형',
    summary: '공개 문서 기반 고객·대국민 안내 챗봇을 서버 설치 없이 바로 시작합니다.',
    price: '290만 ~ 490만 원',
    priceUnit: '/ 연',
    priceNote: 'VAT 별도 · 연 단위 이용',
    features: [
      '공개 문서 기반 고객·대국민 안내용 RAG 챗봇',
      '별도 서버 설치 없이 전용 웹 URL 즉시 제공',
      '문서 임베딩 초기 세팅 포함',
      '1년 운영 · 문서 업데이트 포함',
    ],
    fit: '홈페이지 FAQ, 고객 문의·민원 안내, 공개 규정 검색',
    featured: false,
  },
  {
    key: 'onprem',
    tier: 'Recommended',
    name: '온프레미스 내부망 구축형',
    summary: '기관·사내 서버(폐쇄망)에 직접 설치해 내부 비공개 문서를 안전하게 학습합니다.',
    price: '990만 ~ 1,650만 원',
    priceUnit: '',
    priceNote: 'VAT 별도 · 1회 구축 · 서버·GPU 하드웨어 별도',
    features: [
      'Docker 기반 자체 서버 / 폐쇄망 직접 설치',
      '외부 데이터 유출 없는 보안 구조',
      '내부 비공개 문서·업무 매뉴얼 학습',
      '관리자 대시보드 + 부서/권한별 접근 제어',
      '1년 무상 하자보수',
    ],
    fit: '내부 규정·매뉴얼 검색, 업무 지원 AI, 보안 민감 기관',
    featured: true,
  },
  {
    key: 'enterprise',
    tier: 'Enterprise',
    name: '엔터프라이즈 레거시 연동형',
    summary: '기존 업무 시스템과 연결해 조회를 넘어 실제 업무를 처리하는 AI를 만듭니다.',
    price: '별도 협의',
    priceUnit: '',
    priceNote: '2,000만 원 ~ · VAT 별도',
    features: [
      '사내 ERP · 전자결재 · 기존 DB 연동',
      '업무 워크플로우 API 연동',
      '맞춤형 AI 에이전트 설계·구축',
      '업무 자동화 파이프라인 구축',
    ],
    fit: '결재·보고 자동화, 데이터 조회 에이전트, 다부서 통합',
    featured: false,
  },
]

const reasons = [
  {
    num: '01',
    title: '내부망 보안',
    generic: '일반 ChatGPT/Claude: 입력한 문서가 외부 서버로 전송',
    ours: '기관·사내 서버와 폐쇄망 안에서만 동작합니다. 문서와 질의 기록이 외부로 나가지 않습니다.',
  },
  {
    num: '02',
    title: '사내 데이터 연동',
    generic: '일반 ChatGPT/Claude: 매번 파일을 올리고, 권한 구분 없음',
    ours: '내부 문서·DB·업무 시스템과 연결하고, 부서·직급별로 볼 수 있는 정보를 나눕니다.',
  },
  {
    num: '03',
    title: '1년 유지보수 · 장애 책임',
    generic: '일반 ChatGPT/Claude: 장애·오답에 대한 책임 주체 없음',
    ours: '계약 주체가 명확합니다. 1년간 하자보수, 문서 업데이트, 장애 대응을 책임집니다.',
  },
]

const dataHub = {
  name: '데이터허브 구축',
  summary: 'ERP, 파일서버, 그룹웨어, 엑셀 등에 흩어진 사내 데이터를 한곳에 모으고 정리해, AI가 바로 검색·활용할 수 있는 기반을 만듭니다. 엔터프라이즈 레거시 연동형의 선행 단계로 권장합니다.',
  price: '1,290만 원 ~',
  priceNote: '연계 데이터 소스 3개 기준 · 소스 추가 시 별도 산정 · VAT 별도',
  features: [
    { title: '데이터 수집·연계', desc: 'ERP · DB · 파일서버 · 그룹웨어 문서를 주기적으로 수집하는 파이프라인' },
    { title: '정제·표준화', desc: '중복 제거, 형식 통일, 메타데이터·분류 체계 정리' },
    { title: 'AI 검색 인덱스', desc: '벡터 DB 구축으로 RAG 챗봇·AI 에이전트가 바로 사용하는 구조' },
    { title: '권한·이력 관리', desc: '부서별 접근 권한과 데이터 갱신 이력 관리' },
  ],
  pairs: '온프레미스 내부망 구축형 · 엔터프라이즈 레거시 연동형과 함께 도입 가능',
}

const audiences = [
  {
    key: 'enterprise',
    label: 'FOR ENTERPRISE',
    title: '기업 고객',
    desc: '사내 문서와 업무 시스템을 그대로 활용하면서, 데이터는 회사 밖으로 내보내지 않습니다.',
    points: [
      '작은 범위 PoC로 먼저 효과 확인 후 확대',
      '1회 구축 또는 연간 계약 중 선택',
      '계약서 · 세금계산서 발행, 표준 계약 절차',
      'ERP · 그룹웨어 · 사내 DB 연동까지 단계적 확장',
    ],
  },
  {
    key: 'public',
    label: 'FOR PUBLIC SECTOR',
    title: '공공기관',
    desc: '여성기업·창업기업 확인서를 보유해, 추정가격 5,000만 원 이하 사업은 1인 견적 수의계약으로 진행할 수 있습니다.',
    points: [
      '5,000만 원 이하 1인 견적 수의계약 가능',
      '견적서 · 사업자등록증 · 확인서 사본 등 계약 서류 준비 지원',
      '폐쇄망 · 내부망 설치로 보안 요건 대응',
      '검수 · 하자보수 등 계약 이행 책임 명확',
    ],
    footnote: '※ 수의계약 적용 여부와 한도는 발주 기관의 계약 기준 및 관련 규정에 따라 다를 수 있습니다.',
  },
]

const steps = [
  { title: '도입 상담', desc: '대상 문서, 사용자 수, 보안 요건을 확인하고 맞는 패키지를 제안합니다.' },
  { title: '견적 · 계약', desc: '견적서를 드리고, 기업은 계약서·세금계산서, 기관은 수의계약 서류까지 지원합니다.' },
  { title: '구축 · 학습', desc: '클라우드 또는 내부망에 설치하고, 문서 임베딩과 권한 설정을 진행합니다.' },
  { title: '검수 · 교육', desc: '실제 질문으로 답변 품질을 함께 검수하고, 관리자·사용자 교육을 진행합니다.' },
  { title: '운영 · 유지보수', desc: '1년간 하자보수, 문서 업데이트, 장애 대응을 책임집니다.' },
]

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

export default function AiPackagePage() {
  return (
    <main>
      {/* PAGE HERO */}
      <section className="page-hero pkg-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">AI PACKAGE FOR ENTERPRISE &amp; PUBLIC SECTOR</p>
          <h1>단순 챗봇이 아닌,<br /><span>기업·기관 전용 AI 패키지</span></h1>
          <p className="lead">
            보안, 내부망 설치, 운영 책임, 유지보수까지 포함했습니다.
            필요한 범위에 맞춰 세 가지 패키지 중 선택하세요.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#packages">패키지 비교 <span>→</span></a>
            <a className="btn btn-secondary" href={inquiryHref()}>도입 문의 / 견적 요청 <span>→</span></a>
          </div>
        </div>
        <div className="pkg-hero-badges" aria-label="대상별 강점">
          <div className="pkg-badge-card">
            <span className="pkg-badge-label">기업</span>
            <strong>사내 문서·ERP 연동,<br />외부 유출 없는 내부망 AI</strong>
            <span className="pkg-badge-sub">PoC부터 단계적 확장</span>
          </div>
          <div className="pkg-badge-card">
            <span className="pkg-badge-label">공공기관</span>
            <strong>5,000만 원 이하<br />1인 견적 수의계약 가능</strong>
            <span className="pkg-badge-sub">여성기업 · 창업기업 확인서 보유</span>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="inner-section" id="packages">
        <div className="section-header">
          <p className="eyebrow">PACKAGES</p>
          <h2>목적에 맞는 <span>3가지 구축 패키지</span></h2>
          <p>SaaS·온프레미스 패키지는 문서 임베딩 초기 세팅과 1년 운영 지원을 포함합니다. 금액은 문서 분량과 사용자 규모에 따라 범위 안에서 확정됩니다.</p>
        </div>

        <div className="pkg-grid" data-stagger="80">
          {plans.map(plan => (
            <article key={plan.key} className={`pkg-card${plan.featured ? ' featured' : ''}`}>
              {plan.featured && <span className="pkg-featured-badge">주력 · 추천</span>}
              <div className="pkg-tier">{plan.tier}</div>
              <h3>{plan.name}</h3>
              <p className="pkg-summary">{plan.summary}</p>

              <div className="pkg-price">
                <strong>{plan.price}</strong>
                {plan.priceUnit && <span className="pkg-price-unit">{plan.priceUnit}</span>}
              </div>
              <p className="pkg-price-note">{plan.priceNote}</p>

              <ul className="pkg-features">
                {plan.features.map(f => (
                  <li key={f}><CheckIcon />{f}</li>
                ))}
              </ul>

              <p className="pkg-fit"><span>추천 용도</span>{plan.fit}</p>

              <a className={`btn ${plan.featured ? 'btn-primary' : 'btn-secondary'} pkg-cta`} href={inquiryHref(plan.name)}>
                {plan.key === 'enterprise' ? '맞춤 견적 요청' : '이 패키지 문의'} <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* ADD-ON: DATA HUB */}
      <section className="inner-section pt-0" id="addon">
        <div className="pkg-addon">
          <div className="pkg-addon-head">
            <span className="pkg-addon-badge">ADD-ON</span>
            <h3>{dataHub.name}</h3>
            <p>{dataHub.summary}</p>
            <div className="pkg-price">
              <strong>{dataHub.price}</strong>
            </div>
            <p className="pkg-price-note">{dataHub.priceNote}</p>
            <p className="pkg-addon-pairs">{dataHub.pairs}</p>
            <a className="btn btn-secondary pkg-addon-cta" href={inquiryHref(`애드온 - ${dataHub.name}`)}>
              데이터허브 상담 요청 <span>→</span>
            </a>
          </div>
          <ul className="pkg-addon-features">
            {dataHub.features.map(f => (
              <li key={f.title}>
                <CheckIcon />
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY */}
      <section className="inner-section pt-0" id="why">
        <div className="tech-section">
          <div className="section-header">
            <p className="eyebrow">WHY BUILD-TYPE</p>
            <h2>왜 일반 ChatGPT·Claude 대신 <span>구축형 패키지</span>인가?</h2>
            <p>개인용 AI 서비스는 편리하지만, 기관과 기업의 문서·보안·책임 요건을 충족하기 어렵습니다.</p>
          </div>

          <div className="pkg-why-grid">
            {reasons.map(r => (
              <div key={r.num} className="pkg-why-card">
                <div className="ap-num">{r.num}</div>
                <h4>{r.title}</h4>
                <p className="pkg-why-generic">{r.generic}</p>
                <p className="pkg-why-ours">{r.ours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO ADOPT */}
      <section className="inner-section pt-0" id="adoption">
        <div className="section-header">
          <p className="eyebrow">HOW TO ADOPT</p>
          <h2>기업도 기관도, <span>도입 방식에 맞춰</span></h2>
          <p>같은 패키지라도 계약과 도입 방식은 다릅니다. 조직에 맞는 방식으로 진행합니다.</p>
        </div>

        <div className="pkg-audience-grid">
          {audiences.map(a => (
            <div key={a.key} className="pkg-audience-card">
              <div className="pkg-tier">{a.label}</div>
              <h3>{a.title}</h3>
              <p className="pkg-audience-desc">{a.desc}</p>
              <ul className="pkg-features">
                {a.points.map(pt => (
                  <li key={pt}><CheckIcon />{pt}</li>
                ))}
              </ul>
              {a.footnote && <p className="pkg-footnote">{a.footnote}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="inner-section pt-0" id="process">
        <div className="pkg-process-wrap">
          <div className="section-header">
            <p className="eyebrow">PROCESS</p>
            <h2>도입 <span>진행 절차</span></h2>
            <p>상담부터 운영까지 한 팀이 끝까지 맡습니다.</p>
          </div>
          <ol className="pkg-process">
            {steps.map((st, i) => (
              <li key={st.title}>
                <span className="pkg-step-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{st.title}</strong>
                  <p>{st.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="contact">
        <div>
          <p className="eyebrow">GET A QUOTE</p>
          <h3>우리 회사·기관에 맞는 패키지,<br />견적부터 받아보세요.</h3>
          <p className="pkg-cta-sub">
            이메일 <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · 전화 <a href={`tel:${CONTACT_TEL}`}>{CONTACT_TEL_LABEL}</a>
          </p>
        </div>
        <a href={inquiryHref()}>도입 문의 / 견적 요청 <span>→</span></a>
      </section>
    </main>
  )
}
