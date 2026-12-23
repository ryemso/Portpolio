const profile = {
  contacts: [
    { label: "GitHub", text: "github.com/ryemso", href: "https://github.com/ryemso" },
    { label: "LinkedIn", text: "linkedin.com/in/동현-김-898ba4348", href: "https://www.linkedin.com/in/%EB%8F%99%ED%98%84-%EA%B9%80-898ba4348" },
    { label: "Email", text: "qt0177@gmail.com", href: "mailto:qt0177@gmail.com" },
    { label: "The Liquidation of Penny", text: "Play Live Game", href: "https://ryemso.github.io/The-Liquidation-of-Penny/" }
  ],

  versions: {
    analyst: {
      label: "PRODUCT DATA ANALYST",
      title: "사용자 행동 데이터를 구조화하고, 지표로 서비스 문제를 찾는 데이터 분석가",
      desc: "실제 서비스 로그를 MongoDB·Python으로 분석하고, Amplitude의 Retention/Cohort와 추천 노출 지표를 통해 제품·운영 의사결정을 지원했습니다.",
      theme: "analyst",
      lang: "ko",
      heroStack: ["SQL", "Python", "MongoDB", "Amplitude", "Tableau"]
    },
    strategy: {
      label: "BUSINESS / GROWTH ANALYTICS",
      title: "고객·운영 데이터를 실행 우선순위로 연결하는 분석가",
      desc: "사용자 행동, 수요·공급, 전환과 운영 지표를 비교해 비즈니스 문제를 구조화하고 다음 Action을 제안합니다.",
      theme: "strategy",
      lang: "ko",
      heroStack: ["SQL", "Python", "Tableau", "GA4", "Amplitude"]
    },
    lotte: {
  "label": "LOTTE HOTEL · DX / IT PLANNING",
  "title": "호텔 운영의 요구를 이해하고, IT 프로젝트의 기획부터 안정화까지 연결하는 DX 기획자",
  "desc": "롯데호텔 I'M전형 DX 직무에 맞춰 서비스 운영 데이터 분석, IT 프로젝트 기획·실행, 이슈 관리와 검증, 의사결정 보고 경험을 연결했습니다. 호텔 IT 거버넌스·투자비·클라우드 운영·신규 호텔 오픈은 입사 후 적용할 과제로 구분합니다.",
  "theme": "lotte",
  "lang": "ko",
  "heroStack": [
    "IT Project Planning",
    "KPI & Risk",
    "IT Governance",
    "Business Case",
    "Cloud / TCO (학습·기획 관점)"
  ]
}
  },

  mainProjects: {
    analyst: {
      eyebrow: "DARE · DATA ANALYSIS INTERNSHIP",
      title: "실제 서비스 사용자 행동 로그 분석",
      intro: "MongoDB의 사용자·방문·노출·추천·결제·초대 로그를 직접 확인해 분석 기준을 정의하고, 잘못된 데이터 원천을 검증·수정하며 서비스 지표를 산출했습니다.",
      resultLabel: "ANALYTICAL OUTPUT",
      resultValue: "Validated Metrics · Exposure & Coverage Diagnosis",
      tags: ["MongoDB Aggregation", "Python", "Amplitude", "Product Metrics", "Data Validation"],
      href: "https://github.com/ryemso/Ryemso/blob/main/case-studies/product-analytics-internship/README.md",
      linkLabel: "View Case Study",
      flow: [
        ["01 · Define", "여러 활동 로그를 비교해 기간·이벤트·Unique User 기준을 먼저 고정했습니다."],
        ["02 · Validate", "운영 화면과 맞지 않는 지표를 발견하고 원천 데이터의 의미와 필드를 다시 검증했습니다."],
        ["03 · Measure", "Active, 프로필 완성도, 초대, 결제·재결제, Like/Chat Request 등 사용자 단위 지표를 정의했습니다."],
        ["04 · Diagnose", "추천 노출 편중과 후보군 커버리지를 사용자 단위로 분석해 서비스 이슈를 점검했습니다."],
        ["05 · Operate", "Amplitude UI 집계와 맞지 않는 지표는 MongoDB→Python 기반 별도 리포팅 구조를 검토했습니다."]
      ]
    },
    strategy: {
      eyebrow: "OLIST · BUSINESS ANALYTICS",
      title: "데이터 구조 검증에서 Seller·Retention·Delivery 전략까지",
      intro: "주문·결제·고객·상품·리뷰·판매자 데이터를 결합하면서 분석 단위와 join 중복을 먼저 검증하고, Seller 확보·고객 유지·배송 경험이라는 세 가지 비즈니스 질문으로 확장했습니다.",
      resultLabel: "OUTPUT",
      resultValue: "Data Validation → Business Insight",
      tags: ["Python", "Pandas", "Tableau", "E-commerce", "Statistics"],
      links: [
        ["Repository", "https://github.com/ryemso/olist-ecommerce-analytics"],
        ["Notebook", "https://github.com/ryemso/olist-ecommerce-analytics/blob/main/notebooks/01_olist_analysis.ipynb"],
        ["Pipeline", "https://github.com/ryemso/olist-ecommerce-analytics/blob/main/src/preprocessing.py"]
      ],
      flow: [
        ["01 · Problem", "Marketplace 성장 관점에서 Seller 확보, 고객 유지, 배송 운영 문제를 각각 정의했습니다."],
        ["02 · Validate", "order item과 payment의 다중 행 때문에 생길 수 있는 n:n merge 증식을 확인하고 분석 단위를 다시 정리했습니다."],
        ["03 · Seller", "카테고리 주문 비중, Seller-주문 관계, 경쟁도와 성장 카테고리를 비교해 모집 후보를 탐색했습니다."],
        ["04 · Customer", "재구매 흐름과 Review Score를 비교하고 배송기간과 만족도의 관계를 검토했습니다."],
        ["05 · Action", "상위 10개 카테고리의 주문 비중 약 65%, 재구매 고객 약 1.6%, 배송기간과 리뷰의 상관계수 -0.22를 바탕으로 Seller 모집·고객 유지·배송 점검 과제를 제안했습니다."]
      ]
    },
    advanced: {
      eyebrow: "DARE · DATA ANALYSIS INTERNSHIP",
      title: "Product Analytics with Real User Behavior Logs",
      intro: "Inspected MongoDB collections, defined metric logic, validated data sources, and analyzed activity, referrals, recommendation exposure, payments, and retention/cohort behavior.",
      resultLabel: "ANALYTICAL OUTPUT",
      resultValue: "Validated Metrics · Exposure & Coverage Diagnosis",
      tags: ["MongoDB Aggregation", "Python", "Amplitude", "Product Metrics", "Data Validation"],
      href: "https://github.com/ryemso/Ryemso/blob/main/case-studies/product-analytics-internship/README.md",
      linkLabel: "View Case Study",
      flow: [
        ["01 · Define", "Compared activity logs and fixed a consistent period, event, and unique-user basis."],
        ["02 · Validate", "Detected an implausible metric and rechecked the source semantics against operational context."],
        ["03 · Measure", "Defined profile, referral, payment, and recommendation metrics at the user level."],
        ["04 · Diagnose", "Reviewed exposure concentration and candidate-pool coverage without exposing internal operational figures."],
        ["05 · Operate", "Reviewed a MongoDB-to-Python reporting workflow for metrics that did not map cleanly to dashboard aggregation."]
      ]
    },
    lotte: {
  "eyebrow": "LOTTE HOTEL · DX / IT PLANNING",
  "title": "IT 프로젝트를 요구 정의부터 검증·인수인계까지 구조화",
  "intro": "개인 프로젝트 My Little Office에서 목표를 작업 단위로 분해하고 실행 상태·승인·오류·복구를 설계했습니다. 선박 식별 공모전에서는 일정 내 성능 개선과 실험 기록을 관리했고, DARE에서는 현업 지표와 데이터 원천을 검증했습니다. 이 경험을 호텔 IT 프로젝트 기획과 관리의 기반으로 제시합니다.",
  "resultLabel": "PROJECT MANAGEMENT APPROACH",
  "resultValue": "Define → Plan → Execute → Validate → Handover",
  "tags": [
    "Scope & Milestone",
    "KPI",
    "Risk & Issue",
    "Documentation",
    "Approval"
  ],
  "links": [
    [
      "Workflow 설계",
      "https://github.com/ryemso/my_little_office/blob/main/docs/EXECUTION.md"
    ],
    [
      "선박 식별 Case Study",
      "https://github.com/ryemso/Ryemso/blob/main/case-studies/port-vessel-matching/README.md"
    ],
    [
      "DARE Case Study",
      "https://github.com/ryemso/Ryemso/blob/main/case-studies/product-analytics-internship/README.md"
    ]
  ],
  "flow": [
    [
      "01 · Define",
      "DARE에서 분석 요청에 필요한 데이터 원천과 지표 정의를 검증하며 요구사항을 구체화했습니다."
    ],
    [
      "02 · Plan",
      "My Little Office에서 목표를 최대 6개 업무로 분해하고 순차 실행과 결과 전달 구조를 설계했습니다. 호텔 DX에서는 범위·산출물·일정·담당자 기준으로 확장하고 싶습니다."
    ],
    [
      "03 · Execute",
      "선박 식별에서 가설별 실험을 진행하고 성능과 실행 시간을 비교해 우선순위를 조정했습니다."
    ],
    [
      "04 · Validate",
      "승인·충돌 검사·백업 및 모델 검증 기준을 적용했습니다. 호텔 시스템 도입에서는 UAT·보안·운영 인수 기준으로 연결하겠습니다."
    ],
    [
      "05 · Handover",
      "실험 결과와 실패 기록, 실행 방법을 문서화했습니다. 신규 호텔 오픈에서는 파트너사 일정과 인수인계 체크리스트 관리로 확장하고 싶습니다."
    ]
  ]
}
  },

  dareEvidence: {
    ko: {
      metrics: [
        { label: "Active User", value: "DEFINE", note: "기간·이벤트·Unique 기준 고정" },
        { label: "Metric Source", value: "VALIDATE", note: "비정상 값은 원천까지 재검증" },
        { label: "Referral / Payment", value: "MEASURE", note: "사용자 단위 분자·분모 정의" },
        { label: "Recommendation", value: "DIAGNOSE", note: "노출 편중·후보군 커버리지 점검" }
      ],
      validation: {
        eyebrow: "DATA VALIDATION",
        title: "원천 데이터 재검증으로 지표 오류 수정",
        before: "Wrong source",
        after: "Verified source",
        unit: "",
        text: "운영 화면과 불일치한 지표의 로그 의미와 프로필 필드를 추적하고 적합한 원천으로 교체해 재계산했습니다. 이후 분석에 사용할 지표의 기준을 정리했습니다."
      },
      referral: {
        eyebrow: "PRODUCT METRIC",
        title: "분자·분모부터 다시 정의",
        text: "초대·결제·활성 지표는 이벤트 건수가 아니라 Unique User와 기간 기준을 먼저 고정했습니다. 동일한 이름의 지표라도 분석 목적에 따라 분모가 달라질 수 있어 정의를 문서화했습니다."
      },
      recommendation: {
        eyebrow: "RECOMMENDATION ANALYTICS",
        title: "노출 편중과 추천 커버리지 점검",
        stats: [
          { value: "Exposure", label: "사용자 단위 노출 집계" },
          { value: "Coverage", label: "후보군 소진·커버리지" },
          { value: "Pattern", label: "특성과 노출의 관계" }
        ],
        text: "추천 로그를 피노출 사용자 단위로 재구성하고, 특정 사용자군에 노출이 집중되는지와 실제 가용 후보군이 충분한지를 함께 점검했습니다. 공개 포트폴리오에는 내부 운영 수치를 노출하지 않습니다."
      },
      query: {
        eyebrow: "MONGODB / DATA WORK",
        title: "실제로 사용한 데이터 작업",
        items: [
          ["Source Discovery", "필요한 식별자가 없는 데이터 원천을 그대로 쓰지 않고 결제·행동 분석에 적합한 원천을 다시 찾았습니다."],
          ["Join & Aggregation", "$lookup, $group, $match, $project, $map, $dateTrunc, $unwind를 활용해 사용자 단위 분석 데이터를 구성했습니다."],
          ["User-level Metrics", "활성, 결제·재결제, 초대, 추천 반응처럼 중복 이벤트의 영향을 받는 지표를 Unique User 기준으로 계산했습니다."],
          ["Dashboard / Reporting", "제품 분석 도구의 기본 aggregation과 정의가 맞지 않는 지표는 MongoDB→Python/Pandas 계산 구조를 검토했습니다."]
        ]
      },
      amplitude: {
        eyebrow: "AMPLITUDE",
        title: "Retention / Cohort는 제품 분석 도구에서 검토",
        text: "Amplitude의 Cohort, Rolling Window, Segmentation을 사용해 재방문과 사용자군 행동을 확인했습니다. UI 집계가 원하는 정의와 맞지 않을 때는 raw log 계산과 비교했습니다."
      }
    },
    en: {
      metrics: [
        { label: "Active User", value: "DEFINE", note: "Fix period, event, and unique-user basis" },
        { label: "Metric Source", value: "VALIDATE", note: "Trace implausible values back to source" },
        { label: "Referral / Payment", value: "MEASURE", note: "Define numerator and denominator" },
        { label: "Recommendation", value: "DIAGNOSE", note: "Inspect concentration and coverage" }
      ],
      validation: {
        eyebrow: "DATA VALIDATION",
        title: "I did not keep an implausible metric just because the query ran.",
        before: "Wrong source",
        after: "Verified source",
        unit: "",
        text: "When a metric did not match operational context, I rechecked the meaning of the source logs and profile fields, corrected the source, and recalculated instead of rationalizing the number."
      },
      referral: {
        eyebrow: "PRODUCT METRIC",
        title: "Define the numerator and denominator first",
        text: "For referral, payment, and activity metrics, I fixed the time window and unique-user basis before calculating rates. The metric definition was documented because the denominator can change with the analytical purpose."
      },
      recommendation: {
        eyebrow: "RECOMMENDATION ANALYTICS",
        title: "Exposure Concentration & Recommendation Coverage",
        stats: [
          { value: "Exposure", label: "user-level aggregation" },
          { value: "Coverage", label: "candidate-pool runway" },
          { value: "Pattern", label: "attribute vs. exposure" }
        ],
        text: "Reconstructed recommendation logs around exposed users and inspected concentration, candidate-pool coverage, and descriptive exposure patterns. Internal operational figures are intentionally omitted from the public portfolio."
      },
      query: {
        eyebrow: "MONGODB / DATA WORK",
        title: "What I actually did with the data",
        items: [
          ["Source Discovery", "When a source lacked the identifiers needed for analysis, I traced the appropriate payment or behavior source instead of forcing the join."],
          ["Join & Aggregation", "Used $lookup, $group, $match, $project, $map, $dateTrunc, and $unwind to build user-level analytical datasets."],
          ["User-level Metrics", "Calculated activity, payment, repeat-payment, referral, and recommendation-response metrics on a unique-user basis."],
          ["Dashboard / Reporting", "Reviewed MongoDB-to-Python/Pandas calculations for metrics that did not map cleanly to product-analytics UI aggregation."]
        ]
      },
      amplitude: {
        eyebrow: "AMPLITUDE",
        title: "Retention and cohort analysis in a product analytics tool",
        text: "Used cohort, rolling-window, and segmentation views to inspect revisit behavior, and compared them with raw-log calculations when the UI aggregation did not match the intended definition."
      }
    }
  },

  skills: {
    analyst: [
      { name: "SQL", detail: "WITH RECURSIVE · JOIN · UNION ALL", evidence: "프로그래머스 Lv.4 특정 세대의 대장균 찾기 — 부모·자식 관계의 계층 탐색" },
      { name: "MongoDB", detail: "Aggregation Pipeline · $lookup · $group · $dateTrunc", evidence: "실제 서비스 행동·결제·추천 로그 분석" },
      { name: "Product Analytics", detail: "Amplitude · Retention · Cohort · AARRR", evidence: "재방문·사용자군·서비스 지표 분석" },
      { name: "Python", detail: "Pandas · Scikit-learn · 분석 자동화", evidence: "전처리·리포팅·고급 분석" },
      { name: "BI", detail: "Tableau · Excel · GA4", evidence: "시각화·보고서·마케팅/제품 분석" },
      { name: "Advanced Analysis", detail: "Classification · Forecasting · ML/DL", evidence: "필요할 때 확장 가능한 보조 분석 역량" }
    ],
    strategy: [
      { name: "SQL", detail: "WITH RECURSIVE · JOIN · UNION ALL", evidence: "프로그래머스 Lv.4 계층형 데이터 탐색 학습 기록" },
      { name: "Business Analytics", detail: "Demand · Conversion · Segmentation", evidence: "수요·운영·고객 문제 분석" },
      { name: "Python", detail: "Pandas · Scikit-learn", evidence: "정량 검증과 자동화" },
      { name: "BI", detail: "Tableau · Excel · GA4", evidence: "의사결정용 시각화와 보고" },
      { name: "Product Data", detail: "MongoDB · Amplitude", evidence: "사용자 행동 로그와 Retention/Cohort" },
      { name: "Advanced Analysis", detail: "Classification · Forecasting", evidence: "리스크·수요 예측 검증" }
    ],
    advanced: [
      { name: "SQL", detail: "WITH RECURSIVE · JOIN · UNION ALL", evidence: "Programmers Level 4: recursive traversal of parent-child records" },
      { name: "MongoDB", detail: "Aggregation Pipeline · $lookup · $group · $dateTrunc", evidence: "Real service behavior, payment, and recommendation logs" },
      { name: "Product Analytics", detail: "Amplitude · Retention · Cohort · AARRR", evidence: "Revisit, segmentation, and product metrics" },
      { name: "Python", detail: "Pandas · Scikit-learn · Automation", evidence: "Preprocessing, reporting, advanced analysis" },
      { name: "BI", detail: "Tableau · Excel · GA4", evidence: "Visualization and reporting" },
      { name: "Advanced Analysis", detail: "Classification · Forecasting · ML/DL", evidence: "Supporting analytical capability" }
    ],
    lotte: [
  {
    "name": "IT 프로젝트 기획·관리",
    "detail": "Scope · Work Breakdown · Milestone · KPI",
    "evidence": "My Little Office 업무 분해·상태 관리 및 선박 실험 우선순위·결과 기록. 개인 프로젝트 기반 경험."
  },
  {
    "name": "IT 거버넌스",
    "detail": "Approval · Validation · Access · Change Control",
    "evidence": "작업 사본·승인·충돌 검사·백업 설계 및 데이터 검증 기준 정의. 기업 IT 규정 수립은 학습·적용 과제."
  },
  {
    "name": "기획 보고서",
    "detail": "Business Question · Evidence · Decision",
    "evidence": "DARE 지표 정의 및 검증, Olist 팀 분석·대시보드, 잘큼 보고 업무."
  },
  {
    "name": "투자비·예산 이해",
    "detail": "Business Case · CAPEX/OPEX · TCO (기획 관점)",
    "evidence": "경영학 부전공과 분석 경험을 바탕으로 도입 비용·운영비·효과 비교를 학습할 계획. IT 예산 집행 실적 없음."
  },
  {
    "name": "클라우드·인프라",
    "detail": "Supabase · GitHub Pages · CI/CD",
    "evidence": "개인 도구의 데이터 저장·웹 배포 구조 활용. 기업 Public/Private Cloud 운영·비용 최적화는 경험과 구분."
  },
  {
    "name": "호텔 운영·협업",
    "detail": "Service Workflow · Stakeholder · Pre-opening",
    "evidence": "서비스 로그 분석과 현장 민원·운영 지원 경험. 호텔 시스템 및 파트너사 일정 관리 경험은 입사 후 배양."
  }
]
  },

  internships: {
    ko: [
      {
        company: "동 주민센터",
        role: "청년인턴 · 사회복지 행정 및 현장 운영 지원",
        period: "2026.10.01 — 2026.12.11",
        points: ["민원 응대 보조, 마음곳간 반찬 전달 및 물자 정리 등 지역 주민 대상 복지 업무를 지원했습니다."],
        tags: ["Field Operations", "Resident Services", "Communication"]
      },
      {
        company: "데어",
        role: "데이터 분석 인턴",
        period: "2025.09 — 2025.09",
        points: [
          "MongoDB 컬렉션 구조를 직접 검증하고 사용자 행동·결제·초대·추천 로그 기반 지표를 산출했습니다.",
          "잘못된 데이터 원천과 지표 정의를 재검증하고 Active·친구 초대율·추천 노출·Runway 등 서비스 지표를 정리했습니다.",
          "Amplitude에서 Retention·Cohort를 확인하고, 상시 대시보드가 어려운 지표는 Python 자동 리포트 구조를 검토했습니다."
        ],
        tags: ["MongoDB", "Product Analytics", "Amplitude", "Python"]
      },
      {
        company: "잘큼",
        role: "데이터 분석 인턴",
        period: "2024.09 — 2024.11",
        points: [
          "지점별 구매 데이터를 전처리하고 수요 집중일 분석을 지원했습니다.",
          "분석 보고서 자동화와 인구통계 기반 지역 수요 조사를 수행했습니다."
        ],
        tags: ["Data Preprocessing", "Reporting", "Demand Analysis"]
      }
    ],
    en: [
      {
        company: "Local Community Service Center",
        role: "Youth Intern · Social Welfare Administration Support",
        period: "Oct 1, 2026 — Dec 11, 2026",
        points: ["Assisted with resident inquiries, meal-side-dish delivery through the local community welfare program, and supply organization."],
        tags: ["Field Operations", "Resident Services", "Communication"]
      },
      {
        company: "DARE",
        role: "Data Analysis Intern",
        period: "Sep 2025 — Sep 2025",
        points: [
          "Inspected MongoDB collection structures and calculated product metrics from behavior, payment, referral, and recommendation logs.",
          "Revalidated incorrect data sources and metric definitions and analyzed active users, referral rate, recommendation exposure, and runway.",
          "Reviewed retention/cohort behavior in Amplitude and explored Python-based automated reporting for custom metrics."
        ],
        tags: ["MongoDB", "Product Analytics", "Amplitude", "Python"]
      },
      {
        company: "Jalkum",
        role: "Data Analysis Intern",
        period: "Sep 2024 — Nov 2024",
        points: [
          "Preprocessed branch-level purchase data and supported peak-demand analysis.",
          "Automated analysis reports and conducted regional demand research using demographic data."
        ],
        tags: ["Data Preprocessing", "Reporting", "Demand Analysis"]
      }
    ]
  },

  projects: [
    {
      koTitle: "Olist E-commerce Analytics",
      enTitle: "Olist E-commerce Analytics",
      koDesc: "주문·결제·고객·상품·리뷰 데이터를 결합하며 n:n join 중복을 검증하고, Seller 확보·고객 유지·배송 경험을 분석했습니다.",
      enDesc: "Validated n:n join duplication across order and payment data, then analyzed seller acquisition, customer retention, and delivery experience.",
      resultKo: "Data Validation → Business Insight",
      resultEn: "Data Validation → Business Insight",
      tags: ["Python", "Pandas", "Tableau", "E-commerce"],
      links: [
        ["Repository", "https://github.com/ryemso/olist-ecommerce-analytics"],
        ["Notebook", "https://github.com/ryemso/olist-ecommerce-analytics/blob/main/notebooks/01_olist_analysis.ipynb"],
        ["Pipeline", "https://github.com/ryemso/olist-ecommerce-analytics/blob/main/src/preprocessing.py"]
      ],
      lotte: true
    },
    {
      koTitle: "Port Problem Solving · 선박 식별 AI",
      period: "2026.10.12 — 2026.11.03",
      enTitle: "Port Problem Solving · Vessel Entity Matching",
      koDesc: "표기가 다른 항만 기록을 표준 선박 ID에 연결하는 entity matching 공모전 프로젝트입니다. 문자열·발음·메타데이터·E5 임베딩과 후보 재순위를 결합하고, 원본 그룹 분리와 행 독립 검증을 유지했습니다.",
      enDesc: "Matched noisy multilingual port records to canonical vessel IDs using string, phonetic, metadata, E5 embedding, and candidate reranking with leakage-aware validation.",
      resultKo: "DACON Public 0.8011 → 0.9357",
      resultEn: "DACON Public 0.8011 → 0.9357",
      tags: ["Python", "Entity Matching", "E5", "LightGBM", "CatBoost", "Ranking"],
      href: "https://github.com/ryemso/Ryemso/blob/main/case-studies/port-vessel-matching/README.md",
      linkLabel: "Case Study"
    },
    {
      koTitle: "50세 이상 인지장애 경험 여부 예측",
      enTitle: "Cognitive Impairment Experience Prediction",
      koDesc: "False Negative 비용을 고려해 Recall 중심으로 모델을 비교하고 임계값 조정으로 탐지 성능을 개선했습니다.",
      enDesc: "Prioritized recall because of false-negative cost and improved detection through model comparison and threshold adjustment.",
      resultKo: "Recall 0.72 → 0.78",
      resultEn: "Recall 0.72 → 0.78",
      tags: ["Python", "Classification", "Threshold"],
      href: "https://github.com/ryemso/cognitive-impairment-prediction",
      linkLabel: "GitHub",
      lotte: true
    },
    {
      koTitle: "열수요 예측",
      enTitle: "Heat Demand Forecasting",
      koDesc: "기상 데이터와 열수요를 결합해 시계열 모델을 비교하고 예측 성능을 개선했습니다.",
      enDesc: "Combined weather and heat-demand data and compared time-series models.",
      resultKo: "검증 RMSE 17.2",
      resultEn: "Validation RMSE 17.2",
      tags: ["Python", "LSTM", "Time Series"],
      href: "https://github.com/ryemso/heat-demand-forecasting",
      linkLabel: "GitHub"
    },
    {
      koTitle: "한우 등급 예측",
      period: "2026.06 — 2026.06.26",
      enTitle: "Hanwoo Grade Prediction",
      koDesc: "개체·혈통·농장/지역·기상 데이터를 결합해 16개 최종 등급을 예측했습니다. train에만 존재하는 도축 후 판정 변수의 누수 가능성을 제거하고 CatBoost·XGBoost 확률 앙상블로 재설계했습니다.",
      enDesc: "Predicted 16 final Hanwoo grades from individual, pedigree, farm/region, and weather data, removing train-only post-slaughter leakage risks and using a CatBoost/XGBoost probability ensemble.",
      resultKo: "Public Macro-F1 0.219",
      resultEn: "Public Macro-F1 0.219",
      tags: ["Python", "CatBoost", "XGBoost", "Feature Engineering", "Multi-class"],
      href: "https://github.com/ryemso/hanwoo-grade-prediction",
      linkLabel: "GitHub",
      lotte: true
    },
    {
      koTitle: "LendingClub Credit Risk Modeling",
      enTitle: "LendingClub Credit Risk Modeling",
      koDesc: "불균형 대출 분류 실험을 다시 검토해 초기 target leakage를 명시적으로 분리하고, train-only scaling·SMOTE·모델 비교 흐름으로 공개 코드를 재구성했습니다.",
      enDesc: "Revisited imbalanced credit-risk experiments, documented the initial target leakage, and rebuilt a reviewable train-only scaling, SMOTE, and model-comparison workflow.",
      resultKo: "Leakage-aware · Imbalanced Classification",
      resultEn: "Leakage-aware · Imbalanced Classification",
      tags: ["Python", "Imbalanced-learn", "XGBoost", "LightGBM"],
      links: [
        ["Repository", "https://github.com/ryemso/lendingclub-credit-risk"],
        ["Notebook", "https://github.com/ryemso/lendingclub-credit-risk/blob/main/notebooks/01_lendingclub_leakage_aware_experiments.ipynb"],
        ["Pipeline", "https://github.com/ryemso/lendingclub-credit-risk/blob/main/src/modeling_pipeline.py"]
      ]
    },
    {
      koTitle: "The Liquidation of Penny",
      enTitle: "The Liquidation of Penny",
      koDesc: "금융·시장 개념을 전투·탐험·보상 시스템으로 구현한 웹 액션 로그라이트입니다. 현재 6장 29개 방까지 확장했고, 이벤트 로깅·run 단위 분석·자동 회귀 테스트를 함께 운영합니다.",
      enDesc: "Built a browser action roguelite that translates finance concepts into combat, exploration, and rewards; it now spans 29 rooms across six chapters with event logging, run-level analytics, and automated regression tests.",
      resultKo: "Playable Web Prototype + Analytics",
      resultEn: "Playable Web Prototype + Analytics",
      tags: ["JavaScript", "Game Systems", "Event Logging", "Analytics"],
      links: [
        ["Repository", "https://github.com/ryemso/The-Liquidation-of-Penny"],
        ["Play", "https://ryemso.github.io/The-Liquidation-of-Penny/"]
      ],
      lotte: true
    }
  ],

  training: {
    ko: [
      ["스파르타코딩", "내일배움캠프 데이터 6기", "2025.02 — 2025.07", "Python · SQL · Tableau · ML/DL"],
      ["패스트캠프", "데이터 분석 및 마케팅", "2023.08 — 2023.11", "Amplitude · GA4 · AARRR · A/B Test"],
      ["코드잇", "대학생 코딩캠프 3기", "2021.03.15 — 2021.04.13", "코딩 교육 및 활동 과정 수료"]
    ],
    en: [
      ["Sparta Coding Club", "Data Cohort 6", "Feb 2025 — Jul 2025", "Python · SQL · Tableau · ML/DL"],
      ["Fastcampus", "Data Analysis & Marketing", "Aug 2023 — Nov 2023", "Amplitude · GA4 · AARRR · A/B Test"],
      ["Codeit", "University Coding Camp Cohort 3", "Mar 15 2021 — Apr 13 2021", "Completed coding education and activity program"]
    ]
  }
};

function currentVersion() {
  const params = new URLSearchParams(location.search);
  const requested = params.get("ver");
  return profile.versions[requested] ? requested : "analyst";
}

function setVersionInUrl(key) {
  const url = new URL(location.href);
  url.searchParams.set("ver", key);
  history.replaceState({}, "", url);
}

function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}

function sourceLinksMarkup(data, extraClass = "") {
  const links = data.links || (data.href ? [[data.linkLabel || "View Source", data.href]] : []);
  if (!links.length) return "";
  return links.map(([label, href]) =>
    `<a class="project-source-link ${extraClass}" href="${href}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
  ).join("");
}

function renderVersionTabs(activeKey) {
  const tabs = document.getElementById("versionTabs");
  if (!tabs) return;
  tabs.innerHTML = "";
  Object.entries(profile.versions).forEach(([key, ver]) => {
    if (key === "lotte" && activeKey !== "lotte") return;
    const btn = el("button", `version-tab ${key === activeKey ? "active" : ""}`, ver.label);
    btn.addEventListener("click", () => {
      setVersionInUrl(key);
      render(key);
    });
    tabs.appendChild(btn);
  });
}

function renderHero(key) {
  const ver = profile.versions[key];
  document.getElementById("heroEyebrow").textContent = ver.label;
  document.getElementById("heroTitle").textContent = ver.title;
  document.getElementById("heroDesc").textContent = ver.desc;
  document.getElementById("versionLabel").textContent = ver.lang === "en" ? "Version" : "버전 선택";

  const stack = document.getElementById("heroCoreStack");
  stack.innerHTML = ver.heroStack.map(item => `<span>${item}</span>`).join("");

  document.getElementById("mainProjectBtn").textContent = ver.lang === "en" ? "View Main Case" : "메인 분석 보기";
  document.getElementById("contactBtn").textContent = ver.lang === "en" ? "View Contact" : "연락처 보기";
}

function renderMainProject(key) {
  const data = profile.mainProjects[key];
  document.getElementById("mainProjectType").textContent = data.eyebrow;
  document.getElementById("mainProjectName").textContent = data.title;
  document.getElementById("mainProjectIntro").textContent = data.intro;
  document.getElementById("mainResultLabel").textContent = data.resultLabel;
  document.getElementById("mainResultValue").textContent = data.resultValue;
  const mainSourceLinks = sourceLinksMarkup(data);
  document.getElementById("mainProjectTags").innerHTML =
    (data.period ? `<span class="meta-chip">${data.period}</span>` : "") + data.tags.map(t => `<span class="meta-chip">${t}</span>`).join("") + mainSourceLinks;

  const flow = document.getElementById("mainFlow");
  flow.innerHTML = "";
  data.flow.forEach(([title, desc]) => {
    const item = el("article", "flow-item");
    item.innerHTML = `<h4>${title}</h4><p>${desc}</p>`;
    flow.appendChild(item);
  });
}

function barsMarkup(values) {
  return values.map(([label, value]) => `
    <div class="mini-bar-item">
      <div class="mini-bar-value">${value}%</div>
      <div class="mini-bar-track"><div class="mini-bar-fill" style="height:${Math.max(12, value / 30 * 100)}%"></div></div>
      <div class="mini-bar-label">${label}</div>
    </div>
  `).join("");
}

function renderDareEvidence(lang) {
  const data = profile.dareEvidence[lang];
  const wrap = document.getElementById("caseEvidence");

  const metrics = data.metrics.map(m => `
    <div class="metric-tile">
      <strong>${m.value}</strong>
      <span>${m.label}</span>
      <small>${m.note}</small>
    </div>`).join("");

  const recStats = data.recommendation.stats.map(s => `
    <div class="stat-block"><strong>${s.value}</strong><span>${s.label}</span></div>
  `).join("");

  const queryItems = data.query.items.map(([title, desc]) => `
    <div class="work-item"><strong>${title}</strong><p>${desc}</p></div>
  `).join("");

  wrap.innerHTML = `
    <div class="metric-strip">${metrics}</div>

    <div class="case-grid two-col">
      <article class="case-card validation-card">
        <div class="mini-label">${data.validation.eyebrow}</div>
        <h3>${data.validation.title}</h3>
        <div class="validation-number">
          <span class="before">${data.validation.before}</span>
          <span class="arrow">→</span>
          <span class="after">${data.validation.after}</span>
        </div>
        <p>${data.validation.text}</p>
      </article>

      <article class="case-card">
        <div class="mini-label">${data.referral.eyebrow}</div>
        <h3>${data.referral.title}</h3>
        <p>${data.referral.text}</p>
        <div class="amplitude-tags">
          <span>Unique User</span><span>Period</span><span>Numerator</span><span>Denominator</span>
        </div>
      </article>
    </div>

    <div class="case-grid two-col">
      <article class="case-card">
        <div class="mini-label">${data.recommendation.eyebrow}</div>
        <h3>${data.recommendation.title}</h3>
        <div class="stat-row">${recStats}</div>
        <p>${data.recommendation.text}</p>
      </article>

      <article class="case-card">
        <div class="mini-label">${data.amplitude.eyebrow}</div>
        <h3>${data.amplitude.title}</h3>
        <p>${data.amplitude.text}</p>
        <div class="amplitude-tags">
          <span>Retention</span><span>Cohort</span><span>Rolling Window</span><span>Segmentation</span>
        </div>
      </article>
    </div>

    <article class="case-card work-card">
      <div class="mini-label">${data.query.eyebrow}</div>
      <h3>${data.query.title}</h3>
      <div class="work-grid">${queryItems}</div>
    </article>
  `;
}

function renderStrategyEvidence() {
  const wrap = document.getElementById("caseEvidence");
  wrap.innerHTML = `
    <div class="strategy-evidence">
      <article class="case-card">
        <div class="mini-label">DATA VALIDATION</div>
        <h3>Join 결과가 늘어났다면 먼저 분석 단위를 의심</h3>
        <p>order item과 payment의 다중 행 때문에 주문이 증식할 수 있는 구조를 확인하고, unique order 기준과 payment 집계 방식을 다시 정리했습니다.</p>
      </article>
      <article class="case-card">
        <div class="mini-label">MARKETPLACE ANALYTICS</div>
        <h3>Seller 수만 늘리는 것이 아니라 어떤 카테고리를 볼지 정의</h3>
        <p>주문 비중, Seller-주문 관계, HHI와 성장률을 함께 확인해 핵심 카테고리와 성장 후보를 분리했습니다.</p>
      </article>
      <article class="case-card">
        <div class="mini-label">CUSTOMER / DELIVERY</div>
        <h3>배송 경험과 고객 만족을 함께 분석</h3>
        <p>재구매 흐름, Review Score, 배송기간의 관계를 비교하고 관측 상관을 인과효과로 과장하지 않은 채 운영 개선 방향으로 연결했습니다.</p>
      </article>
    </div>
  `;
}

function renderLotteEvidence() {
  const wrap = document.getElementById("caseEvidence");
  wrap.innerHTML = `
    <div class="metric-strip">
      <div class="metric-tile"><strong>6</strong><span>업무 배정 구조</span><small>My Little Office · 최대 작업 수</small></div>
      <div class="metric-tile"><strong>0.8011 → 0.9357</strong><span>실험 KPI</span><small>선박 식별 Public 점수</small></div>
      <div class="metric-tile"><strong>33</strong><span>보상 템플릿</span><small>Cat Hero · OCR 구현 범위</small></div>
      <div class="metric-tile"><strong>DEFINE / VALIDATE</strong><span>데이터 기준</span><small>DARE 실무 지표 및 원천 검증</small></div>
    </div>
    <div class="case-grid two-col">
      <article class="case-card"><div class="mini-label">01 · IT PROJECT PLANNING</div><h3>목표를 작업으로 분해하고 실행 상태를 관리</h3><p>My Little Office에서 업무 배정, 순차 실행, 승인, 결과 전달, 실패 단계 재개와 기록 관리를 설계했습니다. 개인 프로젝트의 구현·일부 모의 테스트 경험이며 기업 PM 수행 실적은 아닙니다.</p><a class="project-source-link project-card-link" href="https://github.com/ryemso/my_little_office">설계 및 실행 기록 ↗</a></article>
      <article class="case-card"><div class="mini-label">02 · KPI / ISSUE MANAGEMENT</div><h3>검증 기준을 고정하고 결과를 비교</h3><p>선박 식별 공모전에서 후보 생성·재순위 실험을 비교하고 누수 위험과 실패 기록을 관리했습니다. 마감 내 최고 Public 0.9357을 기록했습니다.</p><a class="project-source-link project-card-link" href="https://github.com/ryemso/Ryemso/blob/main/case-studies/port-vessel-matching/README.md">실험 기록 ↗</a></article>
      <article class="case-card"><div class="mini-label">03 · DATA GOVERNANCE / REPORTING</div><h3>현업 의사결정에 필요한 기준을 먼저 정의</h3><p>DARE에서 이벤트·기간·Unique User 기준과 원천 로그를 검증했습니다. Olist 팀 프로젝트에서는 중복 집계와 고객·배송 지표를 검토했습니다. IT 표준·보고 기준 설계에 연결할 수 있는 경험입니다.</p><a class="project-source-link project-card-link" href="https://github.com/ryemso/Ryemso/tree/main/case-studies/product-analytics-internship">실무 사례 ↗</a></article>
      <article class="case-card"><div class="mini-label">04 · SYSTEM IMPLEMENTATION</div><h3>사용자 검수와 데이터 수집까지 고려한 도구</h3><p>Cat Hero에서 OCR 결과의 수정·검수, Supabase 수집 및 웹/Windows형 구현을 연결했습니다. 인식 실패와 운영 흐름을 함께 고려한 개인 도구이며 호텔 상용 시스템 구축 실적은 아닙니다.</p><a class="project-source-link project-card-link" href="https://github.com/ryemso/cat_hero_boss_reward">구현 기록 ↗</a></article>
    </div>
    <article class="case-card work-card"><div class="mini-label">PROPOSED HOTEL DX APPROACH · 입사 후 적용 구상</div><h3>신규 호텔 IT 시스템 도입을 위한 프로젝트 관리안</h3><p>직무 안내의 5개 수행 업무를 바탕으로 구성한 가상 기획 프레임이며 실제 롯데호텔 내부 시스템이나 예산을 가정하지 않습니다.</p><div class="work-grid">
    <div class="work-item"><strong>IT 프로젝트 기획</strong><p>운영 부서 요구사항·범위·WBS·마일스톤·담당자·KPI·이슈 로그를 정의하고 정기적으로 점검.</p></div>
    <div class="work-item"><strong>IT 표준 거버넌스</strong><p>직영·위탁·해외 운영별 공통/예외 기준, 승인권한·보안·변경 관리·검수 기준을 문서화.</p></div>
    <div class="work-item"><strong>투자비·운영비</strong><p>초기 구축비, 계약·사용료·클라우드 비용, 유지보수 및 전환 비용을 구분해 TCO와 기대효과 비교. 실제 금액은 근거 확보 후 산정.</p></div>
    <div class="work-item"><strong>클라우드 인프라</strong><p>서비스 요구·가용성·보안·데이터 위치·운영 비용을 검토해 Public/Private Cloud 대안 비교. 사용량과 비용 기준 설정.</p></div>
    <div class="work-item"><strong>Pre-Opening</strong><p>Back System 요구 확인 → 파트너사 일정·선행 의존성 → 통합 테스트/UAT → 교육·인수 → 오픈 후 안정화.</p></div>
    <div class="work-item"><strong>경영진 보고</strong><p>목표 대비 진행률·예산·주요 리스크·의사결정 필요사항·다음 마일스톤을 한 페이지로 정리.</p></div>
    </div></article>
    <article class="case-card work-card"><div class="mini-label">PROPOSED DELIVERABLES · 가상 산출물 설계</div><h3>신규 호텔 오픈 프로젝트의 단계별 의사결정 기준</h3><p>실제 호텔 운영 정보나 예산 수치를 가정하지 않고, 직무 안내에 따라 관리할 산출물과 승인 기준을 설계했습니다.</p><div class="work-grid">
    <div class="work-item"><strong>01 · 착수 / 타당성</strong><p>현업 요구사항, 적용 범위, 기대효과, CAPEX/OPEX 및 TCO 비교표. 승인 기준: 사업 필요성·예산·책임 범위 합의.</p></div>
    <div class="work-item"><strong>02 · 계획 / 표준</strong><p>WBS, 담당자별 책임(RACI), 파트너 일정, 공통·예외 표준, 의존성 및 위험 등록부. 승인 기준: 주요 마일스톤과 변경 절차 합의.</p></div>
    <div class="work-item"><strong>03 · 구축 / 통합</strong><p>시스템 연동, 권한·보안, 환경별 구성 관리, 주간 일정·이슈·비용 점검. 검토 기준: 핵심 연동 및 데이터 검증 결과.</p></div>
    <div class="work-item"><strong>04 · 오픈 준비</strong><p>업무 시나리오별 UAT, 장애 대응 및 전환·복구 계획, 교육·파트너 인수인계. 승인 기준: 중대 결함 해결 및 운영 책임자 확인.</p></div>
    <div class="work-item"><strong>05 · 안정화 / 운영 이관</strong><p>서비스 가용성·장애·운영비 추적, 미해결 이슈 담당자 지정, 운영 문서 이관. 종료 기준: 합의한 안정화 조건 충족.</p></div>
    <div class="work-item"><strong>보고 체계</strong><p>마일스톤 달성률, 일정 편차, 예산 대비 집행·예상 비용, 주요 위험, 결함 현황과 의사결정 요청을 정기 보고. 기준값은 착수 시 현업과 합의.</p></div>
    </div></article>`;
}

function renderEvidence(key) {
  const isEnglish = profile.versions[key].lang === "en";
  document.getElementById("caseEvidenceTitle").textContent =
    key === "lotte" ? "Evidence & Proposed DX Project Framework"
    : key === "strategy" ? "How the Analysis Became a Decision"
    : isEnglish ? "What I Actually Analyzed" : "실제로 분석한 것";
  document.getElementById("caseEvidenceDesc").textContent =
    key === "lotte"
      ? "실제 프로젝트 증빙과 롯데호텔 DX 업무에 적용할 기획 구상을 구분했습니다."
      : key === "strategy"
        ? "결과물을 많이 나열하기보다 실제 비즈니스 질문과 분석 흐름을 보여줍니다."
        : isEnglish
          ? "No original chart images were available, so the verified analysis numbers are visualized directly on the page."
          : "원본 차트 이미지는 없지만, 당시 확정한 지표와 검증 과정을 그대로 웹에서 다시 시각화했습니다.";

  if (key === "strategy") renderStrategyEvidence();
  else if (key === "lotte") renderLotteEvidence();
  else renderDareEvidence(isEnglish ? "en" : "ko");
}

function renderExperience(lang) {
  const wrap = document.getElementById("experienceList");
  wrap.innerHTML = "";
  profile.internships[lang].forEach(item => {
    const card = el("article", "experience-card");
    card.innerHTML = `
      <div class="experience-head">
        <div>
          <div class="mini-label">INTERNSHIP</div>
          <h3>${item.company}</h3>
          <p class="experience-role">${item.role}</p>
        </div>
        <span class="period-chip">${item.period}</span>
      </div>
      <ul class="experience-points">${item.points.map(p => `<li>${p}</li>`).join("")}</ul>
      <div class="project-meta">${item.tags.map(t => `<span class="meta-chip">${t}</span>`).join("")}</div>
    `;
    wrap.appendChild(card);
  });
}

function renderProjects(lang, key) {
  const grid = document.getElementById("projectGrid");
  grid.innerHTML = "";
  const projects = key === "lotte"
    ? ["Port Problem Solving · 선박 식별 AI", "Olist E-commerce Analytics"]
        .map(title => profile.projects.find(p => p.koTitle === title))
        .filter(Boolean).concat([{koTitle:"My Little Office",enTitle:"My Little Office",koDesc:"목표 기반 업무 배정, 실행 상태·승인·충돌 검사·백업·결과 기록을 연결한 개인 AI 업무 시스템.",enDesc:"AI workflow system",resultKo:"최대 6개 업무 배정 · 일부 모의 테스트",resultEn:"Up to six tasks",tags:["Python","SQLite","Codex CLI","Workflow"],href:"https://github.com/ryemso/my_little_office",linkLabel:"GitHub"},{koTitle:"Cat Hero · OCR 보상 기록/정산",enTitle:"Cat Hero",koDesc:"이미지 인식, 사용자 검수, 데이터 수집, 웹/Windows형 구현과 테스트·배포 흐름을 설계.",enDesc:"OCR data collection",resultKo:"33개 템플릿 · 웹/Windows형",resultEn:"33 templates",tags:["OCR","Supabase","GitHub Actions"],href:"https://github.com/ryemso/cat_hero_boss_reward",linkLabel:"GitHub"}])
    : (key === "analyst" || key === "strategy")
      ? profile.projects.filter(p => p.koTitle !== "The Liquidation of Penny")
      : profile.projects;
  projects.forEach(p => {
    const card = el("article", "project-card");
    const title = lang === "en" ? p.enTitle : p.koTitle;
    const desc = lang === "en" ? p.enDesc : p.koDesc;
    const result = lang === "en" ? p.resultEn : p.resultKo;
    card.innerHTML = `
      <h3>${title}</h3>
      ${p.period ? `<p class="period-chip">${p.period}</p>` : ""}
      <p>${desc}</p>
      <div class="project-meta">
        <span class="meta-chip result-chip">${result}</span>
        ${p.tags.map(t => `<span class="meta-chip">${t}</span>`).join("")}
      </div>
      <div class="project-links">${sourceLinksMarkup(p, "project-card-link")}</div>
    `;
    grid.appendChild(card);
  });
}

function renderSkills(key) {
  const grid = document.getElementById("strengthGrid");
  grid.innerHTML = "";
  profile.skills[key].forEach(item => {
    const card = el("article", "strength-card skill-summary-card");
    card.innerHTML = `
      <h3>${item.name}</h3>
      <strong>${item.detail}</strong>
      <p>${item.evidence}</p>
      ${item.name === "SQL" ? `<a href="https://github.com/ryemso/code_test/tree/main/프로그래머스/4/301650.%E2%80%85특정%E2%80%85세대의%E2%80%85대장균%E2%80%85찾기" target="_blank" rel="noopener noreferrer">SQL 학습 코드 (접근 권한 필요) ↗</a>` : item.name === "MongoDB" ? `<a href="https://github.com/ryemso/Ryemso/blob/main/case-studies/product-analytics-internship/examples/anonymized_aggregation.js" target="_blank" rel="noopener noreferrer">Aggregation 예제 ↗</a>` : ""}
    `;
    grid.appendChild(card);
  });
}

function renderTraining(lang) {
  const wrap = document.getElementById("educationList");
  wrap.innerHTML = "";
  profile.training[lang].forEach(([provider, title, period, stack]) => {
    const card = el("article", "training-row");
    card.innerHTML = `
      <div>
        <div class="mini-label">${provider}</div>
        <h3>${title}</h3>
        <p>${stack}</p>
      </div>
      <span class="period-chip">${period}</span>
    `;
    wrap.appendChild(card);
  });
}

function renderContacts(lang, key) {
  const wrap = document.getElementById("contactList");
  wrap.innerHTML = "";
  const contacts = (key === "analyst" || key === "strategy" || key === "lotte")
    ? profile.contacts.filter(item => item.label !== "The Liquidation of Penny")
    : profile.contacts;
  contacts.forEach(item => {
    const node = el("a", "contact-link");
    node.href = item.href;
    if (item.href.startsWith("http")) {
      node.target = "_blank";
      node.rel = "noopener noreferrer";
    }
    const text = lang === "ko" && item.label === "The Liquidation of Penny" ? "게임 플레이" : item.text;
    node.innerHTML = `<strong>${item.label}</strong><span>${text}</span>`;
    wrap.appendChild(node);
  });
}

function renderCopy(key) {
  const en = profile.versions[key].lang === "en";
  const strategy = key === "strategy";
  const lotte = key === "lotte";

  document.getElementById("mainProjectSectionTitle").textContent =
    lotte ? "LOTTE Hotel DX · IT Project Planning" : strategy ? "Main Business Analytics Case" : en ? "Main Product Analytics Case" : "Main Product Analytics Case";
  document.getElementById("mainProjectSectionDesc").textContent =
    lotte
      ? "IT 프로젝트 기획·일정·KPI·검증·문서 관리에 연결되는 실제 경험을 중심으로 구성했습니다."
      : strategy
        ? "프로젝트 목록보다 실제 비즈니스 질문과 분석 흐름을 먼저 보여줍니다."
        : en
          ? "A real-service case focused on metric definition, data validation, and product decision support."
          : "프로젝트 이름보다 실제 서비스에서 무엇을 정의하고, 검증하고, 분석했는지를 먼저 보여줍니다.";

  document.getElementById("experienceTitle").textContent = en ? "Work Experience" : "Work Experience";
  document.getElementById("experienceDesc").textContent =
    en ? "Hands-on data analysis and community service operations experience." : "실제 데이터 분석과 지역 주민 대상 현장 운영 지원 경험입니다.";

  document.getElementById("projectsTitle").textContent = en ? "Selected Projects" : "Selected Projects";
  document.getElementById("projectSectionDesc").textContent =
    lotte ? "IT 프로젝트 실행 구조, 일정 내 검증, 운영 데이터 분석 및 시스템 구현 경험을 선별했습니다. 제안한 호텔 DX 산출물은 실제 수행 이력과 구분됩니다."
    : en ? "Supporting projects that show breadth without diluting the main product-analytics identity."
       : "대표 Product Analytics 경험을 중심에 두고, 분석·모델링·구현 역량을 보여주는 프로젝트는 보조 사례로 압축했습니다.";

  document.getElementById("strengthsTitle").textContent = en ? "Skills I Use" : "Skills I Use";
  document.getElementById("strengthDesc").textContent =
    lotte ? "공고의 전문역량 다섯 가지에 실제 경험과 입사 후 배양 과제를 구분하여 연결했습니다."
    : en ? "Tools and methods are shown with what they were actually used for."
       : "상급/중상 같은 자기평가 대신 실제로 무엇을 할 수 있는지만 적었습니다.";

  document.getElementById("educationTitle").textContent = en ? "Training" : "Training";
  document.getElementById("educationDesc").textContent =
    en ? "Kept compact so that training does not compete with work evidence."
       : "교육은 경력과 프로젝트보다 앞에 나오지 않도록 최소한으로 줄였습니다.";

  document.getElementById("contactTitle").textContent = "Contact";
  document.getElementById("contactDesc").textContent =
    en ? "GitHub, LinkedIn, email, and the playable game." : "GitHub, LinkedIn, 이메일과 실제 플레이 가능한 게임 링크입니다.";
}

function render(key = currentVersion()) {
  const ver = profile.versions[key];
  const lang = ver.lang;

  document.body.classList.remove("theme-analyst", "theme-strategy", "theme-ai", "theme-lotte");
  if (ver.theme === "analyst") document.body.classList.add("theme-analyst");
  if (ver.theme === "strategy") document.body.classList.add("theme-strategy");
  if (ver.theme === "ai") document.body.classList.add("theme-ai");
  if (ver.theme === "lotte") document.body.classList.add("theme-lotte");

  renderVersionTabs(key);
  renderHero(key);
  renderMainProject(key);
  renderEvidence(key);
  renderExperience(lang);
  renderProjects(lang, key);
  renderSkills(key);
  renderTraining(lang);
  renderContacts(lang, key);
  renderCopy(key);

  const resumeLink = document.getElementById("resumeNavLink");
  if (resumeLink) {
    const resumeView = key === "lotte" ? "lotte" : key === "strategy" ? "growth" : key === "ai" ? "ml" : "analyst";
    resumeLink.href = `./resume/?view=${resumeView}`;
  }
}

render();
