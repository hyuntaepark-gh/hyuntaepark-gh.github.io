/**
 * Phase 12.1 — Complete Bilingual Localization & Context-Preserving Language Router
 *
 * - Keeps English HTML as the single structural source of truth on subpages
 *   and case studies (zero duplicated HTML trees, GitHub Pages compatible).
 * - Provides complete Korean body translations for About, Experience, Education,
 *   Expertise, Tech Stack, Contact, Projects catalog (all 9 cards), all 9 case
 *   studies, and every interactive visualization narrative (Phase 11).
 * - Keeps ALL quantitative datasets exclusively in js/project-viz-data.js so
 *   numeric metrics are never duplicated or independently modified.
 * - Preserves route, project slug, active query filters (?role, ?category,
 *   ?status, ?q, ?demo, ?view), and #hash anchors when switching languages.
 */
(function () {
  "use strict";

  var ORIGIN = "https://hyuntaepark-gh.github.io";
  var STORAGE_KEY = "portfolio-lang";

  var DICT = {
    ko: {
      /* Global navigation & footer */
      "nav.skip": "본문 바로가기",
      "nav.projects": "프로젝트",
      "nav.expertise": "전문 분야",
      "nav.experience": "경력",
      "nav.education": "학력",
      "nav.certifications": "자격증",
      "nav.techStack": "기술 스택",
      "nav.menu": "메뉴",
      "nav.langLabel": "한국어",
      "nav.home": "홈",
      "nav.contact": "연락처",
      "nav.kicker": "탐색",
      "nav.close": "닫기",
      "nav.openMenu": "전체 메뉴 열기",
      "nav.closeMenu": "메뉴 닫기",
      "nav.siteMenu": "전체 메뉴",
      "footer.role": "비즈니스 분석 · 애널리틱스 엔지니어링 · 데이터 분석 포트폴리오",

      /* Shared Contact section */
      "contact.label": "연락처",
      "contact.title": "함께 이야기해요.",
      "contact.copy": "애널리틱스 엔지니어링, 비즈니스 인텔리전스 및 데이터 제품 관련 채용·협업 기회에 열려 있습니다.",

      /* Catalog & discovery controls */
      "catalog.eyebrow": "01 / 프로젝트",
      "catalog.title": "전체 프로젝트.",
      "catalog.copy": "실제 비즈니스 문제 해결을 중심으로 수행한 데이터 엔지니어링, 비즈니스 분석, 응용 AI 및 머신러닝 프로젝트를 소개합니다.",
      "catalog.sectionLabel": "필터 / 목록",
      "catalog.searchLabel": "프로젝트 검색",
      "catalog.searchPlaceholder": "프로젝트, 기술 또는 키워드 검색...",
      "catalog.roleLabel": "직무별 탐색",
      "catalog.categoryLabel": "카테고리",
      "catalog.statusLabel": "상태",
      "catalog.demoToggle": "라이브 데모만 보기",
      "catalog.reset": "초기화",
      "catalog.viewList": "목록",
      "catalog.viewCards": "카드",
      "catalog.caseStudyBtn": "사례 연구 →",
      "catalog.repoBtn": "GitHub 저장소 ↗",
      "catalog.demoBtn": "라이브 데모 ↗",
      "catalog.profileBtn": "GitHub 프로필 보기 ↗",
      "catalog.collectionLabel": "프로젝트 컬렉션",
      "catalog.previewLink": "원본 크기 미리보기 ↗",
      "catalog.emptyTitle": "조건에 맞는 프로젝트가 없습니다.",
      "catalog.emptyCopy": "다른 검색어를 입력하거나 필터를 초기화해 주세요.",
      "catalog.count": function (visible, total) {
        return "전체 " + total + "개 중 " + visible + "개 프로젝트 표시";
      },

      /* Filter / Role / Scope / Status labels */
      "filter.All": "전체",
      "filter.Data Engineering": "데이터 엔지니어링",
      "filter.Business Analytics": "비즈니스 분석",
      "filter.Analytics Engineering": "애널리틱스 엔지니어링",
      "filter.Data Analytics": "데이터 분석",
      "filter.Applied AI & ML": "응용 AI 및 머신러닝",
      "filter.Business Analytics & Intelligence": "비즈니스 분석 & BI",
      "filter.Applied AI & Machine Learning": "응용 AI & ML",
      "filter.Full-Stack Data Products": "풀스택 데이터 제품",
      "filter.Business Intelligence & Analytics": "BI & 분석",
      "filter.AI & Machine Learning": "AI & 머신러닝",
      "filter.Adversarial Machine Learning": "적대적 머신러닝",
      "collection.All": "전체 프로젝트",
      "collection.Featured Projects": "주요 프로젝트",
      "collection.Applied Machine Learning & Research": "응용 ML & 연구",
      "collection.Business Analytics & Data Intelligence": "비즈니스 분석 & 데이터 인텔리전스",
      "collection.Additional Analytics Projects": "추가 분석 프로젝트",
      "filter.Research & Experimental Projects": "연구 & 실험 프로젝트",
      "filter.published": "공개 저장소",
      "filter.active": "포트폴리오 수록",
      "scope.Independent Project": "개인 프로젝트",
      "scope.In Portfolio": "포트폴리오 수록",
      "scope.Public": "공개 저장소",
      "scope.Public Repository": "공개 저장소",

      /* Case study headings & labels */
      "case.eyebrowSuffix": "사례 연구",
      "case.snapshot.Problem": "해결할 문제",
      "case.snapshot.What Was Built": "구현 내용",
      "case.snapshot.Validation": "검증 방식",
      "case.snapshot.Business Value": "비즈니스 가치",
      "case.snapshot.problem": "해결할 문제",
      "case.snapshot.built": "구현 내용",
      "case.snapshot.validation": "검증 방식",
      "case.snapshot.value": "비즈니스 가치",
      "case.allProjects": "← 전체 프로젝트",
      "case.keyObjectives": "핵심 목표",
      "case.verifiedFocus": "검증된 핵심 분야",
      "case.coverLocal": "검증된 원본 로컬 이미지",
      "case.coverRemote": "GitHub README 대표 이미지 참조",
      "case.openFullPreview": "원본 크기 미리보기 ↗",
      "case.section.overview": "개요",
      "case.section.interactive-lab": "인터랙티브 탐색",
      "case.section.problem": "비즈니스 문제",
      "case.section.architecture": "아키텍처 및 데이터",
      "case.section.implementation": "구현 과정",
      "case.section.model": "데이터 모델",
      "case.section.evidence": "프로젝트 시각 자료",
      "case.section.decisions": "엔지니어링 의사결정",
      "case.section.validation": "데이터 품질 및 검증",
      "case.section.evaluation": "모델 평가",
      "case.section.outcome": "결과 및 비즈니스 가치",
      "case.section.limitations": "현재 한계점",
      "case.sidebar.Collection": "컬렉션",
      "case.sidebar.Status": "상태",
      "case.sidebar.Year": "연도",
      "case.sidebar.Scope": "범위",
      "case.sidebar.Technologies": "기술 스택",
      "case.sidebar.onPage": "페이지 목차",
      "case.prev": "이전 프로젝트",
      "case.next": "다음 프로젝트",
      "case.openFull": "원본 크기로 열기 ↗",
      "case.noscript": "인터랙티브 파이프라인, 아키텍처, ERD 및 분석 시각화를 보려면 JavaScript를 활성화해 주세요. 모든 정적 다이어그램과 스크린샷은 아래에서 그대로 확인할 수 있습니다.",

      /* Interactive Visualization Engine (Phase 11) */
      "viz.showAll": function (n) { return "전체 보기 (" + n + ")"; },
      "viz.tab.pipeline": "파이프라인",
      "viz.tab.arch": "아키텍처",
      "viz.tab.erd": "데이터베이스 & ERD",
      "viz.tab.analytics": "분석 시각화",
      "viz.tab.aiml": "AI / ML 평가",
      "viz.tab.evidence": "기술 근거",
      "viz.sourceScope": "출처 및 범위: ",
      "viz.evidenceStatus": "근거 현황: ",
      "viz.inputs": "입력",
      "viz.outputs": "출력",
      "viz.validation": "검증 방법",
      "viz.technologies": "기술 스택",
      "viz.upstream": "상위 흐름",
      "viz.downstream": "하위 흐름",
      "viz.entryComp": "시작 컴포넌트",
      "viz.terminalComp": "최종 컴포넌트",
      "viz.implDetails": "구현 세부 사항",
      "viz.filterTables": "테이블 역할 필터",
      "viz.allTables": "전체 테이블",
      "viz.factCore": "팩트 / 핵심",
      "viz.dimensions": "차원 / 참조",
      "viz.col": "컬럼",
      "viz.type": "타입",
      "viz.relationships": "관계 정의",
      "viz.allYears": "전체 연도",
      "viz.heatmap": "히트맵 매트릭스",
      "viz.curve": "리텐션 커브 (m1–m6)",
      "viz.cohortHint": "코호트 셀을 클릭하거나 마우스를 올리면 고객 수와 유지율이 표시됩니다.",
      "viz.cohortHeader": "코호트",
      "viz.customersHeader": "고객 수",
      "viz.retained": "유지율",
      "viz.cohortSize": "코호트 규모",
      "viz.customers": "명",
      "viz.weightedAvg": "가중 평균",
      "viz.eligible": "대상 고객 수",
      "viz.curveNote": "m0 = 100% 기준선 이후 m1–m6 구간의 결측치 제외 고객 수 가중 평균 유지율입니다 (0%–1% 확대 축).",
      "viz.evalLimits": "평가 한계 및 유의사항",
      "viz.evidenceTitle": "기술 근거 탐색기",
      "viz.evidenceSub": "검증된 SQL 패턴, 키가 제거된 API 스키마, 원본 근거 자료 링크를 펼쳐서 확인할 수 있습니다.",
      "viz.publicSafe": "공개 검증 자료",

      /* Education institution & business school names */
      "edu.rutgers.nameKo": "럿거스 대학교",
      "edu.rutgers.nameEn": "Rutgers University",
      "edu.rutgers.schoolKo": "럿거스 경영대학",
      "edu.rutgers.schoolEn": "Rutgers Business School, RBS",
      "edu.baruch.nameKo": "버룩 칼리지",
      "edu.baruch.nameEn": "Baruch College",
      "edu.cuny.nameKo": "뉴욕시립대학교",
      "edu.cuny.nameEn": "CUNY",
      "edu.zicklin.nameKo": "지클린 경영대학",
      "edu.zicklin.schoolEn": "Zicklin School of Business",

      /* Experience company & job title names */
      "exp.company.nameKo": "그랜드 에스케이 (H마트)",
      "exp.company.nameEn": "Grand SK Corp. (H Mart)",
      "exp.role.hr.functionKo": "인사 관리",
      "exp.role.hr.rankKo": "대리",
      "exp.role.hr.titleEn": "Assistant Manager, Human Resources",
      "exp.role.property.functionKo": "자산 관리 및 총무",
      "exp.role.property.rankKo": "대리",
      "exp.role.property.titleEn": "Assistant Manager, Property Management & Administration"
    },
    en: {
      "nav.skip": "Skip to main content",
      "nav.projects": "Projects",
      "nav.expertise": "Expertise",
      "nav.experience": "Experience",
      "nav.education": "Education",
      "nav.certifications": "Certifications",
      "nav.techStack": "Tech Stack",
      "nav.menu": "Menu",
      "nav.langLabel": "English",
      "nav.home": "Home",
      "nav.contact": "Contact",
      "nav.kicker": "Navigation",
      "nav.close": "Close",
      "nav.openMenu": "Open navigation menu",
      "nav.closeMenu": "Close menu",
      "nav.siteMenu": "Site navigation",
      "footer.role": "Business Analytics · Analytics Engineering · Data Analytics Portfolio",
      "catalog.count": function (visible, total) {
        return "Showing " + visible + " of " + total + " projects";
      },
      "viz.showAll": function (n) { return "Show All (" + n + ")"; },
      "viz.tab.pipeline": "Pipeline",
      "viz.tab.arch": "Architecture",
      "viz.tab.erd": "Database & ERD",
      "viz.tab.analytics": "Analytics",
      "viz.tab.aiml": "AI / ML Evaluation",
      "viz.tab.evidence": "Evidence",
      "viz.sourceScope": "Source & scope: ",
      "viz.evidenceStatus": "Evidence status: ",
      "viz.inputs": "Inputs",
      "viz.outputs": "Outputs",
      "viz.validation": "Validation",
      "viz.technologies": "Technologies",
      "viz.upstream": "Upstream Flows",
      "viz.downstream": "Downstream Flows",
      "viz.entryComp": "Entry component",
      "viz.terminalComp": "Terminal component",
      "viz.implDetails": "Implementation details",
      "viz.filterTables": "Filter database tables",
      "viz.allTables": "All Tables",
      "viz.factCore": "Fact / Core",
      "viz.dimensions": "Dimensions",
      "viz.col": "Column",
      "viz.type": "Type",
      "viz.relationships": "Relationships",
      "viz.allYears": "All Years",
      "viz.heatmap": "Heatmap Matrix",
      "viz.curve": "Retention Curve (m1–m6)",
      "viz.cohortHint": "Select or hover any cohort cell to inspect customer count and retention rate.",
      "viz.cohortHeader": "Cohort",
      "viz.customersHeader": "Customers",
      "viz.retained": "retained",
      "viz.cohortSize": "Cohort size",
      "viz.customers": "customers",
      "viz.weightedAvg": "weighted avg",
      "viz.eligible": "eligible customers",
      "viz.curveNote": "Curve shows customer-weighted average retention across non-null cohorts for m1–m6 (zoomed 0%–1% scale after the m0 = 100% baseline).",
      "viz.evalLimits": "Evaluation Limits & Caveats",
      "viz.evidenceTitle": "Technical Evidence Explorer",
      "viz.evidenceSub": "Expand verified SQL patterns, redacted API schemas, and direct links to source evidence.",
      "viz.publicSafe": "Public-Safe Evidence",

      /* Education institution & business school names */
      "edu.rutgers.name": "Rutgers University",
      "edu.rutgers.school": "Rutgers Business School (RBS)",
      "edu.baruch.name": "Baruch College",
      "edu.cuny.name": "The City University of New York (CUNY)",
      "edu.zicklin.school": "Zicklin School of Business",

      /* Experience company & job title names */
      "exp.company.name": "Grand SK Corp. (H Mart)",
      "exp.role.hr.title": "Assistant Manager, Human Resources",
      "exp.role.property.title": "Assistant Manager, Property Management & Administration"
    }
  };

  /* =========================================================================
     Complete Korean Body Translations for All 9 Case Studies
     (Quantitative metrics remain exclusively in js/project-viz-data.js)
     ========================================================================= */
  var CASE_KO = {
    "baseball-live-analytics": {
      title: "실시간 야구 데이터 분석",
      nameEn: "Baseball Live Analytics",
      category: "풀스택 데이터 제품",
      collection: "주요 프로젝트",
      short: "MLB 실시간 경기 정보, 투구별 분석, 선수·팀 통계 및 트레이드 정보를 통합한 FastAPI + React + PostgreSQL 웹 애플리케이션입니다.",
      imageAlt: "실시간 야구 데이터 분석 — 투구 추적 및 경기 상황 대시보드 화면",
      snapshot: {
        Problem: "실시간 MLB 경기 상황, 선수 통계, 트레이드 정보가 여러 소스에 흩어져 있습니다.",
        "What Was Built": "React + FastAPI + PostgreSQL 기반 풀스택 스포츠 인텔리전스 웹 애플리케이션.",
        Validation: "공개 프로젝트 문서와 실시간 경기 대시보드 화면이 통합 워크플로를 보여줍니다.",
        "Business Value": "실시간 투구별 추적과 로스터 맥락을 하나의 인터랙티브 인터페이스에 통합합니다.",
        problem: "실시간 MLB 경기 상황, 선수 통계, 트레이드 정보가 여러 소스에 흩어져 있습니다.",
        built: "React + FastAPI + PostgreSQL 기반 풀스택 스포츠 인텔리전스 웹 애플리케이션.",
        validation: "공개 프로젝트 문서와 실시간 경기 대시보드 화면이 통합 워크플로를 보여줍니다.",
        value: "실시간 투구별 추적과 로스터 맥락을 하나의 인터랙티브 인터페이스에 통합합니다."
      },
      overview: "API 기반 데이터 통합으로 실시간 경기 정보, 투구별 분석, 선수·팀 통계, 트레이드·이동 정보를 연결한 풀스택 MLB 분석 웹 애플리케이션입니다.",
      problem: "실시간 경기를 추적하는 분석가와 팬들은 투구별 맥락과 시즌 통계, 로스터 이동을 함께 보기 위해 여러 도구를 오가야 하는 불편함이 있습니다.",
      objectives: [
        "REST API로 실시간 경기, 선수, 팀, 트레이드 데이터를 통합합니다.",
        "구조화된 통계를 PostgreSQL에 영속 저장합니다.",
        "React 프런트엔드를 통해 인터랙티브 시각화를 제공합니다."
      ],
      dataSources: "외부 MLB/야구 통계 API (정확한 엔드포인트 인용은 저장소 확인 대기 중).",
      architecture: "React 인터랙티브 프런트엔드와 Python FastAPI REST 백엔드, PostgreSQL 데이터베이스로 구성됩니다.",
      workflow: [
        "REST API로 실시간 경기, 투구, 트레이드 피드를 수집합니다.",
        "구조화된 선수 및 팀 통계를 PostgreSQL에 저장합니다.",
        "React 화면에 인터랙티브 분석 뷰를 렌더링합니다."
      ],
      implementation: [
        "Python FastAPI REST 서비스 계층.",
        "선수·팀·경기 통계용 PostgreSQL 저장소.",
        "투구별 분석 및 트레이드 뷰를 제공하는 React 프런트엔드."
      ],
      evidenceCaptions: [
        "투구 추적과 경기 맥락을 담은 실시간 경기 대시보드"
      ],
      decisions: [
        {
          decision: "FastAPI 백엔드와 React 프런트엔드 분리",
          rationale: "외부 API 수집 및 데이터베이스 로직을 브라우저의 인터랙티브 렌더링 계층에서 분리합니다."
        }
      ],
      outcome: "공개 프로젝트 설명에서 실시간 경기 추적, 선수·팀 인사이트, 트레이드 피드 기능이 문서화되어 있습니다.",
      businessValue: "데이터 수집부터 사용자 UI까지 API 기반 풀스택 분석 제품의 엔드투엔드 구현 역량을 보여줍니다.",
      limitations: "공개 문서에는 데이터 최신성(freshness)이나 애플리케이션 성능 벤치마크가 보고되어 있지 않습니다."
    },

    "ai-warehouse-shipment-forecasting": {
      title: "AI 기반 물류 출하량 예측",
      nameEn: "Warehouse Shipment Forecasting",
      category: "AI & 머신러닝",
      collection: "주요 프로젝트",
      short: "롤링 백테스트와 나이브 기준선 비교를 통해 과거 물류창고 주문 수요를 예측하는 시계열 분석 프로젝트입니다.",
      imageAlt: "AI 기반 물류 출하량 예측 개념적 파이프라인 다이어그램 (실제 화면 캡처 아님)",
      snapshot: {
        Problem: "물류창고 팀은 수용량과 비용의 균형을 맞추기 위해 출하 수요 변동성에 대한 가시성이 필요합니다.",
        "What Was Built": "Streamlit 연구 인터페이스를 결합한 Python 수요 예측 워크플로.",
        Validation: "51개의 동일 2016년 주차에서 XGBoost와 나이브 기준선의 롤링 1주 예측 비교.",
        "Business Value": "출하 계획 및 비용 인식 물류 운영 의사결정을 지원합니다.",
        problem: "물류창고 팀은 수용량과 비용의 균형을 맞추기 위해 출하 수요 변동성에 대한 가시성이 필요합니다.",
        built: "Streamlit 연구 인터페이스를 결합한 Python 수요 예측 워크플로.",
        validation: "51개의 동일 2016년 주차에서 XGBoost와 나이브 기준선의 롤링 1주 예측 비교.",
        value: "출하 계획 및 비용 인식 물류 운영 의사결정을 지원합니다."
      },
      overview: "인력 및 수용량 의사결정을 지원하기 위해 과거 물류창고 주문 수요 예측을 기준선 모델과 비교한 캡스톤 시계열 예측 연구입니다.",
      problem: "예상치 못한 출하량 급변은 물류창고 인력 배치, 보관 수용량, 물류 예산에 부담을 줍니다. 실행 전에 수요를 예측하면 팀이 자원을 더 안정적으로 계획할 수 있습니다.",
      objectives: [
        "시계열 모델링으로 물류창고 출하 수요를 예측합니다.",
        "예측 결과를 비용 최적화를 위한 운영 의사결정 지원 지표로 구성합니다."
      ],
      dataSources: "캡스톤 연구에 사용된 과거 물류창고 주문 수요 데이터. 롤링 비교는 2016년 동일 51주 구간을 사용했습니다.",
      architecture: "공개 저장소는 Python 연구 엔진과 예측 실험을 탐색할 수 있는 Streamlit 애플리케이션을 문서화하고 있습니다.",
      diagramCaption: "GitHub 저장소 주제를 기반으로 한 개념적 파이프라인 다이어그램 (실시간 스크린샷 아님).",
      workflow: [
        "과거 주별 수요 데이터를 준비합니다.",
        "롤링 1주 예측값을 생성합니다.",
        "동일 주차 기준으로 XGBoost와 나이브 기준선 예측을 비교합니다."
      ],
      evaluation: "2016년 동일 51주 구간에서 롤링 1주 총수요 WAPE는 XGBoost가 12.48%, 나이브 기준선이 19.00%로 6.52%p 감소했습니다.",
      outcome: "롤링 비교에서 과거 코호트 기준 XGBoost의 총괄 예측 오차가 기준선 대비 더 낮게 나타났습니다.",
      businessValue: "시계열 예측 결과를 물류창고 수용량 계획 및 운영 비용 트레이드오프와 직접 연결합니다.",
      limitations: "2016년 구간이 재사용되었으며 초기 폴드 결과가 모델 선택에 활용되었습니다. 오차 감소는 과거 총수요 예측에 국한되며, 실제 운영 비용 절감액은 측정되지 않았습니다."
    },

    "end-to-end-retail-data-warehouse": {
      title: "엔드투엔드 리테일 데이터 웨어하우스",
      nameEn: "End-to-End Retail Data Warehouse",
      category: "데이터 엔지니어링",
      collection: "주요 프로젝트",
      short: "원천 운영 데이터, ETL 워크플로, 차원 모델링, 비즈니스 인텔리전스 리포팅을 연결한 PostgreSQL 기반 리테일 데이터 웨어하우스입니다.",
      imageAlt: "엔드투엔드 리테일 데이터 웨어하우스 — 파이프라인 및 데이터 계보 다이어그램",
      snapshot: {
        Problem: "운영 리테일 데이터가 분산되어 있어 일관된 KPI 및 다차원 리포팅이 어렵습니다.",
        "What Was Built": "ETL 워크플로, PostgreSQL 스타 스키마, 분석용 데이터 마트.",
        Validation: "웨어하우스 워크플로에 정의된 변환 및 검증 체크.",
        "Business Value": "매출·고객·상품·운영 분석을 위한 통합 분석 계층.",
        problem: "운영 리테일 데이터가 분산되어 있어 일관된 KPI 및 다차원 리포팅이 어렵습니다.",
        built: "ETL 워크플로, PostgreSQL 스타 스키마, 분석용 데이터 마트.",
        validation: "웨어하우스 워크플로에 정의된 변환 및 검증 체크.",
        value: "매출·고객·상품·운영 분석을 위한 통합 분석 계층."
      },
      overview: "반복 가능한 ETL 파이프라인, PostgreSQL 스타 스키마 차원 웨어하우스, 매출·고객·상품·운영 지표를 아우르는 분석용 데이터 마트를 통해 원천 리테일 운영 데이터를 비즈니스 인텔리전스와 연결한 데이터 엔지니어링 프로젝트입니다.",
      problem: "원천 트랜잭션 리테일 테이블은 분석 쿼리가 아닌 운영 기록에 최적화되어 있습니다. 표준화된 적재, 검증 및 차원 모델링 없이는 하위 BI 팀이 일관되지 않은 KPI 정의, 느린 다중 테이블 조인, 수작업 스프레드시트 대사 리스크에 노출됩니다.",
      objectives: [
        "원천 운영 데이터의 수집, 변환, 검증 절차를 표준화합니다.",
        "BI 쿼리 패턴에 적합한 스타 스키마로 분석 엔터티를 모델링합니다.",
        "일관된 KPI 산출을 지원하는 분석용 데이터 마트를 제공합니다."
      ],
      dataSources: "Online Retail 트랜잭션 데이터셋과 원천(raw) 테이블에서 스테이징 및 분석 계층으로 이어지는 흐름을 저장소에 문서화했습니다.",
      architecture: "원천 운영 입력 데이터가 Python 및 SQL ETL 단계를 거쳐 팩트·차원 테이블 중심의 PostgreSQL 차원 웨어하우스로 적재되고, 하위 KPI 데이터 마트로 공급되는 계층형 웨어하우스 아키텍처입니다.",
      diagramCaption: "GitHub 프로필 README를 기반으로 한 개념적 파이프라인 다이어그램 (실시간 스크린샷 아님).",
      workflow: [
        "원천 운영 리테일 레코드를 스테이징 계층에 적재합니다.",
        "Python/SQL 변환 로직과 데이터 검증 체크를 적용합니다.",
        "정제된 데이터를 PostgreSQL 스타 스키마 차원 모델에 적재합니다.",
        "매출·고객·상품·운영 KPI용 분석 데이터 마트를 제공합니다."
      ],
      implementation: [
        "수집, 변환, 적재 단계를 조율하는 Python 및 SQL 스크립트.",
        "트랜잭션 팩트와 설명형 차원을 분리한 PostgreSQL 스타 스키마 모델링.",
        "분석용 데이터 마트 내부에 패키징된 구조화 KPI 정의."
      ],
      model: "PostgreSQL 웨어하우스는 날짜·고객·상품 차원과 연결된 매출 팩트 테이블을 사용합니다. 저장소에는 스타 스키마와 계층별 데이터 계보(lineage)가 문서화되어 있습니다.",
      evidenceCaptions: [
        "리테일 데이터 웨어하우스 핵심 엔터티 관계도 (ERD)",
        "Power BI로 구축한 경영진 KPI 대시보드"
      ],
      decisions: [
        {
          decision: "평면(Flat) 리포팅 테이블 대신 스타 스키마 차원 모델링 채택",
          rationale: "팩트와 차원을 분리하면 속성 중복을 줄이고 SQL 분석가의 조인 경로를 명확히 하며, 매출·고객·상품 마트 전반에서 KPI 정의를 재사용할 수 있습니다."
        },
        {
          decision: "분석 저장소로 PostgreSQL 채택",
          rationale: "강력한 SQL 표준 준수, 관계형 제약 조건 지원, 로컬 및 컨테이너 환경에서의 안정적인 재현성을 제공합니다."
        }
      ],
      validation: "저장소에는 팩트 수준 유효성 체크, 계층 간 대사(reconciliation), KPI 일관성 체크가 문서화되어 있습니다. SQL 테스트는 data_operations/90_tests에 구성되어 있습니다.",
      outcome: "웨어하우스는 매출, 고객 세분화, 반품 리스크 분석을 위한 재사용 가능한 데이터 마트와 경영진 리포트를 제공합니다.",
      businessValue: "비즈니스 팀이 임시 평면 파일 대신 일관된 SQL 지표를 바탕으로 매출 동인, 고객 행동, 상품 구성, 운영 추세를 평가할 수 있는 단일 분석 기반을 마련합니다.",
      limitations: "공개 문서는 파이프라인, 데이터 모델, 대시보드를 설명합니다. 프로덕션 환경의 처리량 및 실행 시간 벤치마크는 공개되어 있지 않습니다."
    },

    "ai-executive-kpi-intelligence-micro-saas": {
      title: "AI 기반 경영 KPI 인텔리전스 플랫폼",
      nameEn: "AI Executive KPI Intelligence Micro-SaaS",
      category: "풀스택 데이터 제품",
      collection: "주요 프로젝트",
      short: "비즈니스 질문을 SQL 기반 KPI·원인 분석, 이상 탐지, 비동기 AI 경영진 리포팅으로 전환하는 Docker 기반 FastAPI 분석 백엔드입니다.",
      imageAlt: "AI 기반 경영 KPI 인텔리전스 플랫폼 — 임원 보고서 요청 및 응답 FastAPI 문서 화면",
      snapshot: {
        Problem: "경영진 KPI 진단과 이상 원인 설명이 느리고 수작업인 임시 SQL 분석에 의존하는 경우가 많습니다.",
        "What Was Built": "PostgreSQL KPI 쿼리, 이상 탐지, 비동기 AI 작업을 결합한 Docker 기반 FastAPI 백엔드.",
        Validation: "공개 저장소 확인 완료. 자동화 테스트 커버리지 및 지연 시간 수치는 직접 검증 대기 중.",
        "Business Value": "구조화된 SQL 분석과 자동화된 경영진용 요약 리포팅을 연결합니다.",
        problem: "경영진 KPI 진단과 이상 원인 설명이 느리고 수작업인 임시 SQL 분석에 의존하는 경우가 많습니다.",
        built: "PostgreSQL KPI 쿼리, 이상 탐지, 비동기 AI 작업을 결합한 Docker 기반 FastAPI 백엔드.",
        validation: "공개 저장소 확인 완료. 자동화 테스트 커버리지 및 지연 시간 수치는 직접 검증 대기 중.",
        value: "구조화된 SQL 분석과 자동화된 경영진용 요약 리포팅을 연결합니다."
      },
      overview: "비즈니스 질문을 구조화된 SQL 기반 KPI·원인 분석, 이상 탐지, 리스크 식별, 비동기 작업 기반 AI 보조 경영진 리포팅으로 전환하는 컨테이너형 FastAPI 분석 백엔드입니다.",
      problem: "리더십 팀은 핵심 지표가 왜 변동했는지, 어떤 비즈니스 동인에 운영 리스크가 있는지 빠른 답변이 필요합니다. 수작업 SQL 주기에만 의존하면 의사결정이 지연되고 요약 서술의 일관성이 떨어집니다.",
      objectives: [
        "비즈니스 질문 응답을 구조화된 SQL 기반 KPI 및 원인 분석에 근거시킵니다.",
        "이상 징후와 운영 리스크를 체계적으로 드러냅니다.",
        "비동기 작업 처리를 통해 상대적으로 느린 AI 리포팅 작업을 API 요청 처리에서 분리합니다."
      ],
      dataSources: "PostgreSQL에 저장된 구조화 비즈니스 KPI 레코드 (정확한 시드 테이블과 샘플 스키마는 저장소 직접 검토 대기 중).",
      architecture: "FastAPI가 PostgreSQL 분석 백엔드 위에서 REST API 엔드포인트를 제공합니다. 비동기 작업 오케스트레이션으로 고부하 이상 점검과 LLM 경영진 리포팅을 동기식 API 응답에서 분리하며, Docker 컨테이너로 패키징되어 있습니다.",
      diagramCaption: "공개 저장소 설명을 기반으로 한 개념적 시스템 다이어그램 (실시간 스크린샷 아님).",
      workflow: [
        "FastAPI REST 엔드포인트를 통해 구조화된 분석 요청을 수신합니다.",
        "PostgreSQL에 대해 SQL 기반 KPI 및 비즈니스 동인 쿼리를 실행합니다.",
        "이상 탐지 및 리스크 식별을 수행합니다.",
        "비동기 AI 보조 경영진 리포팅 작업을 실행합니다.",
        "구조화된 경영진 인사이트를 반환합니다."
      ],
      implementation: [
        "Python 및 FastAPI로 구현된 REST API 계층.",
        "SQL KPI 및 비즈니스 동인 쿼리를 지원하는 PostgreSQL 영속성 계층.",
        "LLM 보조 경영진 리포팅을 위한 비동기 작업 처리.",
        "Docker를 활용한 컨테이너 기반 배포 구조."
      ],
      evidenceCaptions: [
        "경영진 리포트 요청 및 응답을 보여주는 FastAPI 문서 화면"
      ],
      decisions: [
        {
          decision: "AI 보조 리포팅에 비동기 작업 채택",
          rationale: "LLM 생성과 이상 진단은 단순 조회보다 지연 시간이 길기 때문에, 비동기 실행으로 API 엔드포인트의 응답성을 유지합니다."
        },
        {
          decision: "LLM 요약 전에 SQL 기반 KPI 분석 선행",
          rationale: "KPI와 원인을 SQL로 결정론적으로 먼저 산출한 뒤 구조화된 결과를 LLM에 전달함으로써 경영진 요약이 실제 데이터베이스 수치에 근거하도록 유지합니다."
        },
        {
          decision: "Docker 컨테이너화",
          rationale: "로컬 개발 환경과 클라우드 배포 환경 전반에서 런타임 의존성을 일관되게 보장합니다."
        }
      ],
      outcome: "공개 저장소 메타데이터를 통해 FastAPI REST API, SQL KPI·원인 분석, 이상 탐지, 비동기 AI 작업, Docker 컨테이너화 구현이 확인되었습니다. 검증되지 않은 지연 시간, 정확도, 비용 수치는 기재하지 않습니다.",
      businessValue: "SQL 감사 가능성을 유지하면서도 원시 KPI 변동에서 구조화된 리스크 식별 및 경영진 브리핑까지의 시간을 단축합니다.",
      limitations: "백엔드 중심 마이크로 SaaS 아키텍처로, 공개 라이브 데모 URL은 게시되어 있지 않습니다."
    },

    "scientific-literature-research-framework": {
      title: "고급 LLM 기반 과학 연구 시스템",
      nameEn: "Advanced LLM Scientific Research System",
      category: "연구 & 실험 프로젝트",
      collection: "주요 프로젝트",
      short: "BM25/TF-IDF 어휘 검색, 시맨틱 하이브리드 검색, RAG 및 근거 검증을 결합한 재현 가능한 LLM 과학 문헌 연구 시스템입니다.",
      imageAlt: "고급 LLM 기반 과학 연구 시스템",
      snapshot: {
        Problem: "과학 논문을 수작업으로 비교하는 과정은 느리고 근거 없는 요약에 노출되기 쉽습니다.",
        "What Was Built": "RAG와 인용 검증을 포함한 어휘·시맨틱·하이브리드 검색 프레임워크.",
        Validation: "GitHub 프로필 README에서 재현 가능한 평가 워크플로 확인.",
        "Business Value": "근거 기반 논문 비교 및 재현 가능한 정보검색 벤치마킹을 지원합니다.",
        problem: "과학 논문을 수작업으로 비교하는 과정은 느리고 근거 없는 요약에 노출되기 쉽습니다.",
        built: "RAG와 인용 검증을 포함한 어휘·시맨틱·하이브리드 검색 프레임워크.",
        validation: "GitHub 프로필 README에서 재현 가능한 평가 워크플로 확인.",
        value: "근거 기반 논문 비교 및 재현 가능한 정보검색 벤치마킹을 지원합니다."
      },
      overview: "어휘 검색(BM25, TF-IDF), 시맨틱 검색, 하이브리드 문서 검색을 RAG(검색 증강 생성) 및 근거 기반 분석과 결합한 과학 문헌 연구 시스템입니다.",
      problem: "연구 팀은 환각(hallucination)이나 인용 누락 없이 대규모 문서 컬렉션을 정확하게 종합해야 합니다.",
      objectives: [
        "어휘, 시맨틱, 하이브리드 검색 접근법을 벤치마킹합니다.",
        "연구 논문 비교 및 인용 분석을 지원합니다.",
        "재현 가능한 평가 워크플로 내에서 근거 검증을 강제합니다."
      ],
      dataSources: "과학 문헌 코퍼스 (정확한 문서 집합은 저장소 점검 대기 중).",
      architecture: "BM25/TF-IDF 어휘 랭킹과 시맨틱·하이브리드 검색 전략을 비교하는 Python 정보검색 및 RAG 파이프라인입니다.",
      workflow: [
        "어휘 및 시맨틱 검색을 위해 과학 문서를 색인화합니다.",
        "BM25, TF-IDF, 하이브리드 검색 랭킹 실험을 수행합니다.",
        "인용 분석과 근거 검증을 통해 논문을 비교합니다."
      ],
      implementation: [
        "Python 기반 어휘(BM25, TF-IDF)·시맨틱·하이브리드 문서 검색 실험.",
        "검색된 논문 인용에 근거한 RAG 종합 생성."
      ],
      decisions: [
        {
          decision: "어휘 기준선 대비 하이브리드 검색 벤치마킹",
          rationale: "신경망 검색이 항상 우월하다고 가정하지 않고 BM25·TF-IDF 대비 측정 가능한 기준선을 확보합니다."
        }
      ],
      validation: "README에서 재현 가능한 평가 및 근거 검증 워크플로가 확인됩니다. 구체적인 검색 지표(Recall@K, MRR, NDCG 등)는 저장소 직접 점검 대기 중입니다.",
      outcome: "GitHub 프로필 README에서 확인되었습니다. 구체적인 벤치마크 점수는 평가 로그에서 직접 가져오기 전까지 기재하지 않습니다.",
      businessValue: "기업 지식 관리, 문헌 검토 자동화, 인용 기반 AI 연구 어시스턴트에 적용 가능합니다.",
      limitations: "검색 벤치마크 수치와 검증된 미리보기 스크린샷은 추후 수동 업데이트가 필요합니다."
    },

    "malware-guard-ai": {
      title: "AI 기반 악성코드 탐지",
      nameEn: "Malware Guard AI",
      category: "AI & 머신러닝",
      collection: "응용 ML & 연구",
      short: "악성코드 탐지 및 보안 분석 워크플로를 중심으로 한 응용 머신러닝 프로젝트입니다.",
      imageAlt: "AI 기반 악성코드 탐지",
      snapshot: {
        problem: "자동화된 악성코드 탐지에는 보안 관련 피처를 다루는 구조화된 ML 분류 워크플로가 필요합니다.",
        built: "포트폴리오 목록에 수록된 응용 머신러닝 악성코드 탐지 저장소.",
        validation: "세부 성능 지표 및 평가 로그는 저장소 직접 확인 대기 중입니다.",
        value: "응용 머신러닝 역량을 보안 분석 및 위협 탐지 영역으로 확장합니다."
      },
      overview: "악성코드 탐지 및 보안 분석 워크플로에 초점을 맞춘 응용 머신러닝 프로젝트입니다.",
      limitations: "세부 데이터셋 설명, 모델 벤치마크 및 미리보기 스크린샷은 저장소에서 직접 검증되기 전까지 생략됩니다."
    },

    "mlb-statcast-analytics": {
      title: "MLB Statcast 데이터 분석",
      nameEn: "MLB Statcast Analytics",
      category: "AI & 머신러닝",
      collection: "응용 ML & 연구",
      short: "MLB Statcast 트래킹 데이터와 투구 단위 성과 지표를 탐색·분석하는 종합 야구 분석 프로젝트입니다.",
      imageAlt: "MLB Statcast 데이터 분석",
      snapshot: {
        problem: "투구 단위 야구 트래킹 데이터에서 실행 가능한 선수·팀 인사이트를 도출하려면 체계적인 분석이 필요합니다.",
        built: "야구 성과 평가를 위한 종합 Statcast 분석 저장소.",
        validation: "세부 지표 및 노트북은 저장소 직접 확인 대기 중입니다.",
        value: "고해상도 스포츠 트래킹 데이터에 대한 도메인 특화 정량 분석 역량을 보여줍니다."
      },
      overview: "MLB Statcast 트래킹 데이터 탐색 및 선수·팀 성과 분석에 집중한 종합 야구 애널리틱스 프로젝트입니다.",
      limitations: "세부 시즌 범위, 모델 지표 및 미리보기 시각 자료는 저장소에서 직접 검증되기 전까지 생략됩니다."
    },

    "epl-team-style-match-prediction": {
      title: "EPL 팀 스타일 분석 및 경기 결과 예측",
      nameEn: "EPL Team Style Analysis & Match Prediction",
      category: "AI & 머신러닝",
      collection: "응용 ML & 연구",
      short: "PCA와 클러스터링으로 잉글랜드 프리미어리그 팀의 전술 스타일을 분류하고 경기 예측 모델과 연계한 머신러닝 프로젝트입니다.",
      imageAlt: "EPL 팀 스타일 분석 및 경기 결과 예측",
      snapshot: {
        Problem: "리그 순위표만으로는 매치업 결과에 영향을 미치는 전술적 플레이 스타일이 드러나지 않습니다.",
        "What Was Built": "경기 예측과 결합한 EPL 플레이 스타일의 PCA 및 클러스터링 분석.",
        Validation: "공개 GitHub 저장소 직접 확인.",
        "Business Value": "비지도 세분화와 지도 예측을 결합한 역량을 보여줍니다.",
        problem: "리그 순위표만으로는 매치업 결과에 영향을 미치는 전술적 플레이 스타일이 드러나지 않습니다.",
        built: "경기 예측과 결합한 EPL 플레이 스타일의 PCA 및 클러스터링 분석.",
        validation: "공개 GitHub 저장소 직접 확인.",
        value: "비지도 세분화와 지도 예측을 결합한 역량을 보여줍니다."
      },
      overview: "비지도 머신러닝(PCA 및 클러스터링)으로 잉글랜드 프리미어리그 팀의 플레이 스타일을 분석하고 경기 예측과 통합한 검증된 공개 저장소입니다.",
      problem: "요약 순위표는 서로 다른 전술적 정체성을 단일 승점으로 평면화합니다. 비지도 프로파일링은 예측 분석을 보강하는 잠재적 스타일 그룹을 드러냅니다.",
      objectives: [
        "PCA로 고차원 팀 성과 피처를 축소합니다.",
        "EPL 팀을 해석 가능한 플레이 스타일 세그먼트로 클러스터링합니다.",
        "스타일 인사이트를 경기 예측 시스템에 적용합니다."
      ],
      dataSources: "EPL 팀 및 경기 통계 (정확한 시즌 범위는 저장소 README에서 확인 필요).",
      architecture: "차원 축소(PCA), 클러스터링, 경기 예측, 문서화/대시보드 구성 요소를 결합한 Python 머신러닝 워크플로.",
      workflow: [
        "팀 단위 경기 통계를 준비합니다.",
        "PCA와 클러스터링을 적용해 플레이 스타일을 프로파일링합니다.",
        "경기 예측 모델링을 평가합니다."
      ],
      decisions: [
        {
          decision: "경기 예측 전에 비지도 프로파일링 선행",
          rationale: "해석 가능한 전술 세그먼트를 제공하고 PCA로 피처 공선성을 줄입니다."
        }
      ],
      outcome: "공개 저장소 URL이 직접 확인되었습니다. 교차 검증 정확도나 실루엣 점수는 노트북 직접 점검 전까지 기재하지 않습니다.",
      businessValue: "비즈니스 환경의 고객 세분화, 상품 프로파일링, 행동 분석으로 직접 확장 적용할 수 있습니다.",
      limitations: "정량 모델 지표와 정확한 샘플 시즌은 추후 수동 가져오기가 필요합니다."
    },

    "idc-adversarial-robustness": {
      title: "IDC 적대적 공격 강건성 연구",
      nameEn: "IDC Adversarial Robustness",
      category: "적대적 머신러닝",
      collection: "응용 ML & 연구",
      short: "적대적 공격, 모델 강건성 및 설명 가능한 인공지능을 중심으로 한 딥러닝 연구 프로젝트입니다.",
      imageAlt: "IDC 적대적 공격 강건성 연구",
      overview: "적대적 공격, 모델 강건성 및 설명 가능한 인공지능(Explainable AI)을 중심으로 한 딥러닝 연구 프로젝트입니다.",
      objectives: [
        "딥러닝 (Deep Learning)",
        "적대적 공격 (Adversarial Attacks)",
        "모델 강건성 (Model Robustness)",
        "설명 가능한 AI (Explainable AI)"
      ],
      implementation: [
        "GitHub 프로필 README에 명시된 검증 연구 분야: 딥러닝, 적대적 공격, 모델 강건성, 설명 가능한 AI.",
        "포트폴리오 기술 스택에서 확인된 활용 프레임워크: PyTorch."
      ],
      limitations: "이 항목은 공개 GitHub 프로필 README와 포트폴리오 기술 스택에서 검증된 정보만 반영합니다. 발표 연도, 전용 저장소 URL, 데이터셋, 모델 아키텍처 및 평가 지표는 검증 전까지 의도적으로 생략했습니다."
    },

    "applied-ai-research-lab": {
      title: "응용 AI 연구 프로젝트",
      nameEn: "Applied AI Research Lab",
      category: "연구 & 실험 프로젝트",
      collection: "응용 ML & 연구",
      short: "응용 AI 워크플로, 모델링 프로토타입 및 평가 방법을 탐색하는 실험적 리서치 랩 저장소입니다.",
      imageAlt: "응용 AI 연구 프로젝트",
      snapshot: {
        problem: "응용 AI 아이디어는 제품 통합 전에 구조화된 프로토타이핑과 평가가 필요합니다.",
        built: "응용 AI 실험을 기록하는 리서치 랩 저장소.",
        validation: "세부 실험 로그는 저장소 직접 확인 대기 중입니다.",
        value: "새로운 AI 워크플로와 평가 접근법을 검증할 수 있는 실험 환경을 제공합니다."
      },
      overview: "실험적 프로토타이핑과 평가 워크플로를 다루는 응용 AI 연구 프로젝트 저장소입니다.",
      limitations: "구체적인 실험 내용, 평가 점수 및 미리보기 시각 자료는 저장소에서 직접 검증되기 전까지 생략됩니다."
    },

    "customer-churn-decision-analytics": {
      title: "고객 이탈 예측 및 의사결정 분석",
      nameEn: "Churn Decision Analytics",
      category: "BI & 분석",
      collection: "비즈니스 분석 & 데이터 인텔리전스",
      short: "예측적 고객 이탈 모델링과 비용 민감 학습(Cost-Sensitive Learning)을 결합해 수익 중심의 고객 유지 전략을 평가한 프로젝트입니다.",
      imageAlt: "고객 이탈 예측 및 의사결정 분석",
      snapshot: {
        Problem: "단순 정확도(accuracy)는 오탐과 이탈 미탐을 동일한 비즈니스 비용으로 취급합니다.",
        "What Was Built": "고객 유지 타기팅을 위한 비용 민감 평가 기반 이탈 예측 모델링.",
        Validation: "GitHub 의사결정 분석 주제 색인에서 공개 저장소 확인.",
        "Business Value": "머신러닝 타기팅을 고객 유지 수익 최적화와 직접 정렬합니다.",
        problem: "단순 정확도(accuracy)는 오탐과 이탈 미탐을 동일한 비즈니스 비용으로 취급합니다.",
        built: "고객 유지 타기팅을 위한 비용 민감 평가 기반 이탈 예측 모델링.",
        validation: "GitHub 의사결정 분석 주제 색인에서 공개 저장소 확인.",
        value: "머신러닝 타기팅을 고객 유지 수익 최적화와 직접 정렬합니다."
      },
      overview: "예측적 고객 이탈 모델링을 비용 민감 학습 및 수익 최적화 의사결정 프레임워크와 연결한 검증된 공개 저장소입니다.",
      problem: "표준 분류 정확도는 비대칭 비즈니스 비용을 무시합니다. 이탈하지 않을 고객에게 연락하면 예산이 낭비되고, 위험 고객을 놓치면 반복 매출을 잃게 됩니다.",
      objectives: [
        "Python 모델링으로 고객 이탈 위험을 예측합니다.",
        "비용 민감 학습을 적용해 고객 유지 타기팅을 기대 수익에 맞춥니다."
      ],
      dataSources: "저장소에 문서화된 고객 이탈 데이터셋 (정확한 출처는 점검 대기 중).",
      architecture: "Python 예측 모델링 및 비용 민감 의사결정 분석 파이프라인.",
      workflow: [
        "고객 이탈 피처를 준비합니다.",
        "지도 학습 기반 이탈 예측 모델을 학습합니다.",
        "비용 민감 의사결정 기준으로 유지 개입 임계값을 평가합니다."
      ],
      decisions: [
        {
          decision: "단순 정확도 대신 비용 민감 평가 채택",
          rationale: "모델 임계값을 실제 고객 유지 개입 비용 및 비즈니스 수익과 직접 연결합니다."
        }
      ],
      outcome: "GitHub 공개 저장소가 확인되었습니다. ROC-AUC나 기대 수익 같은 구체적인 모델 지표는 검증된 출력에서 직접 확인하기 전까지 기재하지 않습니다.",
      businessValue: "추상적 지표가 아닌 단위 경제학과 유지 ROI 관점에서 머신러닝을 설계하는 비즈니스 감각을 보여줍니다.",
      limitations: "공개 프로젝트 설명에는 모델 벤치마크나 실제 측정된 유지율 상승폭이 보고되어 있지 않습니다."
    },

    "olist-sql-analytics": {
      title: "Olist 이커머스 SQL 분석",
      nameEn: "Olist SQL Analytics",
      category: "BI & 분석",
      collection: "비즈니스 분석 & 데이터 인텔리전스",
      short: "이커머스 매출 성과, 고객 코호트 유지율(m0–m6), 핵심 비즈니스 KPI를 PostgreSQL 18로 분석한 프로젝트입니다.",
      imageAlt: "Olist 이커머스 SQL 분석 — 고객 코호트 리텐션 매트릭스",
      snapshot: {
        Problem: "총매출 지표만으로는 재구매 고객 유지율과 코호트별 행동을 파악하기 어렵습니다.",
        "What Was Built": "매출 분석, 코호트 유지율, 비즈니스 KPI용 구조화 SQL 분석 쿼리.",
        Validation: "4개 관계형 테이블 전반의 배송 완료 주문 범위 대사 점검 완료.",
        "Business Value": "핵심 이커머스 매출 지표와 함께 고객 유지율 역학을 명확히 보여줍니다.",
        problem: "총매출 지표만으로는 재구매 고객 유지율과 코호트별 행동을 파악하기 어렵습니다.",
        built: "매출 분석, 코호트 유지율, 비즈니스 KPI용 구조화 SQL 분석 쿼리.",
        validation: "4개 관계형 테이블 전반의 배송 완료 주문 범위 대사 점검 완료.",
        value: "핵심 이커머스 매출 지표와 함께 고객 유지율 역학을 명확히 보여줍니다."
      },
      overview: "구조화된 관계형 쿼리를 통해 이커머스 매출 성과, 고객 코호트 유지율 및 비즈니스 KPI를 평가하는 고급 SQL 비즈니스 분석 프로젝트입니다.",
      problem: "이커머스 기업은 종종 총매출만 추적하다가 성장이 건강한 고객 유지에서 비롯되는지 아니면 지속적인 신규 유입 비용에서 나오는지 놓치기 쉽습니다. 두 동인을 분리하려면 코호트 수준의 SQL 분석이 필요합니다.",
      objectives: [
        "구조화된 SQL 집계로 매출 성과를 정확히 측정합니다.",
        "가입/첫 구매 기간별 고객 코호트 유지율을 평가합니다.",
        "명확하고 의사결정에 직결되는 비즈니스 KPI를 도출합니다."
      ],
      dataSources: "PostgreSQL 18에 적재된 Olist 브라질 이커머스 공개 데이터셋.",
      architecture: "PostgreSQL 설정 및 검증 스크립트 이후 KPI, 주문 퍼널, 코호트 유지율, 배송 지연 분석이 순차적으로 실행됩니다.",
      diagramCaption: "GitHub 프로필 README를 기반으로 한 개념적 SQL 분석 워크플로 (실시간 스크린샷 아님).",
      workflow: [
        "관계형 테이블 구조와 주문·고객 데이터 완전성을 검토합니다.",
        "고급 SQL로 매출 성과 지표를 산출합니다.",
        "고객을 코호트로 묶어 시간 경과에 따른 유지율을 측정합니다.",
        "분석 결과를 비즈니스 KPI 요약으로 통합합니다."
      ],
      implementation: [
        "매출 분해, 코호트 유지율, 비즈니스 KPI 산출을 위한 고급 SQL 쿼리."
      ],
      model: "Olist 스키마는 주문(orders)을 상품 항목(order_items), 결제(order_payments), 리뷰(order_reviews) 레코드와 연결합니다. 아래 ERD에서 관계형 모델을 확인할 수 있습니다.",
      evidenceCaptions: [
        "Olist SQL Analytics 저장소의 엔터티 관계도 (ERD)",
        "저장소에 공개된 고객 코호트 유지율 매트릭스"
      ],
      decisions: [
        {
          decision: "SQL 우선(SQL-first) 분석 계층",
          rationale: "코호트 및 KPI 집계를 SQL에서 직접 수행하면 재현 가능하고 투명한 지표 로직을 유지할 수 있으며 Tableau나 Power BI 같은 BI 도구와 바로 연결됩니다."
        }
      ],
      validation: "분석에 앞서 주문, 주문 항목, 결제, 리뷰 4개 테이블 전반에서 배송 완료 주문의 정합성(order coverage check)을 대사 검증했습니다.",
      outcome: "공개된 코호트 분석 결과, 첫 구매 이후 고객 유지율이 급격히 하락하는 패턴이 확인되어 구매 후 고객 참여(post-purchase engagement) 전략 점검의 근거를 제시합니다.",
      businessValue: "비즈니스 및 마케팅 이해관계자에게 총매출 이상의 고객 생애주기 의사결정을 위한 유지율 가시성을 제공합니다.",
      limitations: "분석 결과는 Olist 데이터셋 내 행동을 설명하며, 별도의 유지 개입(retention intervention) 효과를 측정하지는 않습니다."
    },

    "aws-sql-database-analytics": {
      title: "AWS 기반 SQL 데이터베이스 분석",
      nameEn: "AWS SQL Database Analytics",
      category: "데이터 엔지니어링",
      collection: "비즈니스 분석 & 데이터 인텔리전스",
      short: "AWS 환경에서 관계형 설계, 정규화 및 비즈니스 SQL 쿼리를 수행한 클라우드 데이터베이스 실습 프로젝트입니다.",
      imageAlt: "AWS 기반 SQL 데이터베이스 분석",
      snapshot: {
        problem: "클라우드 환경에서 관계형 데이터베이스 설계와 SQL 쿼리를 실무적으로 적용하는 것이 목표입니다.",
        built: "스키마 설계와 비즈니스 쿼리를 다루는 구조화된 SQL 데이터베이스 분석 실습.",
        validation: "세부 쿼리 결과는 저장소 직접 확인 대기 중입니다.",
        value: "실용적인 클라우드 SQL 및 관계형 모델링 기반 역량을 강화합니다."
      },
      overview: "AWS 환경에서 관계형 설계, 정규화 및 비즈니스 SQL 쿼리를 다룬 클라우드 데이터베이스 분석 실습 프로젝트입니다.",
      limitations: "구체적인 AWS 서비스 구성, 쿼리 결과 및 스크린샷은 저장소에서 직접 검증되기 전까지 생략됩니다."
    },

    "tableau-visualization-projects": {
      title: "Tableau 데이터 시각화 프로젝트",
      nameEn: "Tableau Visualization Projects",
      category: "BI & 분석",
      collection: "비즈니스 분석 & 데이터 인텔리전스",
      short: "스포츠 및 글로벌 개발 데이터를 탐색적으로 시각화한 인터랙티브 Tableau 대시보드 프로젝트 모음입니다.",
      imageAlt: "Tableau 데이터 시각화 프로젝트",
      snapshot: {
        problem: "다차원 원천 데이터셋은 인터랙티브 시각 탐색을 통해 더 명확히 이해할 수 있습니다.",
        built: "스포츠 및 글로벌 개발 주제를 다룬 Tableau 시각화 대시보드 모음.",
        validation: "대시보드 스크린샷은 직접 내보내기 대기 중입니다.",
        value: "접근성 높은 인터랙티브 시각화를 통해 추세와 비교 결과를 효과적으로 전달합니다."
      },
      overview: "스포츠 및 글로벌 개발 데이터셋을 시각화한 인터랙티브 Tableau 대시보드 프로젝트 모음입니다.",
      limitations: "워크북 스크린샷 및 데이터셋 출처는 저장소에서 직접 검증되기 전까지 생략됩니다."
    },

    "sap-s4hana-labs": {
      title: "SAP S/4HANA 실습 프로젝트",
      nameEn: "SAP S/4HANA Labs",
      category: "BI & 분석",
      collection: "비즈니스 분석 & 데이터 인텔리전스",
      short: "Global Bike 시나리오를 활용해 SAP S/4HANA의 엔드투엔드 비즈니스 프로세스를 실습한 ERP 프로젝트입니다.",
      imageAlt: "SAP S/4HANA 실습 프로젝트",
      snapshot: {
        problem: "엔터프라이즈 트랜잭션이 여러 비즈니스 기능 전반에서 운영 데이터를 생성하는 방식을 이해합니다.",
        built: "구조화된 SAP S/4HANA Global Bike ERP 실습 프로젝트.",
        validation: "실습 문서는 저장소 직접 확인 대기 중입니다.",
        value: "애널리틱스 엔지니어링을 실제 엔터프라이즈 ERP 프로세스 흐름과 연결합니다."
      },
      overview: "Global Bike를 활용해 SAP S/4HANA의 비즈니스 프로세스를 실습한 ERP 프로젝트입니다.",
      limitations: "개별 모듈 산출물 및 스크린샷은 저장소에서 직접 검증되기 전까지 생략됩니다."
    },

    "jfk-airport-flight-delay-analysis": {
      title: "JFK 공항 항공편 지연 분석",
      nameEn: "JFK Flight Delay Analysis",
      category: "BI & 분석",
      collection: "추가 분석 프로젝트",
      short: "JFK 공항 항공편 데이터를 웹 스크래핑으로 수집해 항공사·계절별 지연 패턴을 탐색적으로 분석한 프로젝트입니다.",
      imageAlt: "JFK 공항 항공편 지연 분석",
      snapshot: {
        Problem: "원천 운항 일정만으로는 항공사별·계절별 지연 패턴을 한눈에 파악하기 어렵습니다.",
        "What Was Built": "탐색적 지연 분석과 결합한 Python 웹 스크래핑 스크립트.",
        Validation: "공개 GitHub 저장소 직접 확인.",
        "Business Value": "비정형 외부 데이터를 수집해 구조화된 분석으로 전환하는 역량을 보여줍니다.",
        problem: "원천 운항 일정만으로는 항공사별·계절별 지연 패턴을 한눈에 파악하기 어렵습니다.",
        built: "탐색적 지연 분석과 결합한 Python 웹 스크래핑 스크립트.",
        validation: "공개 GitHub 저장소 직접 확인.",
        value: "비정형 외부 데이터를 수집해 구조화된 분석으로 전환하는 역량을 보여줍니다."
      },
      overview: "웹 스크래핑으로 JFK 공항 항공편 레코드를 수집하고 항공사 및 계절별 지연 패턴을 분석한 검증된 공개 저장소입니다.",
      problem: "깔끔한 공개 API가 없을 때 분석가는 탐색적 분석에 앞서 외부 웹 데이터를 안정적으로 추출·정제·구조화해야 합니다.",
      objectives: [
        "웹 스크래핑으로 JFK 공항 항공편 데이터를 수집합니다.",
        "항공사별 및 계절별 지연 경향을 탐색합니다."
      ],
      dataSources: "웹 스크래핑으로 수집한 JFK 공항 항공편 레코드 (정확한 수집 기간은 저장소에 문서화됨).",
      architecture: "Python 웹 스크래핑 및 탐색적 데이터 분석(EDA) 스크립트.",
      workflow: [
        "원천 JFK 공항 항공편 레코드를 스크래핑합니다.",
        "수집된 필드를 정제하고 구조화합니다.",
        "항공사 및 계절별 지연 분포를 탐색합니다."
      ],
      outcome: "공개 저장소 URL(JFK-Airport-Web-Scraping)이 직접 확인되었습니다. 정확한 지연 비율이나 레코드 수는 직접 점검 전까지 기재하지 않습니다.",
      businessValue: "반정형 웹 소스에서의 실용적인 데이터 수집과 탐색적 운영 분석 역량을 보여줍니다.",
      limitations: "웹 스크래핑 스냅샷은 수집 시점과 소스 마크업에 의존하며, 정확한 지연 수치는 추후 수동 가져오기가 필요합니다."
    },

    "bitcoin-price-regression": {
      title: "비트코인 가격 회귀 분석",
      nameEn: "Bitcoin Price Regression",
      category: "AI & 머신러닝",
      collection: "추가 분석 프로젝트",
      short: "과거 비트코인 가격 패턴과 통계적 관계를 탐색하는 회귀 분석 프로젝트입니다.",
      imageAlt: "비트코인 가격 회귀 분석",
      snapshot: {
        problem: "변동성이 큰 과거 자산 가격에서 통계적 관계를 평가합니다.",
        built: "비트코인 가격 시계열을 탐색하는 회귀 분석 저장소.",
        validation: "모델 지표는 저장소 직접 확인 대기 중입니다.",
        value: "기초 통계 모델링 및 탐색적 데이터 분석 역량을 보여줍니다."
      },
      overview: "과거 비트코인 가격 시계열과 통계적 관계를 검토하는 회귀 분석 프로젝트입니다.",
      limitations: "구체적인 회귀 지표, 표본 기간 및 차트는 저장소에서 직접 검증되기 전까지 생략됩니다."
    },

    "moneyball-analysis": {
      title: "머니볼 데이터 분석",
      nameEn: "Moneyball Analysis",
      category: "BI & 분석",
      collection: "추가 분석 프로젝트",
      short: "선수 가치, 팀 효율성 및 머니볼 스타일의 통계적 평가를 탐색하는 정량 야구 분석 프로젝트입니다.",
      imageAlt: "머니볼 데이터 분석",
      snapshot: {
        problem: "제한된 자원 하에서 저평가된 성과 기여 요인을 식별합니다.",
        built: "머니볼 영감을 받은 통계 기반 야구 분석 저장소.",
        validation: "세부 분석 결과는 저장소 직접 확인 대기 중입니다.",
        value: "자원 배분 의사결정에 정량 평가 프레임워크를 적용합니다."
      },
      overview: "머니볼 스타일의 통계적 평가를 통해 선수 가치와 팀 효율성을 탐색한 정량 야구 분석 프로젝트입니다.",
      limitations: "구체적인 통계 결과, 데이터셋 및 시각 자료는 저장소에서 직접 검증되기 전까지 생략됩니다."
    }
  };

  /* =========================================================================
     Complete Korean Localization for Interactive Visualizations (Phase 11)
     Narrative text ONLY — numeric arrays & metrics stay in project-viz-data.js
     ========================================================================= */
  var VIZ_KO = {
    "end-to-end-retail-data-warehouse": {
      intro: "문서화된 ETL 계보, 스타 스키마 PostgreSQL 웨어하우스, Power BI KPI 스냅샷, 검증 자료를 탐색해 보세요.",
      pipeline: {
        title: "인터랙티브 리테일 데이터 파이프라인",
        subtitle: "각 단계를 선택해 역할, 입출력, 기술 스택, 문서화된 검증 체크를 확인하세요.",
        evidenceLabel: "문서화된 파이프라인 계보",
        provenance: "img/retail-data-warehouse.jpg 및 저장소 문서(End-To-End-Retail-Data-Warehouse)에서 직접 도출했습니다. 실시간 실행 모니터링이 아닌 인터랙티브 문서 뷰입니다.",
        stages: [
          { step: "단계 01", name: "원천 적재 (Raw Ingestion)", purpose: "정제 규칙을 적용하기 전에 Online Retail 트랜잭션 데이터셋을 원천 PostgreSQL 테이블에 적재합니다.", inputs: "Online Retail 트랜잭션 데이터셋", outputs: "online_retail_raw 테이블", validation: "하위 계층 대사(reconciliation)를 위해 원천 구조를 그대로 보존합니다." },
          { step: "단계 02", name: "스테이징 및 정제", purpose: "스키마를 표준화하고 레코드를 정제·중복 제거하며 반품 여부 플래그(is_return)를 파생합니다.", inputs: "online_retail_raw", outputs: "online_retail_clean", validation: "파이프라인 다이어그램에 문서화된 스키마 표준화, 중복 제거, 반품 플래그 파생." },
          { step: "단계 03", name: "스타 스키마 웨어하우스", purpose: "트랜잭션 팩트와 설명형 날짜·고객·상품 차원을 단일 진실 공급원(Single Source of Truth)으로 분리합니다.", inputs: "online_retail_clean", outputs: "fact_sales, dim_date, dim_customer, dim_product", validation: "data_operations/90_tests에 문서화된 팩트 수준 유효성 체크 및 계층 간 대사." },
          { step: "단계 04", name: "분석 데이터 마트", purpose: "반복 가능한 분석 쿼리를 단순화하도록 큐레이션된 KPI 및 세분화 테이블을 패키징합니다.", inputs: "스타 스키마 웨어하우스 테이블", outputs: "customer_segments (및 다이어그램상 계획된 KPI 마트)", validation: "웨어하우스 계층 간 KPI 일관성 체크 (data_operations/90_tests)." },
          { step: "단계 05", name: "BI 및 활용", purpose: "경영진 KPI 모니터링과 매출·고객·반품 분석을 비즈니스 이해관계자에게 제공합니다.", inputs: "분석 마트 및 웨어하우스 뷰", outputs: "경영진 KPI 대시보드, 매출·반품 분석", validation: "assets/evidence/retail-powerbi.png에 게시된 Power BI 스냅샷 확인 완료." }
        ]
      },
      architecture: {
        title: "웨어하우스 아키텍처 탐색기",
        subtitle: "컴포넌트를 선택하면 연결된 데이터 의존성이 강조되고 구현 노트를 볼 수 있습니다.",
        evidenceLabel: "검증된 아키텍처 다이어그램",
        provenance: "저장된 파이프라인 다이어그램과 ERD 스크린샷에 근거했습니다. 외부 클라우드 서비스나 미검증 오케스트레이터는 추가하지 않았습니다.",
        nodes: {
          src: { label: "Online Retail 데이터", sub: "원천 트랜잭션", role: "소스", summary: "원천 계층으로 유입되는 운영 리테일 트랜잭션 레코드.", details: "웨어하우스 수집 단계로 들어오는 Online Retail 트랜잭션 데이터셋으로 문서화됨." },
          raw_tbl: { label: "RAW 계층", sub: "online_retail_raw", role: "수집", summary: "PostgreSQL에 원천 운영 레코드를 보존하는 랜딩 테이블.", details: "변환 실행 전에 원천 데이터를 격리해 하위 행 수를 대사 검증할 수 있게 함." },
          stg: { label: "STAGING 계층", sub: "online_retail_clean", role: "변환", summary: "스키마 표준화, 정제, 중복 제거, 반품 플래그 파생을 수행합니다.", details: "차원 키 할당 준비가 완료된 정제·형변환 레코드를 생성합니다." },
          dwh: { label: "코어 웨어하우스", sub: "스타 스키마 (PG)", role: "모델링", summary: "fact_sales를 dim_date, dim_customer, dim_product와 연결한 PostgreSQL 스타 스키마.", details: "설명형 속성 중복을 줄이고 SQL 조인 경로를 명확히 합니다." },
          tests: { label: "품질 테스트", sub: "data_operations/90_tests", role: "검증", summary: "팩트 유효성, 계층 간 대사, KPI 일관성을 점검하는 SQL 테스트.", details: "공개 저장소의 data_operations/90_tests 디렉터리에 구성됨." },
          marts: { label: "분석 마트", sub: "customer_segments", role: "집계", summary: "세분화 및 KPI 리포팅을 지원하는 재사용 가능 분석 마트.", details: "다이어그램에 customer_segments 및 계획된 KPI 마트가 표기됨." },
          bi: { label: "BI 및 리포팅", sub: "Power BI / Tableau", role: "활용", summary: "매출, 주문, 고객, AOV, 반품을 다루는 경영진 KPI 대시보드.", details: "assets/evidence/retail-powerbi.png에 Power BI 결과 캡처됨." }
        },
        edges: ["적재", "표준화·정제", "스타 스키마 적재", "검증", "마트 큐레이션", "KPI 제공"]
      },
      erd: {
        title: "리테일 스타 스키마 ERD 탐색기",
        subtitle: "검증된 Power BI/웨어하우스 ERD의 4개 테이블, 컬럼, 데이터 유형, 키 관계를 확인하세요.",
        evidenceLabel: "검증된 스키마 스크린샷",
        provenance: "assets/evidence/retail-erd.png에서 직접 옮겼습니다 (A·Z = 텍스트, 123 = 숫자, 시계 = 날짜, 체크 = 불리언). 인증 정보나 샘플 행은 포함하지 않았습니다.",
        tables: {
          fact_sales: { roleLabel: "팩트 테이블", description: "주문 품목 레코드를 날짜·고객·상품 차원과 연결하는 핵심 매출 팩트 테이블." },
          dim_customer: { roleLabel: "차원 테이블", description: "국가 수준 지리 맥락을 담는 고객 차원." },
          dim_date: { roleLabel: "차원 테이블", description: "연, 분기, 월, 요일, 주말 분석을 지원하는 캘린더 차원." },
          dim_product: { roleLabel: "차원 테이블", description: "상품 코드(stock_code)를 상품 설명에 매핑하는 상품 차원." }
        }
      },
      analytics: {
        title: "경영진 KPI 스냅샷 (Power BI 출력)",
        subtitle: "저장소의 Power BI 대시보드 스크린샷에 기록된 최상위 KPI 수치입니다.",
        evidenceLabel: "검증된 BI 스크린샷",
        provenance: "assets/evidence/retail-powerbi.png에서 원문 그대로 옮겼습니다. 통화 단위와 정확한 리포팅 기준일은 스크린샷에 표기되어 있지 않으므로 MoM 비율은 표시된 스냅샷 상태로만 해석해야 합니다.",
        metrics: [
          { label: "매출 (Revenue)", note: "대표 합계 (스크린샷 내 단위 미표기)" },
          { label: "주문 수 (Orders)", note: "대시보드 카드 기준 건수" },
          { label: "고객 수 (Customers)", note: "대시보드 카드 기준 고객 수" },
          { label: "객단가 (AOV)", note: "보고된 평균 주문 금액 카드" },
          { label: "전월 대비 매출 변화 (MoM)", note: "스냅샷 기준 전월 대비 변동률" },
          { label: "전월 대비 주문 변화 (MoM)", note: "스냅샷 기준 전월 대비 변동률" }
        ]
      },
      evidence: [
        { title: "스타 스키마 조인 패턴 (검증된 ERD 기반 재구성)", note: "assets/evidence/retail-erd.png에서 확인된 정확한 테이블 및 컬럼명과 일치하는 예시 SQL 쿼리입니다." },
        { title: "데이터 품질 및 대사 검증 구조", note: "저장소는 data_operations/90_tests 아래에 팩트 유효성, 계층 간 대사, KPI 일관성 SQL 테스트를 구성합니다. 자동화 통과/실패 로그는 이 정적 사이트에 게시되어 있지 않습니다.", links: ["GitHub 저장소 보기 ↗", "ERD 스크린샷 열기 ↗", "Power BI 스크린샷 열기 ↗"] }
      ]
    },

    "ai-executive-kpi-intelligence-micro-saas": {
      intro: "컨테이너형 FastAPI + PostgreSQL + 비동기 LLM 리포팅 아키텍처와 검증된 엔드포인트 명세를 살펴보세요.",
      architecture: {
        title: "인터랙티브 시스템 아키텍처 탐색기",
        subtitle: "컴포넌트를 선택해 비즈니스 질문이 REST 요청에서 SQL 근거 경영진 인사이트로 흐르는 과정을 추적하세요.",
        evidenceLabel: "문서화된 아키텍처",
        provenance: "공개 저장소 메타데이터와 검증된 FastAPI 스크린샷(img/ai-kpi-intelligence.jpg)에만 근거했습니다. 미검증 클라우드 벤더나 벡터 DB는 포함하지 않았습니다.",
        nodes: {
          client: { label: "호출자 / Docs UI", sub: "HTTP POST JSON", role: "클라이언트", summary: "자연어 비즈니스 질문(예: \"지난달 매출이 왜 하락했나요?\")을 API로 전송합니다.", details: "POST /v1/ask-executive를 호출하는 FastAPI OpenAPI Swagger UI 스크린샷으로 확인됨." },
          api: { label: "FastAPI 서비스", sub: "POST /v1/ask-executive", role: "API 계층", summary: "요청 검증, x-api-key 헤더 인증, 응답 조율을 담당하는 REST API 계층.", details: "Docker 컨테이너 내 Python & FastAPI로 패키징됨. API 키 값은 보안을 위해 생략됨." },
          sql: { label: "PostgreSQL KPIs", sub: "SQL & 원인 분석 쿼리", role: "데이터 계층", summary: "PostgreSQL에 근거한 결정론적 SQL KPI 및 비즈니스 동인 계산.", details: "서술 요약 전에 수치 지표를 먼저 산출해 리포트의 근거를 유지합니다." },
          anom: { label: "이상 탐지 & 리스크", sub: "비동기 진단", role: "분석", summary: "비동기 작업 처리로 KPI 이상 징후와 운영 리스크를 식별합니다.", details: "상대적으로 느린 진단 및 LLM 생성을 동기식 요청 라우팅에서 분리합니다." },
          llm: { label: "LLM 요약 생성", sub: "mode: agent_llm", role: "AI 리포팅", summary: "구조화된 CFO 스타일의 executive_summary, key_findings, drivers, next_actions를 구성합니다.", details: "img/ai-kpi-intelligence.jpg에서 정확한 응답 스키마 확인됨." }
        },
        edges: ["질문 POST", "KPI SQL 실행", "진단 작업 전달", "구조화 지표", "이상 맥락", "final_report JSON"]
      },
      evidence: [
        { title: "검증된 엔드포인트 명세 — POST /v1/ask-executive (키 제거됨)", note: "img/ai-kpi-intelligence.jpg에서 구조를 가져왔습니다. 헤더 인증 키와 샘플 요청 ID는 보안을 위해 의도적으로 생략/마스킹했습니다." },
        { title: "저장소 및 근거 자료 링크", note: "자동화 테스트 커버리지, 프로덕션 지연 시간 벤치마크, 요청당 비용 지표는 포트폴리오에 게시되어 있지 않습니다.", links: ["GitHub 저장소 보기 ↗", "FastAPI 스크린샷 열기 ↗"] }
      ]
    },

    "olist-sql-analytics": {
      intro: "pgAdmin의 PostgreSQL 18 관계형 스키마를 탐색하고 실제 고객 코호트 유지율 매트릭스를 확인해 보세요.",
      erd: {
        title: "Olist 관계형 ERD 탐색기 (PostgreSQL 18)",
        subtitle: "테이블을 필터링하거나 선택해 기본 키, 외래 키, 정확한 컬럼 타입, 주문 관계를 확인하세요.",
        evidenceLabel: "검증된 pgAdmin ERD",
        provenance: "assets/evidence/olist-erd.png(olist_db의 olist 스키마)에서 직접 옮겼습니다. 컬럼명은 원본 Olist 철자(product_name_lenght 등)를 그대로 보존합니다. 참고: geolocation은 pgAdmin 테이블 트리(총 9개)에 있으나 ERD 캔버스에는 그려져 있지 않습니다.",
        tables: {
          orders: { roleLabel: "핵심 엔터티", description: "고객, 주문 항목, 결제, 리뷰를 연결하는 중심 주문 생애주기 테이블." },
          order_reviews: { roleLabel: "관계 테이블", description: "주문별 고객 리뷰 점수, 코멘트, 작성·응답 타임스탬프." },
          customers: { roleLabel: "차원 테이블", description: "고객 식별자(주문 단위 및 고유 ID)와 도시·주 위치 필드." },
          order_payments: { roleLabel: "관계 테이블", description: "주문별 결제 순번, 결제 수단, 할부 개월 수, 결제 금액." },
          order_items: { roleLabel: "주문 품목", description: "품목별 가격, 배송비, 출하 기한, 판매자·상품 연결." },
          sellers: { roleLabel: "차원 테이블", description: "판매자 식별자와 도시·주 위치 속성." },
          products: { roleLabel: "차원 테이블", description: "카테고리, 무게, 크기 등 상품 카탈로그 속성." },
          product_category_name_translation: { roleLabel: "참조 테이블", description: "포르투갈어 카테고리명을 영어로 매핑하는 룩업 테이블." }
        }
      },
      analytics: {
        title: "고객 코호트 유지율 탐색기 (m0–m6)",
        subtitle: "첫 구매 연도별로 필터링하고 히트맵 매트릭스와 리텐션 커브를 전환하거나 셀을 선택해 정확한 코호트 규모와 유지율을 확인하세요.",
        evidenceLabel: "검증된 쿼리 출력",
        provenance: "assets/evidence/olist-cohort.png(pgAdmin 4 Data Output)의 23개 행(2016-09-01~2018-08-01), cohort_customers 수, m0–m6 비율, null 항목을 원문 그대로 옮겼습니다. 참고: 2016-12-01 코호트(n = 1)는 단일 재구매 고객이므로 m1 = 100.0%로 표시됩니다."
      },
      evidence: [
        { title: "근거 및 검증 자료 링크", note: "KPI 및 코호트 분석 전에 orders, order_items, order_payments, order_reviews 4개 테이블 전반의 배송 완료 주문 범위를 대사 검증했습니다.", links: ["GitHub 저장소 보기 ↗", "전체 ERD 스크린샷 열기 ↗", "코호트 매트릭스 스크린샷 열기 ↗"] }
      ]
    },

    "ai-warehouse-shipment-forecasting": {
      intro: "검증된 롤링 1주 WAPE 벤치마크 비교, 예측 워크플로, 평가 한계를 확인해 보세요.",
      architecture: {
        title: "예측 연구 및 탐색 아키텍처",
        subtitle: "컴포넌트를 선택해 문서화된 Python 예측 엔진과 Streamlit 인터페이스를 확인하세요.",
        evidenceLabel: "문서화된 아키텍처",
        provenance: "공개 저장소 요약(Ai-Warehouse-Shipment-Forecasting)에만 근거했습니다. 미검증 피처 스토어나 라이브 배포 파이프라인은 추가하지 않았습니다.",
        nodes: {
          hist: { label: "과거 수요 데이터", sub: "2016년 동일 51주", role: "데이터 입력", summary: "캡스톤 롤링 평가에 사용된 과거 물류창고 주문 수요 시계열.", details: "2016년 동일 51주 구간을 평가 대상으로 사용." },
          eng: { label: "Python 연구 엔진", sub: "XGBoost vs. Naive", role: "모델링", summary: "XGBoost와 나이브 기준선의 롤링 1주 총수요 예측을 비교 실행합니다.", details: "과거 데이터 기준 WAPE 비교 지표를 산출합니다." },
          eval: { label: "백테스트 평가", sub: "WAPE 비교", role: "검증", summary: "동일 주차 기준 총수요 오차 평가: 12.48%(XGBoost) vs. 19.00%(Naive).", details: "주의: 2016년 구간이 재사용되었고 초기 폴드가 모델 선택에 활용됨." },
          ui: { label: "Streamlit 앱", sub: "연구 인터페이스", role: "인터페이스", summary: "과거 예측 실험을 탐색하기 위한 인터랙티브 UI.", details: "공개 Render 링크가 프로젝트 메타데이터에 문서화됨 (유휴 시 절전/타임아웃 가능)." }
        },
        edges: ["주별 수요", "롤링 1주 예측", "결과 탐색"]
      },
      aiMl: {
        title: "롤링 1주 WAPE 벤치마크",
        subtitle: "2016년 동일 51주 기준 총수요 예측 오차 (WAPE가 낮을수록 총괄 백분율 오차가 작음).",
        evidenceLabel: "검증된 평가 지표",
        provenance: "js/projects-data.js의 검증된 프로젝트 평가 기록에서 원문 그대로 인용했습니다. 과거 총수요 예측에만 해당하며 실제 운영 비용 절감은 측정되지 않았습니다.",
        bars: ["XGBoost (롤링 1주)", "나이브 기준선"],
        deltaText: "2016년 동일 51주 기준 나이브 기준선 대비 −6.52%p 감소",
        limitations: [
          "2016년 평가 구간이 재사용되었고 초기 폴드가 모델 선택에 활용되었습니다.",
          "오차 감소는 과거 총수요 예측 기준이며 실제 프로덕션 정확도를 의미하지 않습니다.",
          "하위 물류창고 인력 배치 또는 운영 비용 절감액은 측정되지 않았습니다."
        ]
      },
      evidence: [
        { title: "저장소 및 라이브 데모 링크", note: "주차별 예측 대 실제 CSV 시계열이 정적 포트폴리오에 아직 게시되지 않아 가상 주별 선 그래프는 렌더링하지 않습니다.", links: ["GitHub 저장소 보기 ↗"] }
      ]
    },

    "baseball-live-analytics": {
      intro: "외부 스포츠 API, PostgreSQL 영속 계층, React 대시보드를 연결하는 풀스택 MLB 분석 아키텍처를 살펴보세요.",
      architecture: {
        title: "풀스택 실시간 분석 아키텍처",
        subtitle: "컴포넌트를 선택해 실시간 경기 상태, 투구별 데이터, 로스터 맥락이 브라우저까지 전달되는 흐름을 확인하세요.",
        evidenceLabel: "문서화된 아키텍처",
        provenance: "프로젝트 설명과 검증된 대시보드 스크린샷(img/baseball-live-analytics.jpg)에서 도출했습니다. 코드에서 확인되지 않은 외부 API 벤더명은 생략했습니다.",
        nodes: {
          ext: { label: "MLB Stats APIs", sub: "실시간 피드 & 로스터", role: "외부 소스", summary: "실시간 경기 상태, 투구별 이벤트, 선수·팀 통계, 트레이드 정보를 제공합니다.", details: "정확한 엔드포인트 경로는 공개 저장소 연결 대기 중." },
          api: { label: "FastAPI 백엔드", sub: "Python REST API", role: "서비스 계층", summary: "실시간 경기, 투구, 트레이드 엔드포인트를 수집·구조화·제공합니다.", details: "외부 API 수집 로직을 브라우저 렌더링에서 분리합니다." },
          pg: { label: "PostgreSQL DB", sub: "구조화 통계", role: "영속 계층", summary: "빠른 조회를 위해 선수·팀·경기 통계를 구조화해 저장합니다.", details: "스키마 DDL은 정적 포트폴리오에 게시되어 있지 않음." },
          react: { label: "React 프런트엔드", sub: "커맨드 센터 UI", role: "프레젠테이션", summary: "실시간 경기, 9분할 타자 핫존(wOBA), 투구 시퀀스, 선택 투구 상세 정보를 렌더링합니다.", details: "img/baseball-live-analytics.jpg에서 UI 확인됨." }
        },
        edges: ["REST 피드", "통계 저장", "이력 조회", "JSON API"]
      },
      evidence: [
        { title: "문서화된 대시보드 모듈 (검증된 스크린샷 기준)", note: "img/baseball-live-analytics.jpg에서 확인된 내비게이션 및 분석 패널: Live Games(Realtime / Today's Games / By Date), Batter Hot Zone(9-zone wOBA), Pitch Sequence(Attack Score, Threat, Confidence), Selected Pitch Details(Zone, Spin rate, Horizontal/Vertical break), Standings, Predictions, Probable Pitchers, Draft, Trades, Ballpark Intelligence, Prospects, Minor League. 지연 시간 및 데이터 최신성 벤치마크는 공개되어 있지 않습니다.", links: ["대시보드 스크린샷 열기 ↗"] }
      ]
    },

    "scientific-literature-research-framework": {
      intro: "문서화된 하이브리드 정보검색 및 근거 기반 RAG 워크플로를 확인해 보세요.",
      pipeline: {
        title: "하이브리드 검색 & RAG 워크플로",
        subtitle: "공개 GitHub 프로필 README를 기반으로 한 개념적 단계 안내입니다. 벤치마크 점수(Recall@K, MRR, NDCG)는 검증된 로그에서 가져오기 전까지 생략됩니다.",
        evidenceLabel: "개념적 워크플로",
        provenance: "GitHub 프로필 README 요약에서 도출했습니다. 실시간 검색 데모가 아닙니다.",
        stages: [
          { step: "단계 01", name: "문서 색인화", purpose: "어휘 검색 및 시맨틱 검색 실험을 위해 과학 논문을 준비합니다.", inputs: "과학 문헌 코퍼스", outputs: "검색 가능한 어휘·시맨틱 색인", validation: "README에 재현 가능한 평가 워크플로 명시됨." },
          { step: "단계 02", name: "어휘 & 하이브리드 랭킹", purpose: "시맨틱·하이브리드 검색 전략을 고전적 BM25 및 TF-IDF 기준선과 직접 비교합니다.", inputs: "연구 질의", outputs: "순위화된 후보 단락", validation: "기준선 비교 방법론 문서화됨; 수치 점수는 추후 내보내기 예정." },
          { step: "단계 03", name: "근거 기반 RAG & 인용", purpose: "검색된 근거에 대한 인용 검증을 강제하면서 논문 비교 결과를 종합합니다.", inputs: "인용이 포함된 상위 랭크 단락", outputs: "인용 기반 연구 비교 결과", validation: "README에 근거 검증 단계 문서화됨." }
        ]
      },
      missingNotice: "정량 검색 벤치마크(Recall@K, MRR, NDCG)와 직접 저장소 URL이 아직 포트폴리오에 게시되지 않아 벤치마크 막대 그래프는 의도적으로 생략했습니다."
    },

    "customer-churn-decision-analytics": {
      intro: "예측 결과를 고객 유지 타기팅과 연결하는 비용 민감 이탈 의사결정 워크플로를 확인해 보세요.",
      pipeline: {
        title: "비용 민감 이탈 모델링 워크플로",
        subtitle: "예측적 이탈 모델링이 비대칭 유지 비용과 어떻게 정렬되는지 보여주는 개념적 안내입니다.",
        evidenceLabel: "개념적 워크플로",
        provenance: "검증된 저장소 메타데이터(Customer-Churn-Decision-Analytics)에서 도출했습니다. ROC-AUC, 혼동 행렬, 수익 곡선 차트는 저장소 노트북에서 원문 그대로 내보내기 전까지 생략됩니다.",
        stages: [
          { step: "단계 01", name: "피처 준비", purpose: "지도 학습 이탈 분류를 위해 고객 수준 피처를 준비합니다.", inputs: "고객 이탈 레코드", outputs: "모델링 피처 테이블", validation: "정확한 데이터셋 출처 및 분할 방식 점검 대기 중." },
          { step: "단계 02", name: "이탈 예측", purpose: "고객 이탈 위험 확률을 추정합니다.", inputs: "준비된 피처", outputs: "이탈 위험 점수", validation: "ROC-AUC / F1 수치는 노트북 내보내기 대기 중." },
          { step: "단계 03", name: "비용 민감 임계값 설정", purpose: "오탐 vs. 미탐의 비대칭 비즈니스 비용 하에서 유지 개입 임계값을 평가합니다.", inputs: "이탈 점수 + 비용 가정", outputs: "고객 유지 타기팅 전략", validation: "공개 메타데이터에 실측 유지율 상승폭이 보고되지 않음." }
        ]
      },
      missingNotice: "혼동 행렬, ROC 커브, 기대 수익 수치가 저장소에서 아직 내보내지지 않아 정량 차트는 의도적으로 생략했습니다."
    },

    "epl-team-style-match-prediction": {
      intro: "2단계 비지도 플레이 스타일 프로파일링 및 경기 예측 워크플로를 확인해 보세요.",
      pipeline: {
        title: "PCA, 클러스터링 & 예측 워크플로",
        subtitle: "검증된 공개 EPL 분석 저장소의 개념적 단계 안내입니다.",
        evidenceLabel: "개념적 워크플로",
        provenance: "검증된 GitHub 저장소 메타데이터(EPL-Team-Style-Analysis-Match-Prediction-System)에서 도출했습니다. 실루엣 점수나 경기 예측 정확도는 임의로 생성하지 않습니다.",
        stages: [
          { step: "단계 01", name: "팀 경기 통계", purpose: "차원 축소와 모델링을 위해 팀 단위 경기 통계를 정리합니다.", inputs: "EPL 팀 및 경기 통계", outputs: "정규화 피처 행렬", validation: "정확한 시즌 범위 노트북 검증 대기 중." },
          { step: "단계 02", name: "PCA & 클러스터링", purpose: "PCA로 피처 공선성을 줄이고 구단을 해석 가능한 전술 클러스터로 그룹화합니다.", inputs: "정규화 피처 행렬", outputs: "팀 스타일 클러스터", validation: "실루엣 점수 / 설명 분산 내보내기 대기 중." },
          { step: "단계 03", name: "경기 예측", purpose: "전술 스타일 맥락을 경기 예측 평가에 반영합니다.", inputs: "경기 및 스타일 피처", outputs: "경기 결과 예측", validation: "교차 검증 정확도 노트북 내보내기 대기 중." }
        ]
      },
      missingNotice: "PCA 산점도, 클러스터 프로파일, 교차 검증 지표가 아직 포트폴리오에 게시되지 않아 검증된 근거만 유지하기 위해 생략했습니다."
    },

    "jfk-airport-flight-delay-analysis": {
      intro: "항공사 및 계절별 지연 패턴 분석을 위한 웹 스크래핑·EDA 워크플로를 확인해 보세요.",
      pipeline: {
        title: "스크래핑 & 지연 EDA 워크플로",
        subtitle: "검증된 JFK-Airport-Web-Scraping 저장소의 개념적 단계 안내입니다.",
        evidenceLabel: "개념적 워크플로",
        provenance: "검증된 GitHub 저장소 메타데이터에서 도출했습니다. 정확한 지연 비율과 스크래핑 건수는 원문 내보내기 전까지 생략됩니다.",
        stages: [
          { step: "단계 01", name: "웹 스크래핑", purpose: "Python 스크립트로 웹 소스에서 JFK 공항 항공편 레코드를 수집합니다.", inputs: "공개 웹 운항 페이지", outputs: "원천 스크래핑 레코드", validation: "수집 시점의 소스 마크업 구조에 의존." },
          { step: "단계 02", name: "정제 & 구조화", purpose: "스크래핑된 필드를 탐색적 분석용 테이블 컬럼으로 변환합니다.", inputs: "원천 스크래핑 레코드", outputs: "구조화 항공 지연 데이터셋", validation: "정확한 행 수 노트북 검증 대기 중." },
          { step: "단계 03", name: "지연 패턴 EDA", purpose: "항공사별 및 계절별 지연 경향을 탐색합니다.", inputs: "구조화 항공 지연 데이터셋", outputs: "요약 지연 패턴", validation: "검증된 노트북 내보내기 대기 중으로 지연 차트 생략." }
        ]
      },
      missingNotice: "검증된 항공사/계절별 지연 CSV 출력이 아직 포트폴리오에 게시되지 않아 정량 지연 차트는 렌더링하지 않습니다."
    }
  };

  /* Tech Stack evidence card translations */
  var TECH_EVIDENCE_KO = {
    "Public work": "공개 프로젝트",
    "Listed tool": "보유 기술",
    "Hands-on labs": "실습 프로젝트",
    "Implements the forecasting research workflow and API services.": "수요 예측 연구 워크플로 및 API 서비스를 구현합니다.",
    "Builds reporting metrics, cohort analysis, and repeatable warehouse transformations.": "리포팅 지표, 코호트 분석, 재현 가능한 웨어하우스 변환을 구축합니다.",
    "Statistical computing and exploratory data analysis.": "통계 컴퓨팅 및 탐색적 데이터 분석.",
    "Tabular data cleaning, reshaping, and aggregation in Python.": "Python 기반 테이블 데이터 정제, 변환 및 집계.",
    "Numerical arrays and vectorized operations in Python.": "Python 기반 수치 배열 및 벡터화 연산.",
    "Tools for the EPL clustering and principal component analysis workflow.": "EPL 클러스터링 및 주성분 분석(PCA) 워크플로에 활용.",
    "The KPI project documents LLM-assisted reporting. The research framework documents retrieval-grounded answers.": "KPI 프로젝트의 LLM 보조 리포팅 및 연구 프레임워크의 검색 근거 기반 응답에 문서화되어 있습니다.",
    "Deep learning framework listed in the public IDC robustness research project.": "공개 IDC 강건성 연구 프로젝트에 등재된 딥러닝 프레임워크.",
    "Forecasts demand and groups football teams by playing style.": "수요 예측 및 축구 팀 플레이 스타일 군집화에 활용.",
    "Stores the dimensional retail model and supports repeatable Olist analysis.": "차원 리테일 모델을 저장하고 재현 가능한 Olist 분석을 지원합니다.",
    "Relational database for SQL queries and application storage.": "SQL 쿼리 및 애플리케이션 저장용 관계형 데이터베이스.",
    "Relational database with a MySQL-compatible SQL interface.": "MySQL 호환 SQL 인터페이스를 제공하는 관계형 데이터베이스.",
    "Exposes API endpoints for baseball analytics and KPI reporting.": "야구 분석 및 KPI 리포팅용 API 엔드포인트를 제공합니다.",
    "Presents live game, roster, and pitch-level views in the baseball application.": "야구 애플리케이션에서 실시간 경기, 로스터, 투구별 화면을 제공합니다.",
    "Packages the KPI service and its dependencies for reproducible execution.": "재현 가능한 실행을 위해 KPI 서비스와 의존성을 패키징합니다.",
    "Stages and standardizes raw retail records before publishing reporting tables.": "리포팅 테이블 발행 전에 원천 리테일 레코드를 스테이징하고 표준화합니다.",
    "Defines the retail fact and dimension model and the Olist entity relationships.": "리테일 팩트·차원 모델과 Olist 엔터티 관계를 정의합니다.",
    "Connects the sales fact table to descriptive dimensions for consistent reporting.": "일관된 리포팅을 위해 매출 팩트 테이블을 설명형 차원과 연결합니다.",
    "Integrates external game feeds and delivers analytical features through HTTP endpoints.": "외부 경기 피드를 통합하고 HTTP 엔드포인트로 분석 기능을 제공합니다.",
    "Provides an interface for exploring the warehouse forecasting research.": "물류창고 수요 예측 연구를 탐색할 수 있는 인터페이스를 제공합니다.",
    "Hands-on database practice covering relational design, normalization, and business queries.": "관계형 설계, 정규화, 비즈니스 쿼리를 다루는 데이터베이스 실습.",
    "Public demo hosting for the baseball application and warehouse forecast interface.": "야구 애플리케이션과 물류창고 예측 인터페이스의 공개 데모 호스팅.",
    "Shell and operating-system environment for development and deployment.": "개발 및 배포용 셸·운영체제 환경.",
    "Visualizes sports and global-development data in interactive dashboards.": "스포츠 및 글로벌 개발 데이터를 인터랙티브 대시보드로 시각화합니다.",
    "Presents executive metrics and operational performance from the retail warehouse.": "리테일 웨어하우스의 경영진 지표와 운영 성과를 시각화합니다.",
    "Spreadsheet calculations, data review, and business reporting.": "스프레드시트 계산, 데이터 검토 및 비즈니스 리포팅.",
    "Methodology": "방법론",
    "Concepts & methods": "개념 및 방법론",
    "Implements analytical workflows, forecasting pipelines, and backend data services.": "분석 워크플로, 수요 예측 파이프라인 및 백엔드 데이터 서비스를 구현합니다.",
    "Used for clustering, principal component analysis, and predictive modeling workflows.": "클러스터링, 주성분 분석(PCA) 및 예측 모델링 워크플로에 활용.",
    "Stores the dimensional retail model and supports repeatable Olist SQL analysis.": "차원 리테일 모델을 저장하고 재현 가능한 Olist SQL 분석을 지원합니다.",
    "Defines relational schemas, fact/dimension tables, and entity relationships.": "관계형 스키마, 팩트·차원 테이블 및 엔터티 관계를 정의합니다.",
    "Connects transactional fact tables to descriptive dimensions for consistent BI reporting.": "일관된 BI 리포팅을 위해 트랜잭션 팩트 테이블을 설명형 차원과 연결합니다.",
    "SQL transformations, data validation checks, and standardized measures for revenue, orders, and retention.": "매출, 주문, 고객 유지율을 위한 SQL 변환, 데이터 검증 체크 및 표준화 지표 정의.",
    "Documented in LLM-assisted KPI reporting and retrieval-grounded literature research.": "LLM 보조 KPI 리포팅 및 검색 근거 기반 문헌 연구에 문서화되어 있습니다.",
    "Deep learning framework listed in the public IDC Adversarial Robustness research project.": "공개 IDC Adversarial Robustness 연구 프로젝트에 등재된 딥러닝 프레임워크.",
    "Machine learning, deep learning, time-series forecasting, RAG, and explainable AI applied across portfolio research.": "포트폴리오 연구 전반에 적용된 머신러닝, 딥러닝, 시계열 예측, RAG 및 설명 가능한 AI.",
    "Spreadsheet calculations, data review, and reporting.": "스프레드시트 계산, 데이터 검토 및 리포팅.",
    "Defines measures for retail revenue, order performance, and customer retention.": "리테일 매출, 주문 성과, 고객 유지율 지표를 정의합니다.",
    "Hands-on ERP labs use Global Bike to practice business processes.": "Global Bike를 활용한 비즈니스 프로세스 ERP 실습.",
    "Accounting software for bookkeeping and financial workflows.": "장부 관리 및 재무 워크플로용 회계 소프트웨어.",
    "Tracks changes in the source history of published projects.": "공개 프로젝트의 소스 코드 변경 이력을 관리합니다.",
    "Hosts source, documentation, diagrams, and project history.": "소스 코드, 문서, 다이어그램, 프로젝트 이력을 호스팅합니다.",
    "Editor for application code, SQL scripts, and notebooks.": "애플리케이션 코드, SQL 스크립트, 노트북 편집기.",
    "Notebook-based exploration and analysis in the retail data project.": "리테일 데이터 프로젝트의 노트북 기반 탐색 및 분석."
  };

  function normalizeLang(val) {
    if (val === "ko" || val === "en") return val;
    return null;
  }

  function readSavedLang() {
    try {
      var v = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
      if (v) return v;
    } catch (e) {}
    try {
      return normalizeLang(window.sessionStorage.getItem(STORAGE_KEY));
    } catch (e) {}
    return null;
  }

  function writeSavedLang(lang) {
    var norm = normalizeLang(lang);
    if (!norm) return;
    try { window.localStorage.setItem(STORAGE_KEY, norm); } catch (e) {}
    try { window.sessionStorage.setItem(STORAGE_KEY, norm); } catch (e) {}
  }

  function getRouteContext() {
    var path = window.location.pathname || "/";
    var krMatch = path.match(/^(.*\/)kr\/(?:index\.html)?$/);
    if (krMatch) {
      return { path: path, basePrefix: krMatch[1], isKrHome: true, isEnHome: false, isHome: true };
    }
    var docLang = normalizeLang(document.documentElement.getAttribute("lang"));
    var isHomeDoc = Boolean(document.body && document.body.classList.contains("page-home"));
    var enMatch = path.match(/^(.*\/)(?:index\.html)?$/);
    if (enMatch && (isHomeDoc || path === "/" || path === "/index.html" || docLang === "en")) {
      // Only treat as EN homepage when NOT inside a known subpage folder
      var knownSub = /\/(?:projects|about|experience|education|certifications|tech-stack|expertise|contact)\//;
      if (!knownSub.test(path)) {
        return { path: path, basePrefix: enMatch[1], isKrHome: false, isEnHome: true, isHome: true };
      }
    }
    return { path: path, basePrefix: "/", isKrHome: false, isEnHome: false, isHome: false };
  }

  function detectLang() {
    var params = new URLSearchParams(window.location.search);
    var qLang = normalizeLang(params.get("lang"));
    var ctx = getRouteContext();
    var hash = window.location.hash || "";

    // Canonical homepage redirect if query disagrees with language-specific homepage HTML
    if (ctx.isEnHome && qLang === "ko") {
      writeSavedLang("ko");
      try {
        window.location.replace(ctx.basePrefix + "kr/" + hash);
      } catch (e) {}
      return "ko";
    }
    if (ctx.isKrHome && qLang === "en") {
      writeSavedLang("en");
      try {
        window.location.replace(ctx.basePrefix + hash);
      } catch (e) {}
      return "en";
    }

    // 1. Explicit ?lang= parameter takes precedence
    if (qLang) {
      writeSavedLang(qLang);
      return qLang;
    }

    // 2. Language-specific homepage route determines language
    if (ctx.isKrHome) {
      writeSavedLang("ko");
      return "ko";
    }
    if (ctx.isEnHome) {
      writeSavedLang("en");
      return "en";
    }

    // 3. Shared subpages without ?lang= inherit saved preference
    var saved = readSavedLang();
    if (saved) return saved;

    // 4. Fallback to document attribute or English default
    var docLang = normalizeLang(document.documentElement.getAttribute("lang"));
    return docLang || "en";
  }

  var currentLang = detectLang();

  function t(key, arg1, arg2) {
    var table = DICT[currentLang] || DICT.en;
    var val = table[key];
    if (typeof val === "function") return val(arg1, arg2);
    if (val !== undefined) return val;
    var fallback = DICT.en[key];
    if (typeof fallback === "function") return fallback(arg1, arg2);
    return fallback !== undefined ? fallback : key;
  }

  function buildLangUrl(targetLang) {
    var norm = normalizeLang(targetLang) || "en";
    var loc = window.location;
    var ctx = getRouteContext();
    var search = new URLSearchParams(loc.search);
    var hash = loc.hash || "";

    if (ctx.isEnHome) {
      return norm === "ko" ? "kr/" + hash : "./" + hash;
    }
    if (ctx.isKrHome) {
      return norm === "en" ? "../" + hash : "./" + hash;
    }

    if (norm === "ko") search.set("lang", "ko");
    else search.delete("lang");
    var qs = search.toString();
    return ctx.path + (qs ? "?" + qs : "") + hash;
  }

  function setMeta(selector, attr, content) {
    var node = document.querySelector(selector);
    if (node) node.setAttribute(attr, content);
  }

  function updateSeo(title, desc) {
    if (title) {
      document.title = title;
      setMeta('meta[property="og:title"]', "content", title);
    }
    if (desc) {
      setMeta('meta[name="description"]', "content", desc);
      setMeta('meta[property="og:description"]', "content", desc);
    }
  }

  function updateHreflang() {
    var head = document.head;
    if (!head) return;
    var ctx = getRouteContext();
    var enHref = ctx.isHome ? ORIGIN + "/" : ORIGIN + ctx.path;
    var koHref = ctx.isHome ? ORIGIN + "/kr/" : ORIGIN + ctx.path + "?lang=ko";

    [["en", enHref], ["ko", koHref], ["x-default", enHref]].forEach(function (pair) {
      var selector = 'link[rel="alternate"][hreflang="' + pair[0] + '"]';
      var existing = head.querySelector(selector);
      if (!existing) {
        existing = document.createElement("link");
        existing.setAttribute("rel", "alternate");
        existing.setAttribute("hreflang", pair[0]);
        head.appendChild(existing);
      }
      existing.setAttribute("href", pair[1]);
    });
  }


  /* Phase 13.4.9 — Accessible floating language switcher interactions */
  function initLanguageSwitchers() {
    var switchers = Array.prototype.slice.call(document.querySelectorAll(".language-switcher"));
    if (!switchers.length) return;
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function closeSwitcher(sw, restoreFocus) {
      if (!sw.open && !sw.classList.contains("is-open")) return;
      var summary = sw.querySelector("summary");
      if (summary) summary.setAttribute("aria-expanded", "false");
      sw.classList.remove("is-open");
      if (prefersReduced) {
        sw.classList.remove("is-closing");
        sw.open = false;
      } else {
        sw.classList.add("is-closing");
        window.clearTimeout(sw._langCloseTimer);
        sw._langCloseTimer = window.setTimeout(function () {
          sw.open = false;
          sw.classList.remove("is-closing");
        }, 200);
      }
      if (restoreFocus && summary) summary.focus();
    }

    function openSwitcher(sw) {
      window.clearTimeout(sw._langCloseTimer);
      sw.classList.remove("is-closing");
      switchers.forEach(function (other) {
        if (other !== sw) closeSwitcher(other, false);
      });
      var summary = sw.querySelector("summary");
      if (summary) summary.setAttribute("aria-expanded", "true");
      sw.open = true;
      window.requestAnimationFrame(function () {
        sw.classList.add("is-open");
      });
    }

    switchers.forEach(function (sw) {
      if (sw.getAttribute("data-lang-bound") === "true") return;
      sw.setAttribute("data-lang-bound", "true");
      var summary = sw.querySelector("summary");
      var items = Array.prototype.slice.call(sw.querySelectorAll(".language-menu a"));

      if (summary) {
        summary.addEventListener("click", function (ev) {
          ev.preventDefault();
          if (sw.open && !sw.classList.contains("is-closing")) {
            closeSwitcher(sw, false);
          } else {
            openSwitcher(sw);
          }
        });
        summary.addEventListener("keydown", function (ev) {
          if (ev.key === "ArrowDown") {
            ev.preventDefault();
            openSwitcher(sw);
            if (items[0]) items[0].focus();
          }
        });
      }

      items.forEach(function (item, idx) {
        item.addEventListener("keydown", function (ev) {
          if (ev.key === "ArrowDown") {
            ev.preventDefault();
            items[(idx + 1) % items.length].focus();
          } else if (ev.key === "ArrowUp") {
            ev.preventDefault();
            items[(idx - 1 + items.length) % items.length].focus();
          } else if (ev.key === "Home") {
            ev.preventDefault();
            items[0].focus();
          } else if (ev.key === "End") {
            ev.preventDefault();
            items[items.length - 1].focus();
          } else if (ev.key === "Escape") {
            ev.preventDefault();
            closeSwitcher(sw, true);
          }
        });
      });
    });

    document.addEventListener("click", function (ev) {
      switchers.forEach(function (sw) {
        if (!sw.contains(ev.target)) closeSwitcher(sw, false);
      });
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key !== "Escape") return;
      switchers.forEach(function (sw) {
        if (sw.open) closeSwitcher(sw, true);
      });
    });

    document.querySelectorAll("[data-menu-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchers.forEach(function (sw) {
          closeSwitcher(sw, false);
        });
      });
    });
  }

  function rewriteSwitcherLinks() {
    document.querySelectorAll(".language-switcher").forEach(function (sw) {
      var summary = sw.querySelector("summary");
      if (summary) {
        var lblEl = summary.querySelector(".language-label");
        if (lblEl) {
          lblEl.textContent = currentLang === "ko" ? "한국어" : "English";
        } else if (currentLang === "ko") {
          summary.textContent = "한국어";
        }
        summary.setAttribute("aria-label", currentLang === "ko" ? "언어 변경" : "Change language");
        summary.setAttribute("aria-expanded", sw.hasAttribute("open") ? "true" : "false");
      }
      var menuEl = sw.querySelector(".language-menu");
      if (menuEl) {
        menuEl.setAttribute("aria-label", currentLang === "ko" ? "언어 선택" : "Language options");
      }
      sw.querySelectorAll(".language-menu a").forEach(function (a) {
        var lang = a.getAttribute("lang") || (a.textContent.trim().indexOf("한") === 0 ? "ko" : "en");
        a.setAttribute("href", buildLangUrl(lang));
        var isActive = lang === currentLang;
        a.classList.toggle("active", isActive);
        if (isActive) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
    document.querySelectorAll(".nav-overlay-lang a").forEach(function (a) {
      var lang = a.getAttribute("lang") || (a.textContent.trim().indexOf("한") === 0 ? "ko" : "en");
      a.setAttribute("href", buildLangUrl(lang));
      var isActive = lang === currentLang;
      a.classList.toggle("is-active", isActive);
      if (isActive) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  function resolveInternalHref(rawHref, targetLang) {
    var lang = normalizeLang(targetLang) || currentLang || "en";
    if (!rawHref) return rawHref;
    var href = rawHref.trim();
    if (!href || href.startsWith("#") || /^(?:https?:|mailto:|tel:|javascript:|data:)/i.test(href)) {
      return rawHref;
    }

    var hashIdx = href.indexOf("#");
    var hash = hashIdx !== -1 ? href.slice(hashIdx) : "";
    var noHash = hashIdx !== -1 ? href.slice(0, hashIdx) : href;
    var qIdx = noHash.indexOf("?");
    var queryStr = qIdx !== -1 ? noHash.slice(qIdx + 1) : "";
    var pathPart = qIdx !== -1 ? noHash.slice(0, qIdx) : noHash;

    // Skip static assets
    if (/\.(?:png|jpe?g|webp|gif|svg|pdf|ico|json|xml|css|js)$/i.test(pathPart)) {
      return rawHref;
    }

    var ctx = getRouteContext();
    var params = new URLSearchParams(queryStr);

    // Home link routing: ALWAYS route KO home to kr/ and EN home to site root (never /?lang=ko)
    if (ctx.isKrHome) {
      if (pathPart === "../" || pathPart === "./" || pathPart === "../index.html" || pathPart === "./index.html" || pathPart === "index.html") {
        return (lang === "ko" ? "./" : "../") + hash;
      }
    } else if (ctx.isEnHome) {
      if (pathPart === "./" || pathPart === "index.html" || pathPart === "./index.html" || pathPart === "kr/" || pathPart === "kr/index.html") {
        return (lang === "ko" ? "kr/" : "./") + hash;
      }
    } else {
      // Shared subpage: detect relative root links such as ../, ../../, ../kr/, ../../kr/, ../index.html
      var rootRelMatch = pathPart.match(/^((?:\.\.\/)+)(?:kr\/)?(?:index\.html)?$/);
      if (rootRelMatch) {
        var up = rootRelMatch[1];
        return (lang === "ko" ? up + "kr/" : up) + hash;
      }
      if (pathPart === ctx.basePrefix || pathPart === ctx.basePrefix + "index.html" || pathPart === ctx.basePrefix + "kr/" || pathPart === ctx.basePrefix + "kr/index.html") {
        return (lang === "ko" ? ctx.basePrefix + "kr/" : ctx.basePrefix) + hash;
      }
    }

    // Internal subpage link: preserve existing query params, anchors, and slugs
    if (lang === "ko") {
      params.set("lang", "ko");
    } else {
      params.delete("lang");
    }
    var qs = params.toString();
    return pathPart + (qs ? "?" + qs : "") + hash;
  }

  function carryLangOnInternalLinks() {
    document.querySelectorAll("a[href]").forEach(function (a) {
      if (a.closest(".language-switcher") || a.closest(".nav-overlay-lang")) return;
      var href = a.getAttribute("href");
      if (!href) return;
      var next = resolveInternalHref(href, currentLang);
      if (next && next !== href) {
        a.setAttribute("href", next);
      }
    });
  }

  function bindLangPersistenceClicks() {
    if (window.__PORTFOLIO_LANG_CLICKS_BOUND) return;
    window.__PORTFOLIO_LANG_CLICKS_BOUND = true;
    document.addEventListener("click", function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest(".language-menu a, .nav-overlay-lang a") : null;
      if (!a) return;
      var langAttr = normalizeLang(a.getAttribute("lang"));
      var guessed = langAttr || (a.textContent.trim().indexOf("한") === 0 ? "ko" : "en");
      writeSavedLang(guessed);
    }, true);
  }


  var LOCATION_BADGES_KO = {
    grandsk: {
      label: "뉴저지주 이스트 러더퍼드",
      aria: "Google 지도에서 그랜드 에스케이 (H마트) (Grand SK Corp. (H Mart)), 뉴저지주 이스트 러더퍼드 위치 열기 (새 탭)"
    },
    rutgers: {
      label: "뉴저지주 뉴어크",
      aria: "Google 지도에서 럿거스 경영대학 (Rutgers Business School, RBS), 뉴저지주 뉴어크 위치 열기 (새 탭)"
    },
    baruch: {
      label: "뉴욕주 뉴욕",
      aria: "Google 지도에서 지클린 경영대학 (Zicklin School of Business), 버룩 칼리지 (Baruch College), 뉴욕주 뉴욕 위치 열기 (새 탭)"
    }
  };


  var EVIDENCE_ALT_KO = {
    "assets/evidence/retail-erd.png": "리테일 데이터 웨어하우스 스타 스키마 ERD 다이어그램",
    "assets/evidence/retail-powerbi.png": "리테일 데이터 웨어하우스 Power BI 분석 대시보드 화면",
    "assets/evidence/olist-erd.png": "Olist 이커머스 관계형 데이터베이스 ERD 다이어그램",
    "assets/evidence/olist-cohort.png": "Olist 고객 코호트 리텐션 분석 히트맵 매트릭스"
  };

  function localizeProjectImageAlts() {
    document.querySelectorAll("img[src]").forEach(function (img) {
      var src = img.getAttribute("src") || "";
      Object.keys(EVIDENCE_ALT_KO).forEach(function (key) {
        if (src.indexOf(key) !== -1) img.setAttribute("alt", EVIDENCE_ALT_KO[key]);
      });
    });
  }

  function localizeLocationBadges() {
    document.querySelectorAll('a.ui-location-pill[data-loc-badge]').forEach(function (badge) {
      var key = badge.getAttribute("data-loc-badge");
      var entry = LOCATION_BADGES_KO[key];
      if (!entry) return;
      var lbl = badge.querySelector("[data-loc-label]") || badge.querySelector("span");
      if (lbl) lbl.textContent = entry.label;
      badge.setAttribute("aria-label", entry.aria);
    });
  }

  function localizeContactBand() {
    var sec = document.querySelector("#contact");
    if (!sec) return;
    var isKrHome = /\/kr\/(index\.html)?$/.test(window.location.pathname);
    var lbl = sec.querySelector(".section-label");
    if (lbl && !isKrHome) lbl.textContent = t("contact.label");
    var title = sec.querySelector(".contact-title");
    if (title) title.textContent = t("contact.title");
    var copy = sec.querySelector(".contact-copy");
    if (copy) copy.textContent = t("contact.copy");
  }

  function setText(selector, text) {
    var el = document.querySelector(selector);
    if (el && text) el.textContent = text;
  }

  function localizeSubpages() {
    var path = window.location.pathname;

    /* About */
    if (/\/about\/?(index\.html)?$/.test(path)) {
      updateSeo("소개 | Hyuntae Park", "비즈니스 분석, 애널리틱스 엔지니어링, 데이터 분석을 중심으로 실무 경험, 학력, 독립 포트폴리오 프로젝트를 연결하는 Hyuntae Park.");
      setText(".breadcrumb span:last-child", "소개");
      setText(".subpage-hero .eyebrow", "비즈니스 분석 · 애널리틱스 엔지니어링 · 데이터 분석");
      setText(".subpage-hero h1", "소개.");
      var abHero = document.querySelector(".subpage-hero .hero-copy");
      if (abHero) abHero.innerHTML = "SQL, Python, 비즈니스 인텔리전스 및 응용 AI를 활용하여 복잡한 데이터를 <strong>실행 가능한 비즈니스 인사이트, 신뢰할 수 있는 분석 시스템, 지능형 의사결정 솔루션</strong>으로 전환합니다.";
      setText("section:nth-of-type(2) .section-label", "프로필 / 스토리");
      setText("section:nth-of-type(2) .section-title", "비즈니스 맥락, 분석 시스템, 응용 AI의 연결.");
      setText("section:nth-of-type(2) .section-intro", "Grand SK Corp.(H Mart)에서의 이전 정규직 운영 경험, Baruch College(CUNY) 마케팅 경영·분석 학부 전공, Rutgers Business School 정보기술 및 분석 석사(AI·머신러닝·데이터 사이언스) 과정, 그리고 18개의 독립 포트폴리오 프로젝트를 연결합니다. 실무 경력, 학업 과정, 독립 프로젝트는 각 전용 페이지에서 명확히 구분해 정리했습니다.");
      var sRows = document.querySelectorAll(".strength-row");
      var sData = [
        ["비즈니스 분석", "조직 운영에 기반해 비즈니스 질문을 KPI 프레임워크, 코호트·매출 진단, 경영진 보고 및 의사결정 분석으로 전환합니다."],
        ["애널리틱스 엔지니어링", "독립 프로젝트 전반에서 검증 가능한 PostgreSQL 스타 스키마, ETL/ELT 워크플로, SQL 변환, 데이터 검증 및 KPI 계층을 설계합니다."],
        ["데이터 분석", "SQL, Python, Pandas, Tableau, Power BI, Excel 기반의 탐색적·정량 분석과 함께 필요 시 응용 머신러닝, 시계열 예측 및 데이터 제품 프로토타입을 결합합니다."]
      ];
      sRows.forEach(function (row, i) {
        if (!sData[i]) return;
        var n = row.querySelector(".strength-name");
        var d = row.querySelector(".strength-description");
        if (n) n.textContent = sData[i][0];
        if (d) d.textContent = sData[i][1];
      });
      var abtBtns = document.querySelectorAll(".project-links a span");
      if (abtBtns[0]) abtBtns[0].textContent = "프로젝트 보기 →";
      if (abtBtns[1]) abtBtns[1].textContent = "경력";
      if (abtBtns[2]) abtBtns[2].textContent = "학력";
    }

    /* Experience */
    if (/\/experience\/?(index\.html)?$/.test(path)) {
      updateSeo("경력 | Hyuntae Park", t("exp.company.nameKo") + " (" + t("exp.company.nameEn") + ") 실무 경력과 비즈니스 분석·애널리틱스 엔지니어링·데이터 분석 역량 기반.");
      var companyNameEl = document.getElementById("company-grand-sk");
      if (companyNameEl) {
        companyNameEl.innerHTML = t("exp.company.nameKo") + ' <span class="exp-company-affil ui-org-sub exp-bilingual-sub">' + t("exp.company.nameEn") + '</span>';
      }
      var companyLogoEl = document.querySelector(".exp-logo");
      if (companyLogoEl) {
        companyLogoEl.setAttribute("alt", t("exp.company.nameKo") + " (" + t("exp.company.nameEn") + ") 로고");
      }
      var expTimelineEl = document.querySelector(".exp-timeline");
      if (expTimelineEl) {
        expTimelineEl.setAttribute("aria-label", t("exp.company.nameKo") + " (" + t("exp.company.nameEn") + ") 직무 이력");
      }
      var posHrEl = document.getElementById("pos-hr");
      if (posHrEl) {
        posHrEl.innerHTML = '<span class="exp-role-main"><span class="exp-role-func">' + t("exp.role.hr.functionKo") + '</span><span class="exp-rank-badge">' + t("exp.role.hr.rankKo") + '</span></span><span class="exp-role-sub">' + t("exp.role.hr.titleEn") + '</span>';
      }
      var posPropEl = document.getElementById("pos-property");
      if (posPropEl) {
        posPropEl.innerHTML = '<span class="exp-role-main"><span class="exp-role-func">' + t("exp.role.property.functionKo") + '</span><span class="exp-rank-badge">' + t("exp.role.property.rankKo") + '</span></span><span class="exp-role-sub">' + t("exp.role.property.titleEn").replace(/&/g, "&amp;") + '</span>';
      }
      setText(".breadcrumb span:last-child", "경력");
      setText(".subpage-hero .eyebrow", "경력");
      setText(".subpage-hero h1", "실무 경력.");
      setText(".subpage-hero .hero-copy", "인적자원관리, 인력 데이터 분석, 데이터 관리 및 비즈니스 운영 경험을 바탕으로 데이터 기반 의사결정 역량을 쌓아왔습니다.");
      setText("#career .section-label", "경력");
      setText("#career .section-title", "경력 상세.");
      setText("[data-exp-type]", "정규직");
      setText("[data-exp-total-duration]", "1년");
      setText("[data-exp-location]", "미국 뉴저지주 이스트 러더퍼드");
      setText("[data-exp-arrangement]", "대면 근무");
      setText("[data-exp-total-period]", "2021년 10월 – 2022년 10월");
      setText(".exp-overlap-note", "동일 회사에서 두 직무를 병행했습니다.");

      setText('[data-pos-period="hr"]', "2021년 10월 – 2022년 10월 · 1년");
      setText('[data-pos-period="property"]', "2021년 12월 – 2022년 10월 · 11개월");

      var cardMap = {
        "hr-card-1": ["HRIS 및 데이터 관리", "직원 데이터베이스와 인사 기록을 관리하고 데이터 정확성을 유지했습니다."],
        "hr-card-2": ["인력 데이터 분석", "직원 성과 추세, 인력 운영 현황 및 인력 배치 데이터를 분석했습니다."],
        "hr-card-3": ["경영 보고", "경영진의 의사결정을 지원하기 위한 인사 및 운영 보고서를 작성했습니다."],
        "hr-card-4": ["인사 운영", "급여 준비, 채용, 복리후생 및 직원 교육 업무를 조율했습니다."],
        "prop-card-1": ["시설 및 비즈니스 운영", "시설 유지보수, 회사 차량 관리 및 행정 운영 업무를 조율했습니다."],
        "prop-card-2": ["규제 준수 및 프로젝트 조율", "규제 준수, 보안, IT 지원 및 사무실 리모델링 프로젝트를 관리했습니다."]
      };
      Object.keys(cardMap).forEach(function (id) {
        var titleEl = document.getElementById(id);
        if (titleEl) {
          titleEl.textContent = cardMap[id][0];
          var card = titleEl.closest(".exp-area-card");
          var copyEl = card && card.querySelector(".exp-area-copy");
          if (copyEl) copyEl.textContent = cardMap[id][1];
        }
      });

      document.querySelectorAll(".exp-role-skills-label").forEach(function (el) {
        var txt = el.textContent.trim();
        if (txt === "Core Skills") el.textContent = "핵심 역량";
        else if (txt === "Additional HR Skills") el.textContent = "추가 인사 역량";
        else if (txt === "Additional Operations Skills") el.textContent = "추가 운영 역량";
      });

      var hrSkills = ["인사정보시스템(HRIS)", "데이터 관리", "인력 데이터 분석", "경영 보고"];
      document.querySelectorAll('[data-skill-group="hr"] .exp-skill-chip').forEach(function (el, i) { if (hrSkills[i]) el.textContent = hrSkills[i]; });
      var propSkills = ["비즈니스 운영", "규제 준수", "프로젝트 조율", "협력업체 관리"];
      document.querySelectorAll('[data-skill-group="property"] .exp-skill-chip').forEach(function (el, i) { if (propSkills[i]) el.textContent = propSkills[i]; });

      document.querySelectorAll(".exp-details-label--closed").forEach(function (el) { el.textContent = "상세 업무 보기"; });
      document.querySelectorAll(".exp-details-label--open").forEach(function (el) { el.textContent = "상세 업무 접기"; });

      var hrGrp = {
        "1": ["HRIS 및 직원 기록 관리", [
          "HRIS 및 직원 데이터베이스를 유지·관리했습니다.",
          "직원 기록 및 직무 정보를 최신 상태로 업데이트했습니다.",
          "인사 규정 및 관련 증빙 문서를 관리했습니다."
        ]],
        "2": ["인력 데이터 분석 및 보고", [
          "직원 성과 평가 데이터를 검토하고 추세를 파악해 경영진 의사결정 및 후속 조치를 지원했습니다.",
          "인력 활동 및 인력 배치 보고서를 작성했습니다.",
          "일일 운영 보고를 위해 인사 및 운영 데이터를 검토했습니다.",
          "검증된 인사 기록을 바탕으로 경영 보고 자료를 작성했습니다."
        ]],
        "3": ["급여, 근태 및 복리후생", [
          "정확한 직원 근태 및 휴가 기록을 관리했습니다.",
          "변동 사항을 검증하고 격주 급여 처리를 위한 증빙 자료를 준비했습니다.",
          "직원 복리후생 운영을 조율했습니다."
        ]],
        "4": ["채용, 온보딩 및 교육", [
          "인턴 및 정규직 채용과 면접을 진행했습니다.",
          "신규 입사자의 이민 및 취업 허가 문서를 지원했습니다.",
          "직원 교육 및 개발 수요를 파악하고 관련 프로그램을 조율했습니다.",
          "부서별 신규 입사자 오리엔테이션을 진행했습니다."
        ]],
        "5": ["직원 관계 및 인사 운영", [
          "직원 및 관리자와 협력해 직장 내 이슈와 우려 사항을 해결했습니다.",
          "징계 사안 및 관련 문서를 처리했습니다.",
          "사내 행사(예약, 직원 안내, 준비, 일정 및 현장 지원)를 기획·조율했습니다."
        ]]
      };
      Object.keys(hrGrp).forEach(function (k) {
        setText('[data-hr-grp="' + k + '"]', hrGrp[k][0]);
        var ul = document.querySelector('[data-hr-list="' + k + '"]');
        if (ul) {
          ul.querySelectorAll("li").forEach(function (li, i) { if (hrGrp[k][1][i]) li.textContent = hrGrp[k][1][i]; });
        }
      });
      setText("[data-hr-extra-skills]", "직원 데이터 관리 · 성과 분석 · 채용 · 직원 관계 · 인사 운영 · 교육 및 개발");

      var propGrp = {
        "1": ["시설 및 건물 유지보수", [
          "사무실, 창고, 저장 시설 및 사택의 유지보수와 수리를 관리했습니다.",
          "HVAC 유지보수, 배관·전기 수리 및 하역장 정비를 조율했습니다."
        ]],
        "2": ["규제 준수 및 보안", [
          "신규 창고 시설의 인허가 취득 및 점검 일정 조율을 위해 시·소방 당국과 협력했습니다.",
          "규제 준수 요건을 추적·지원했습니다.",
          "경보·CCTV 보안 시스템 설치 및 유지보수와 신규 창고 보안 구성을 조율했습니다."
        ]],
        "3": ["회사 차량 및 행정 운영", [
          "법인 차량 구매 및 매각을 관리했습니다.",
          "차량 인도, 배정, 통행료, 정기 정비, 수리 및 관련 문서를 조율했습니다."
        ]],
        "4": ["IT 지원 및 리모델링 프로젝트", [
          "경미한 IT·네트워크 연결 문제를 해결하고 기본 기술 지원을 조율해 운영 중단을 최소화했습니다.",
          "공간 기획, 자재 선정, 가구 조달 및 시공사 조율을 포함한 사무실 리모델링·인테리어 프로젝트를 조율했습니다."
        ]]
      };
      Object.keys(propGrp).forEach(function (k) {
        setText('[data-prop-grp="' + k + '"]', propGrp[k][0]);
        var ul = document.querySelector('[data-prop-list="' + k + '"]');
        if (ul) {
          ul.querySelectorAll("li").forEach(function (li, i) { if (propGrp[k][1][i]) li.textContent = propGrp[k][1][i]; });
        }
      });
      setText("[data-prop-extra-skills]", "시설 관리 · 차량 관리 · IT 서비스 관리 · 보안 조율 · 인허가 및 점검 관리");

      setText(".exp-relevance-block .exp-block-title", "직무 연관 역량");
      var relCaps = ["데이터 관리", "비즈니스 프로세스 이해", "운영 보고", "의사결정 지원"];
      document.querySelectorAll(".exp-relevance-item span").forEach(function (el, i) { if (relCaps[i]) el.textContent = relCaps[i]; });
      setText(".exp-transition-copy", "인력 데이터 관리, 경영 보고 및 비즈니스 운영 경험은 비즈니스 분석, 애널리틱스 엔지니어링, 데이터 분석 역량을 발전시키는 실무적 기반이 되었습니다.");
      var expCta = document.querySelector(".exp-transition-cta a");
      if (expCta) {
        expCta.setAttribute("href", "../projects/?lang=ko");
        var expCtaSpan = expCta.querySelector("span");
        if (expCtaSpan) expCtaSpan.textContent = "프로젝트 보기 →";
      }
    }

    /* Education */
    if (/\/education\/?(index\.html)?$/.test(path)) {
      updateSeo("학력 | Hyuntae Park", t("edu.rutgers.nameKo") + " (" + t("edu.rutgers.nameEn") + ") MITA 석사 및 " + t("edu.baruch.nameKo") + " (" + t("edu.baruch.nameEn") + ") 마케팅 경영 학사 학력 사항.");
      setText(".breadcrumb span:last-child", "학력");
      setText(".subpage-hero .eyebrow", "학력");
      setText(".subpage-hero h1", "학력 사항.");
      setText(".subpage-hero .hero-copy", "비즈니스, 정보기술, 데이터 분석 및 인공지능을 아우르는 학문적 배경을 바탕으로 비즈니스 전략과 데이터 기반 혁신을 연결합니다.");
      setText("#education .section-label", "학력");

      var rutgersNameEl = document.getElementById("rutgers-name");
      if (rutgersNameEl) {
        rutgersNameEl.innerHTML = t("edu.rutgers.nameKo") + ' <span class="edu-university-sub ui-org-sub">(' + t("edu.rutgers.nameEn") + ')</span>';
      }
      var rutgersSchoolEl = document.querySelector("[data-edu-rutgers-school]");
      if (rutgersSchoolEl) {
        rutgersSchoolEl.innerHTML = t("edu.rutgers.schoolKo") + ' <span class="edu-school-sub">(' + t("edu.rutgers.schoolEn") + ')</span>';
      }
      var rutgersLogo = document.querySelector('img[src*="rutgers-logo"]');
      if (rutgersLogo) rutgersLogo.setAttribute("alt", t("edu.rutgers.nameKo") + " (" + t("edu.rutgers.nameEn") + ") 로고");
      document.querySelectorAll("[data-edu-cw-show]").forEach(function (el) { el.textContent = "수강 과목 보기"; });
      document.querySelectorAll("[data-edu-cw-hide]").forEach(function (el) { el.textContent = "수강 과목 접기"; });
      document.querySelectorAll("details.edu-coursework-details").forEach(function (det) {
        var cnt = det.querySelectorAll("li[data-course]").length;
        var el = det.querySelector("[data-edu-cw-count]");
        if (el && cnt > 0) el.textContent = "· " + cnt + "개 과목";
      });
      setText("[data-edu-rutgers-period-text]", "2025년 8월 – 2026년 12월");
      setText("[data-edu-rutgers-degree]", "정보기술 및 분석 석사 (M.S. in Information Technology and Analytics, MITA)");
      setText("[data-edu-lbl-conc-r]", "세부 집중 분야");
      setText("[data-edu-rutgers-conc]", "인공지능 (AI) · 머신러닝 (ML) · 데이터 사이언스");
      setText("[data-edu-lbl-desig]", "과정 구분");
      var stemSpan = document.querySelector("[data-edu-rutgers-stem] span");
      if (stemSpan) stemSpan.textContent = "STEM 지정 대학원 과정";

      var baruchNameEl = document.getElementById("baruch-name");
      if (baruchNameEl) {
        baruchNameEl.innerHTML = t("edu.baruch.nameKo") + ' <span class="edu-university-sub ui-org-sub">(' + t("edu.baruch.nameEn") + ')</span><span class="edu-university-affil"> — ' + t("edu.cuny.nameKo") + ' <span class="edu-university-sub ui-org-sub">(' + t("edu.cuny.nameEn") + ')</span></span>';
      }
      var baruchSchoolEl = document.querySelector("[data-edu-baruch-school]");
      if (baruchSchoolEl) {
        baruchSchoolEl.innerHTML = t("edu.zicklin.nameKo") + ' <span class="edu-school-sub">(' + t("edu.zicklin.schoolEn") + ')</span>';
      }
      var baruchLogo = document.querySelector('img[src*="baruch-logo"]');
      if (baruchLogo) baruchLogo.setAttribute("alt", t("edu.baruch.nameKo") + " (" + t("edu.baruch.nameEn") + ") 로고");
      setText("[data-edu-baruch-period-text]", "2016년 9월 – 2021년 8월");
      setText("[data-edu-baruch-degree]", "경영학 학사 (BBA in Marketing Management)");
      setText("[data-edu-lbl-conc-b]", "세부 집중 분야");
      setText("[data-edu-baruch-conc]", "마케팅 분석 (Marketing Analytics)");
      setText("[data-edu-lbl-minor]", "부전공");
      setText("[data-edu-baruch-minor]", "정보기술 및 사회적 책임 (Information Technology & Social Responsibility)");
      setText("[data-edu-lbl-recog]", "학업 우수 표창");
      setText("[data-edu-deans-title]", "Dean's List");
      setText("[data-edu-deans-terms]", "2020년 가을학기 · 2021년 봄학기");

      setText("[data-edu-cw-heading-r]", "관련 수강 과목");
      setText("[data-edu-cw-heading-b]", "관련 수강 과목");
      setText("[data-edu-minor-heading]", "부전공 수강 과목");

      var coursesKo = {
        "r1-1": "비즈니스 데이터 관리 (Business Data Management)",
        "r1-2": "비즈니스 인텔리전스를 위한 분석 (Analytics for Business Intelligence)",
        "r1-3": "데이터 분석 및 시각화 (Data Analysis and Visualization)",
        "r2-1": "신경망 및 딥러닝 기반 인공지능 기법 (Artificial Intelligence Methods with Neural Networks and Deep Learning)",
        "r2-2": "대규모 언어 및 비전 모델 (Large Language & Vision Models in Artificial Intelligence)",
        "r2-3": "알고리즘 기반 머신러닝 (Algorithmic Machine Learning)",
        "r3-1": "비즈니스 애널리틱스 프로그래밍 (Business Analytics Programming)",
        "r3-2": "정보 보안 (Information Security)",
        "r4-1": "ERP / SAP 기반 공급망 솔루션 (Supply Chain Solutions with ERP / SAP)",
        "r4-2": "MIT 캡스톤 프로젝트 (MIT Capstone Project)",
        "b1-1": "비즈니스 애널리틱스를 위한 데이터 마이닝 (Data Mining for Business Analytics)",
        "b1-2": "애널리틱스 프로그래밍 (Programming for Analytics)",
        "b1-3": "마케팅 분석 (Marketing Analytics)",
        "b2-1": "프로그래밍 및 컴퓨팅 (Programming & Computational)",
        "b3-1": "마케팅 조사 (Marketing Research)",
        "b3-2": "마케팅 전략 (Marketing Strategy)",
        "b3-3": "마케팅 웹 분석 및 인텔리전스 (Marketing Web Analytics & Intelligence)",
        "b3-4": "인터넷 마케팅 (Internet Marketing)",
        "b3-5": "소비자 행동 (Consumer Behavior)",
        "b4-1": "뉴미디어 원론 (Principle of New Media)",
        "b4-2": "컴퓨터 윤리 (Computer Ethic)"
      };
      Object.keys(coursesKo).forEach(function (k) {
        setText('[data-course="' + k + '"]', coursesKo[k]);
      });

      setText("[data-edu-cta-copy]", "학업 과정은 실무 경력, 자격증, 운영 시스템 구축 경험과 구분됩니다. 직접 구현한 분석 및 엔지니어링 작업은 독립 포트폴리오 프로젝트에서 확인할 수 있습니다.");
      var eduCta = document.querySelector('.edu-cta-block a[href*="projects"]');
      if (eduCta) {
        eduCta.setAttribute("href", "../projects/?lang=ko");
        var eduCtaSpan = eduCta.querySelector("span");
        if (eduCtaSpan) eduCtaSpan.textContent = "프로젝트 보기 →";
      }
      var eduCert = document.querySelector("[data-edu-cert-link]");
      if (eduCert) {
        eduCert.setAttribute("href", "../certifications/?lang=ko");
        var eduCertSpan = eduCert.querySelector("span");
        if (eduCertSpan) eduCertSpan.textContent = "자격증 보기 →";
      }
    }

    /* Expertise */
    if (/\/expertise\/?(index\.html)?$/.test(path)) {
      updateSeo("전문 분야 | Hyuntae Park", "데이터 엔지니어링, 비즈니스 분석, 응용 AI, 풀스택 데이터 제품 핵심 전문 분야.");
      setText(".breadcrumb span:last-child", "전문 분야");
      setText(".subpage-hero .eyebrow", "02 / 전문 분야");
      setText(".subpage-hero h1", "핵심 전문 분야.");
      setText(".subpage-hero .hero-copy", "신뢰할 수 있는 의사결정을 위한 데이터 기반, 비즈니스 분석, 풀스택 분석 제품 역량입니다.");
      setText("#strength .section-label", "02 / 전문 분야");
      setText("#strength .section-title", "핵심 전문 분야.");
      var fLabel = document.querySelector('label[for="expertiseCategory"]');
      if (fLabel) fLabel.textContent = "전문 분야 필터";
      var fOpts = document.querySelectorAll("#expertiseCategory option");
      var fOptTexts = ["전체 전문 분야", "데이터 엔지니어링", "비즈니스 분석 & BI", "응용 AI & ML", "풀스택 데이터 제품"];
      fOpts.forEach(function (opt, i) { if (fOptTexts[i]) opt.textContent = fOptTexts[i]; });

      var expData = {
        engineering: { name: "데이터 엔지니어링", desc: "차원 모델링, 스테이징, 스타 스키마, 리포팅용 KPI 데이터 마트.", ev: "원천 리테일 트랜잭션에서 팩트·차원 모델을 거쳐 리포팅 마트까지 PostgreSQL 웨어하우스를 구축했습니다.", evLink: "리테일 데이터 웨어하우스 →" },
        analytics: { name: "비즈니스 분석 & BI", desc: "매출 동인, 코호트, 퍼널, 운영 지표 및 비즈니스 리포팅.", ev: "주문 퍼널, 재구매율, 고객 코호트 분석에 앞서 배송 완료 주문 데이터를 대사 검증했습니다.", evLink: "Olist SQL 분석 →" },
        ai: { name: "응용 AI & ML", desc: "예측 평가, 원인 분석 및 검색 근거 기반(RAG) 연구.", ev: "51개 동일 주차 기준 XGBoost 롤링 1주 수요 예측을 나이브 기준선과 비교했습니다.", evLink: "물류창고 출하 수요 예측 →" },
        fullstack: { name: "풀스택 데이터 제품", desc: "FastAPI 서비스, 데이터 통합 및 인터랙티브 인터페이스.", ev: "React, FastAPI, PostgreSQL을 결합해 실시간 경기·트레이드 데이터를 제공합니다.", evLink: "실시간 야구 분석 플랫폼 →" }
      };
      document.querySelectorAll("[data-skill-group]").forEach(function (row) {
        var d = expData[row.getAttribute("data-skill-group")];
        if (!d) return;
        var nm = row.querySelector(".strength-name");
        if (nm) nm.textContent = d.name;
        var p = row.querySelector(".strength-description > p");
        if (p) p.textContent = d.desc;
        var sum = row.querySelector(".focus-evidence summary");
        if (sum) sum.textContent = "프로젝트 근거";
        var ep = row.querySelector(".focus-evidence p");
        if (ep) ep.textContent = d.ev;
        var ea = row.querySelector(".focus-evidence a");
        if (ea) ea.textContent = d.evLink;
        var rel = row.querySelector(".strength-description > a");
        if (rel) rel.textContent = "관련 프로젝트 탐색 →";
      });
      setText("#strength p > a.project-link", "기술 스택 둘러보기 →");
    }

    /* Tech Stack */
    if (/\/tech-stack\/?(index\.html)?$/.test(path)) {
      updateSeo("기술 스택 | Hyuntae Park", "비즈니스 분석, 애널리틱스 엔지니어링, 데이터 분석을 중심으로 응용 AI, 데이터 제품, 클라우드 및 엔터프라이즈 시스템을 정리한 기술 스택.");
      setText(".breadcrumb span:last-child", "기술 스택");
      setText(".subpage-hero .eyebrow", "기술 스택");
      setText(".subpage-hero h1", "기술 스택.");
      setText(".subpage-hero .hero-copy", "데이터 파이프라인 구축, 분석 솔루션 개발 및 AI 기반 데이터 제품 구현에 활용하는 기술과 도구입니다.");
      setText("#skills .section-label", "도구 및 역량");
      setText("#skills .section-title", "기술 스택.");
      var tabList = document.querySelector("[data-skill-tabs]");
      if (tabList) tabList.setAttribute("aria-label", "카테고리별 기술 필터");
      var sTabLabels = {
        "": "전체",
        "programming": "프로그래밍",
        "engineering": "데이터 엔지니어링",
        "bi": "BI 및 분석",
        "ai": "AI 및 ML",
        "products": "개발",
        "cloud": "클라우드 및 도구",
        "enterprise": "엔터프라이즈"
      };
      document.querySelectorAll("[data-skill-tab]").forEach(function (btn) {
        var key = btn.getAttribute("data-skill-tab") || "";
        if (sTabLabels[key] !== undefined) btn.textContent = sTabLabels[key];
      });

      var gHead = {
        programming: "01 · 프로그래밍 및 데이터 분석",
        engineering: "02 · 애널리틱스 엔지니어링 및 데이터 관리",
        bi: "03 · 비즈니스 인텔리전스 및 시각화",
        ai: "04 · 응용 AI 및 머신러닝",
        products: "05 · 데이터 제품 및 개발",
        cloud: "06 · 클라우드 및 개발 환경",
        enterprise: "07 · 엔터프라이즈 및 비즈니스 시스템"
      };
      var grpNote = document.querySelector(".tech-group-note");
      if (grpNote) grpNote.innerHTML = "<strong>방법론 및 역량</strong> (독립 소프트웨어 제품이 아닌 SQL 및 웨어하우스 프로젝트 전반에 적용된 실무 방법론):";
      document.querySelectorAll('[data-skill-label="usage"]').forEach(function (el) { el.textContent = "활용 방식"; });
      document.querySelectorAll('[data-skill-label="projects"]').forEach(function (el) { el.textContent = "관련 프로젝트"; });
      if (window.TECH_STACK_ITEMS) {
        var tsMap = {};
        window.TECH_STACK_ITEMS.forEach(function (it) { tsMap[it.id] = it; });
        document.querySelectorAll("details.skill-detail[data-tech-id]").forEach(function (det) {
          var item = tsMap[det.getAttribute("data-tech-id")];
          if (!item) return;
          var desc = det.querySelector(".skill-evidence-desc");
          if (desc && item.descKo) desc.textContent = item.descKo;
          var links = det.querySelectorAll(".skill-project-link");
          links.forEach(function (a, idx) {
            var p = item.projects && item.projects[idx];
            if (p && p.titleKo) {
              var t = a.querySelector(".skill-project-title");
              if (t) t.textContent = p.titleKo;
            }
            var href = a.getAttribute("href");
            if (href && href.indexOf("lang=ko") === -1) {
              a.setAttribute("href", href + (href.indexOf("?") === -1 ? "?lang=ko" : "&lang=ko"));
            }
          });
        });
      }
      document.querySelectorAll(".tech-group[data-skill-group]").forEach(function (grp) {
        var h3 = grp.querySelector(".tech-group-heading");
        var txt = gHead[grp.getAttribute("data-skill-group")];
        if (h3 && txt) h3.textContent = txt;
      });
      document.querySelectorAll(".skill-evidence").forEach(function (box) {
        var st = box.querySelector("strong");
        if (st && TECH_EVIDENCE_KO[st.textContent.trim()]) st.textContent = TECH_EVIDENCE_KO[st.textContent.trim()];
        var p = box.querySelector("p");
        if (p && TECH_EVIDENCE_KO[p.textContent.trim()]) p.textContent = TECH_EVIDENCE_KO[p.textContent.trim()];
      });
    }


    /* Certifications */
    if (/\/certifications\/?(index\.html)?$/.test(path)) {
      updateSeo("자격증 | Hyuntae Park", "데이터 분석, 비즈니스 운영 및 디지털 기술 분야의 자격증과 전문 교육을 통해 지속적으로 실무 역량을 발전시키고 있습니다.");
      setText(".breadcrumb span:last-child", "자격증");
      setText(".subpage-hero .eyebrow", "자격증");
      setText(".subpage-hero h1", "자격증 및 전문 역량 개발.");
      setText(".subpage-hero .hero-copy", "데이터 분석, 비즈니스 운영 및 디지털 기술 분야의 자격증과 전문 교육을 통해 지속적으로 실무 역량을 발전시키고 있습니다.");
      setText("#certifications .section-label", "자격증 및 수료 내역");
      setText("[data-cert-footnote]", "카테고리는 발급 기관의 공식 분류가 아닌 포트폴리오 정리 기준입니다. 자격 유형, 공식 로고 및 검증 링크는 확인된 문서가 있을 때만 표시됩니다.");
    }

    /* Contact */
    if (/\/contact\/?(index\.html)?$/.test(path)) {
      updateSeo("연락처 | Hyuntae Park", "LinkedIn, GitHub, Gmail 및 경력 정보.");
      setText(".breadcrumb span:last-child", "연락처");
      setText("[data-contact-label]", "연락처");
      setText(".subpage-hero h1", "함께 이야기해요.");
      setText(".subpage-hero .hero-copy", "2027년 2월 1일 근무 가능 · 뉴욕 / 뉴저지 / 원격. 애널리틱스 엔지니어링, 비즈니스 인텔리전스 및 데이터 제품 기회에 열려 있습니다.");
    }
  }

  function renderBilingualTitle(el, titleKo, titleEn, extraClass) {
    if (!el || !titleKo) return;
    if (titleEn && titleEn.trim() !== titleKo.trim()) {
      var cls = "project-title-sub" + (extraClass ? " " + extraClass : "");
      el.textContent = titleKo + " ";
      var sub = document.createElement("span");
      sub.className = cls;
      sub.textContent = titleEn;
      el.appendChild(sub);
    } else {
      el.textContent = titleKo;
    }
  }

  function localizeCaseStudy() {
    var slug = null;
    var mount = document.querySelector("[data-viz-mount]");
    if (mount) slug = mount.getAttribute("data-viz-mount");
    if (!slug) {
      var coverEl = document.querySelector("[data-cover-slug]");
      if (coverEl) slug = coverEl.getAttribute("data-cover-slug");
    }
    if (!slug) {
      var pm = window.location.pathname.match(/\/projects\/([^/]+)\//);
      if (pm && pm[1]) slug = pm[1];
    }
    if (!slug) return;
    var meta = CASE_KO[slug];
    if (!meta) return;

    updateSeo(meta.title + " | Hyuntae Park", meta.short);
    renderBilingualTitle(document.querySelector(".subpage-hero h1"), meta.title, meta.nameEn, "project-title-sub--hero");
    setText(".subpage-hero .hero-copy", meta.short);
    setText(".subpage-hero .eyebrow", meta.category + " · " + t("case.eyebrowSuffix"));
    setText('.breadcrumb [aria-current="page"]', meta.title);

    /* Cover figure caption & alt */
    var coverFig = document.querySelector(".case-cover-figure");
    if (coverFig) {
      var coverImg = coverFig.querySelector("img");
      if (coverImg && meta.imageAlt) coverImg.setAttribute("alt", meta.imageAlt);
      var coverCap = coverFig.querySelector("figcaption");
      if (coverCap) {
        var capSpan = coverCap.querySelector("span");
        if (capSpan) {
          var stxt = capSpan.textContent.trim();
          if (stxt.indexOf("local asset") !== -1) capSpan.textContent = t("case.coverLocal");
          else if (stxt.indexOf("GitHub README") !== -1) capSpan.textContent = t("case.coverRemote");
        }
        var capA = coverCap.querySelector("a");
        if (capA) capA.textContent = t("case.openFullPreview");
      }
    }

    document.querySelectorAll(".snapshot-box").forEach(function (box) {
      var st = box.querySelector("strong");
      var p = box.querySelector("p");
      if (!st) return;
      var orig = st.textContent.trim();
      var origLower = orig.toLowerCase();
      var labelKey = DICT.ko["case.snapshot." + orig] ? "case.snapshot." + orig : "case.snapshot." + origLower;
      if (DICT.ko[labelKey]) st.textContent = DICT.ko[labelKey];
      if (p && meta.snapshot) {
        var snapVal = meta.snapshot[orig] || meta.snapshot[origLower];
        if (snapVal) p.textContent = snapVal;
      }
    });

    document.querySelectorAll(".case-section").forEach(function (sec) {
      var h2 = sec.querySelector("h2");
      var k = "case.section." + sec.id;
      if (h2 && DICT.ko[k]) h2.textContent = DICT.ko[k];

      if (sec.id === "overview" && meta.overview) {
        var op = sec.querySelector("p");
        if (op) op.textContent = meta.overview;
      } else if (sec.id === "problem") {
        var pp = sec.querySelector("p");
        if (pp && meta.problem) pp.textContent = meta.problem;
        var ph3 = sec.querySelector("h3");
        if (ph3) {
          var h3t = ph3.textContent.trim();
          if (h3t === "Key Objectives") ph3.textContent = t("case.keyObjectives");
          else if (h3t === "Verified Focus Areas") ph3.textContent = t("case.verifiedFocus");
        }
        if (meta.objectives) {
          sec.querySelectorAll("ul.case-list li").forEach(function (li, i) {
            if (meta.objectives[i]) li.textContent = meta.objectives[i];
          });
        }
      } else if (sec.id === "architecture") {
        var aps = sec.querySelectorAll(":scope > p");
        if (aps[0] && meta.dataSources) aps[0].textContent = meta.dataSources;
        if (aps[1] && meta.architecture) aps[1].textContent = meta.architecture;
        var cap = sec.querySelector("figcaption");
        if (cap && meta.diagramCaption) {
          var lnk = cap.querySelector("a");
          if (lnk) lnk.textContent = t("case.openFull");
          cap.childNodes[0].textContent = meta.diagramCaption + " · ";
        }
      } else if (sec.id === "implementation") {
        if (meta.workflow) {
          sec.querySelectorAll("ol.case-list li").forEach(function (li, i) {
            if (meta.workflow[i]) li.textContent = meta.workflow[i];
          });
        }
        if (meta.implementation) {
          sec.querySelectorAll("ul.case-list li").forEach(function (li, i) {
            if (meta.implementation[i]) li.textContent = meta.implementation[i];
          });
        }
      } else if (sec.id === "model" && meta.model) {
        var mp = sec.querySelector("p");
        if (mp) mp.textContent = meta.model;
      } else if (sec.id === "evidence" && meta.evidenceCaptions) {
        sec.querySelectorAll("figcaption").forEach(function (cap, i) {
          if (!meta.evidenceCaptions[i]) return;
          var lnk = cap.querySelector("a");
          if (lnk) lnk.textContent = t("case.openFull");
          cap.childNodes[0].textContent = meta.evidenceCaptions[i] + " · ";
        });
      } else if (sec.id === "decisions" && meta.decisions) {
        sec.querySelectorAll(".decision-box").forEach(function (box, i) {
          if (!meta.decisions[i]) return;
          var h3 = box.querySelector("h3");
          var p = box.querySelector("p");
          if (h3) h3.textContent = meta.decisions[i].decision;
          if (p) p.textContent = meta.decisions[i].rationale;
        });
      } else if (sec.id === "validation" && meta.validation) {
        var vp = sec.querySelector("p");
        if (vp) vp.textContent = meta.validation;
      } else if (sec.id === "evaluation" && meta.evaluation) {
        var ep = sec.querySelector("p");
        if (ep) ep.textContent = meta.evaluation;
      } else if (sec.id === "outcome") {
        var outPs = sec.querySelectorAll("p");
        if (outPs[0] && meta.outcome) outPs[0].textContent = meta.outcome;
        if (outPs[1] && meta.businessValue) outPs[1].textContent = meta.businessValue;
      } else if (sec.id === "limitations" && meta.limitations) {
        var lp = sec.querySelector("p");
        if (lp) lp.textContent = meta.limitations;
      }
    });

    document.querySelectorAll(".case-contents a").forEach(function (a) {
      var id = (a.getAttribute("href") || "").replace("#", "");
      var k = "case.section." + id;
      if (DICT.ko[k]) a.textContent = DICT.ko[k];
    });

    document.querySelectorAll(".meta-block").forEach(function (blk) {
      var lbl = blk.querySelector(".meta-block-label");
      if (!lbl) return;
      var orig = lbl.textContent.trim();
      var k = "case.sidebar." + orig;
      if (DICT.ko[k]) lbl.textContent = DICT.ko[k];
      if (orig === "Status" || orig === "Scope" || orig === "Collection") {
        var txtNode = Array.from(blk.childNodes).find(function (n) { return n.nodeType === 3 && n.textContent.trim(); });
        if (txtNode) {
          var v = txtNode.textContent.trim();
          if (orig === "Collection" && DICT.ko["collection." + v]) {
            txtNode.textContent = DICT.ko["collection." + v];
          } else if (DICT.ko["scope." + v]) {
            txtNode.textContent = DICT.ko["scope." + v];
          }
        }
      }
    });

    document.querySelectorAll(".case-pagination a").forEach(function (a) {
      var sp = a.querySelector("span");
      var st = a.querySelector("strong");
      if (sp) {
        var txt = sp.textContent.trim().toLowerCase();
        if (txt.indexOf("previous") !== -1) sp.textContent = "← " + t("case.prev");
        else if (txt.indexOf("next") !== -1) sp.textContent = t("case.next") + " →";
      }
      var m = (a.getAttribute("href") || "").match(/\.\.\/([^/?#]+)\//);
      if (m && st && CASE_KO[m[1]]) {
        renderBilingualTitle(st, CASE_KO[m[1]].title, CASE_KO[m[1]].nameEn, "project-title-sub--nav");
      }
    });

    document.querySelectorAll(".project-link").forEach(function (a) {
      var txt = a.textContent.trim();
      if (txt.indexOf("Repository") !== -1) a.textContent = t("catalog.repoBtn");
      else if (txt.indexOf("Live Demo") !== -1) a.textContent = t("catalog.demoBtn");
      else if (txt.indexOf("View GitHub Profile") !== -1) a.textContent = t("catalog.profileBtn");
      else if (txt.indexOf("All Projects") !== -1) a.textContent = t("case.allProjects");
      else if (txt.indexOf("Case Study") !== -1) a.textContent = t("catalog.caseStudyBtn");
    });
  }

  function localizeCatalog() {
    var list = document.querySelector("[data-projects-list]");
    if (!list) return;

    updateSeo("프로젝트 | Hyuntae Park", "데이터 엔지니어링, 비즈니스 인텔리전스, 응용 AI & ML, 적대적 머신러닝 및 풀스택 데이터 제품 전체 18개 프로젝트 카탈로그.");
    setText(".breadcrumb span:last-child", "프로젝트");
    setText(".subpage-hero h1", t("catalog.title"));
    setText(".subpage-hero .eyebrow", t("catalog.eyebrow"));
    setText(".subpage-hero .hero-copy", t("catalog.copy"));
    setText(".section-grid > .section-label", t("catalog.sectionLabel"));

    var fls = document.querySelectorAll(".discovery-box .filter-label");
    fls.forEach(function (el) {
      var txt = el.textContent.trim();
      if (txt === "Career Focus" || txt === "Explore by Expertise") el.textContent = "전문 분야별 탐색";
      else if (txt === "Search Projects") el.textContent = t("catalog.searchLabel");
      else if (txt === "Category") el.textContent = t("catalog.categoryLabel");
      else if (txt === "Status") el.textContent = t("catalog.statusLabel");
    });
    var expNote = document.querySelector(".expertise-discovery-note");
    if (expNote) {
      expNote.innerHTML = '데이터 기반·차원 모델링, 비즈니스·KPI 분석, 응용 AI/ML, 풀스택 데이터 제품별로 프로젝트를 필터링할 수 있습니다. <a class="expertise-discovery-link" href="../expertise/?lang=ko">전체 전문 분야 보기 →</a>';
    }
    var demoLbl = document.querySelector(".toggle-demo .toggle-label");
    if (demoLbl) demoLbl.textContent = t("catalog.demoToggle");
    else setText(".toggle-demo span", t("catalog.demoToggle"));
    setText("[data-empty-results]", t("catalog.emptyCopy"));

    var searchInput = document.querySelector("[data-search-input]");
    if (searchInput) searchInput.setAttribute("placeholder", t("catalog.searchPlaceholder"));

    var resetBtn = document.querySelector("[data-reset-filters]");
    if (resetBtn) {
      var resetLbl = resetBtn.querySelector(".reset-label");
      if (resetLbl) resetLbl.textContent = t("catalog.reset");
      else resetBtn.textContent = t("catalog.reset");
    }

    document.querySelectorAll("[data-view]").forEach(function (b) {
      var viewLbl = b.querySelector(".segment-label");
      var txt = b.dataset.view === "cards" ? t("catalog.viewCards") : t("catalog.viewList");
      if (viewLbl) viewLbl.textContent = txt;
      else b.textContent = txt;
    });

    document.querySelectorAll("[data-collection-label]").forEach(function (el) {
      el.textContent = t("catalog.collectionLabel");
    });
    document.querySelectorAll("[data-collection]").forEach(function (b) {
      var key = b.dataset.collection;
      var cnt = b.querySelector("[data-collection-count]");
      var label = DICT.ko["collection." + key];
      if (label && cnt) {
        b.childNodes[0].textContent = label + " ";
      }
    });
    setText("[data-i18n-filters-label]", "상세 필터");
    setText("[data-i18n-search-label]", "프로젝트 검색");
    setText("[data-category-label]", "카테고리");
    setText("[data-status-label]", "상태");
    setText("[data-additional-roles-label]", "추가 직무 분야");
    setText("[data-empty-title]", t("catalog.emptyTitle"));
    setText("[data-empty-copy]", t("catalog.emptyCopy"));
    setText("[data-empty-reset]", "필터 초기화");
    var colSel = document.querySelector("[data-collection-select]");
    if (colSel) {
      Array.from(colSel.options).forEach(function (opt) {
        if (!opt.value) opt.textContent = "전체 컬렉션";
        else if (DICT.ko["collection." + opt.value]) {
          var cntM = opt.textContent.match(/\s*\(\d+\)\s*$/);
          opt.textContent = DICT.ko["collection." + opt.value] + (cntM ? cntM[0] : "");
        }
      });
    }
    var catSel = document.querySelector("[data-category-select]");
    if (catSel) {
      Array.from(catSel.options).forEach(function (opt) {
        if (!opt.value) opt.textContent = "전체 카테고리";
        else if (DICT.ko["filter." + opt.value]) opt.textContent = DICT.ko["filter." + opt.value];
      });
    }
    var stSel = document.querySelector("[data-status-select]");
    if (stSel) {
      Array.from(stSel.options).forEach(function (opt) {
        if (!opt.value) opt.textContent = "전체 상태";
        else if (DICT.ko["filter." + opt.value]) opt.textContent = DICT.ko["filter." + opt.value];
      });
    }
    document.querySelectorAll('[data-role="All"]').forEach(function (b) { b.textContent = "전체 프로젝트"; });
    document.querySelectorAll("[data-role], [data-filter], [data-lifecycle]").forEach(function (b) {
      var val = b.dataset.role || b.dataset.filter || b.dataset.lifecycle;
      var k = "filter." + val;
      if (DICT.ko[k]) b.textContent = DICT.ko[k];
    });

    document.querySelectorAll(".catalog-project").forEach(function (card) {
      var slug = card.getAttribute("data-project");
      var meta = CASE_KO[slug];
      if (meta) {
        var titleA = card.querySelector(".project-title a");
        if (titleA) renderBilingualTitle(titleA, meta.title, meta.nameEn, "project-title-sub--card");
        var copyP = card.querySelector(".project-copy");
        if (copyP) copyP.textContent = meta.short;
        var previewImg = card.querySelector(".catalog-preview img");
        if (previewImg && meta.imageAlt) previewImg.setAttribute("alt", meta.imageAlt);
        var techText = Array.from(card.querySelectorAll(".stack span")).map(function (s) { return s.textContent.trim(); }).join(" ");
        card.dataset.searchKo = [meta.title, meta.nameEn || "", meta.short || "", meta.category || "", meta.collection || "", techText].join(" ").toLowerCase();
      }
      var catBadge = card.querySelector(".meta-type span");
      if (catBadge && DICT.ko["filter." + catBadge.textContent.trim()]) {
        catBadge.textContent = DICT.ko["filter." + catBadge.textContent.trim()];
      }
      var scopeBadge = card.querySelector(".meta-scope span");
      if (scopeBadge && DICT.ko["scope." + scopeBadge.textContent.trim()]) {
        scopeBadge.textContent = DICT.ko["scope." + scopeBadge.textContent.trim()];
      }
      card.querySelectorAll(".project-link").forEach(function (a) {
        var txt = a.textContent.trim();
        if (txt.indexOf("Case Study") !== -1) a.textContent = t("catalog.caseStudyBtn");
        else if (txt.indexOf("Repository") !== -1) a.textContent = t("catalog.repoBtn");
        else if (txt.indexOf("Live Demo") !== -1) a.textContent = t("catalog.demoBtn");
        else if (txt.indexOf("View GitHub Profile") !== -1) a.textContent = t("catalog.profileBtn");
      });
      var tpTitle = card.querySelector(".thumb-text-title");
      if (tpTitle && meta) tpTitle.textContent = meta.title;
      var tpKicker = card.querySelector(".thumb-text-kicker");
      if (tpKicker && DICT.ko["collection." + card.getAttribute("data-collection")]) tpKicker.textContent = DICT.ko["collection." + card.getAttribute("data-collection")];
      var tpCat = card.querySelector(".thumb-text-cat");
      if (tpCat && DICT.ko["filter." + card.getAttribute("data-category")]) tpCat.textContent = DICT.ko["filter." + card.getAttribute("data-category")];
      var capA = card.querySelector(".catalog-preview figcaption a");
      if (capA) capA.textContent = t("catalog.previewLink");
    });
  }

  function applyKoChrome() {
    if (currentLang !== "ko") return;
    document.documentElement.setAttribute("lang", "ko");

    var skip = document.querySelector(".skip-link");
    if (skip) skip.textContent = t("nav.skip");

    var navMap = {
      "Projects": "nav.projects",
      "Experience": "nav.experience",
      "Education": "nav.education",
      "Certifications": "nav.certifications",
      "Tech Stack": "nav.techStack"
    };
    document.querySelectorAll(".nav a, .mobile-navigation .language-menu a").forEach(function (a) {
      var key = navMap[a.textContent.trim()];
      if (key) a.textContent = t(key);
    });
    var mobileSummary = document.querySelector(".mobile-navigation summary");
    if (mobileSummary) mobileSummary.innerHTML = t("nav.menu") + ' <span aria-hidden="true">▾</span>';

    var menuToggle = document.querySelector("[data-menu-toggle]");
    if (menuToggle) {
      menuToggle.setAttribute("aria-label", t("nav.openMenu"));
      var toggleLabel = menuToggle.querySelector("span:last-child");
      if (toggleLabel) toggleLabel.textContent = t("nav.menu");
    }

    var siteMenu = document.getElementById("site-menu");
    if (siteMenu) {
      var isHomePath = /^(?:\/|\/index\.html|\/kr\/|\/kr\/index\.html)$/.test(window.location.pathname);
      siteMenu.setAttribute("aria-label", t("nav.siteMenu"));
      var overlayNav = siteMenu.querySelector("nav");
      if (overlayNav) overlayNav.setAttribute("aria-label", t("nav.siteMenu"));
      var kicker = siteMenu.querySelector(".nav-overlay-kicker");
      if (kicker) kicker.textContent = t("nav.kicker");
      var closeBtn = siteMenu.querySelector("[data-menu-close]");
      if (closeBtn) {
        closeBtn.setAttribute("aria-label", t("nav.closeMenu"));
        var closeSpan = closeBtn.querySelector("span:first-child");
        if (closeSpan) closeSpan.textContent = t("nav.close");
      }
      var overlayMap = {
        "Home": "nav.home",
        "Projects": "nav.projects",
        "Experience": "nav.experience",
        "Education": "nav.education",
        "Certifications": "nav.certifications",
        "Tech Stack": "nav.techStack",
        "Contact": "nav.contact"
      };
      siteMenu.querySelectorAll(".nav-overlay-list a").forEach(function (a) {
        var lbl = a.querySelector(".nav-overlay-label");
        if (!lbl) return;
        var orig = lbl.textContent.trim();
        var key = overlayMap[orig];
        if (key) lbl.textContent = t(key);

      });
    }

    var footerRight = document.querySelector(".footer-inner span:last-child");
    if (footerRight && footerRight.textContent.trim() === "Analytics Engineer Portfolio") {
      footerRight.textContent = t("footer.role");
    }
    var siteFooterTag = document.querySelector(".site-footer-tagline");
    if (siteFooterTag) siteFooterTag.textContent = "비즈니스 분석 · 애널리틱스 엔지니어링 · 데이터 분석";
    var siteFooterTopLbl = document.querySelector(".site-footer-top-label");
    if (siteFooterTopLbl) siteFooterTopLbl.textContent = "맨 위로";
    var siteFooterTopLink = document.querySelector(".site-footer-top-link");
    if (siteFooterTopLink) siteFooterTopLink.setAttribute("aria-label", "맨 위로 이동");
    var siteFooterSocial = document.querySelector(".site-footer-social");
    if (siteFooterSocial) siteFooterSocial.setAttribute("aria-label", "소셜 및 연락처 링크");

    document.querySelectorAll(".breadcrumb a").forEach(function (a) {
      var txt = a.textContent.trim();
      if (txt === "Home") a.textContent = t("nav.home");
      else if (txt === "Projects") a.textContent = t("nav.projects");
    });

    localizeProjectImageAlts();
    localizeLocationBadges();
    localizeContactBand();
    localizeSubpages();
    localizeCaseStudy();
    localizeCatalog();
  }

  /* =========================================================================
     Overlay Korean narrative onto centralized visualization data
     (All numeric arrays, table rows, cohort values, WAPE numbers stay intact!)
     ========================================================================= */
  function localizeViz(slug, raw) {
    if (currentLang !== "ko" || !VIZ_KO[slug] || !raw) return raw;
    var ko = VIZ_KO[slug];
    var out = Object.assign({}, raw);
    if (ko.intro) out.intro = ko.intro;
    if (ko.missingNotice) out.missingNotice = ko.missingNotice;

    if (raw.pipeline && ko.pipeline) {
      out.pipeline = Object.assign({}, raw.pipeline, {
        title: ko.pipeline.title || raw.pipeline.title,
        subtitle: ko.pipeline.subtitle || raw.pipeline.subtitle,
        evidenceLabel: ko.pipeline.evidenceLabel || raw.pipeline.evidenceLabel,
        provenance: ko.pipeline.provenance || raw.pipeline.provenance,
        stages: raw.pipeline.stages.map(function (st, i) {
          var kst = (ko.pipeline.stages && ko.pipeline.stages[i]) || {};
          return Object.assign({}, st, kst);
        })
      });
    }

    if (raw.architecture && ko.architecture) {
      out.architecture = Object.assign({}, raw.architecture, {
        title: ko.architecture.title || raw.architecture.title,
        subtitle: ko.architecture.subtitle || raw.architecture.subtitle,
        evidenceLabel: ko.architecture.evidenceLabel || raw.architecture.evidenceLabel,
        provenance: ko.architecture.provenance || raw.architecture.provenance,
        nodes: raw.architecture.nodes.map(function (n) {
          var kn = (ko.architecture.nodes && ko.architecture.nodes[n.id]) || {};
          return Object.assign({}, n, kn);
        }),
        edges: (raw.architecture.edges || []).map(function (e, i) {
          var kl = ko.architecture.edges && ko.architecture.edges[i];
          return kl ? Object.assign({}, e, { label: kl }) : e;
        })
      });
    }

    if (raw.erd && ko.erd) {
      out.erd = Object.assign({}, raw.erd, {
        title: ko.erd.title || raw.erd.title,
        subtitle: ko.erd.subtitle || raw.erd.subtitle,
        evidenceLabel: ko.erd.evidenceLabel || raw.erd.evidenceLabel,
        provenance: ko.erd.provenance || raw.erd.provenance,
        tables: raw.erd.tables.map(function (tb) {
          var kt = (ko.erd.tables && ko.erd.tables[tb.id]) || {};
          return Object.assign({}, tb, kt);
        })
      });
    }

    if (raw.analytics && ko.analytics) {
      out.analytics = Object.assign({}, raw.analytics, {
        title: ko.analytics.title || raw.analytics.title,
        subtitle: ko.analytics.subtitle || raw.analytics.subtitle,
        evidenceLabel: ko.analytics.evidenceLabel || raw.analytics.evidenceLabel,
        provenance: ko.analytics.provenance || raw.analytics.provenance
      });
      if (Array.isArray(raw.analytics.metrics) && Array.isArray(ko.analytics.metrics)) {
        out.analytics.metrics = raw.analytics.metrics.map(function (m, i) {
          var km = ko.analytics.metrics[i] || {};
          return Object.assign({}, m, km);
        });
      }
    }

    if (raw.aiMl && ko.aiMl) {
      out.aiMl = Object.assign({}, raw.aiMl, {
        title: ko.aiMl.title || raw.aiMl.title,
        subtitle: ko.aiMl.subtitle || raw.aiMl.subtitle,
        evidenceLabel: ko.aiMl.evidenceLabel || raw.aiMl.evidenceLabel,
        provenance: ko.aiMl.provenance || raw.aiMl.provenance,
        deltaText: ko.aiMl.deltaText || raw.aiMl.deltaText,
        limitations: ko.aiMl.limitations || raw.aiMl.limitations,
        bars: raw.aiMl.bars.map(function (b, i) {
          var kl = ko.aiMl.bars && ko.aiMl.bars[i];
          return kl ? Object.assign({}, b, { label: kl }) : b;
        })
      });
    }

    if (Array.isArray(raw.evidence) && Array.isArray(ko.evidence)) {
      out.evidence = raw.evidence.map(function (ev, i) {
        var ke = ko.evidence[i] || {};
        var merged = Object.assign({}, ev, {
          title: ke.title || ev.title,
          note: ke.note || ev.note
        });
        if (Array.isArray(ev.links) && Array.isArray(ke.links)) {
          merged.links = ev.links.map(function (lnk, li) {
            return ke.links[li] ? Object.assign({}, lnk, { label: ke.links[li] }) : lnk;
          });
        }
        return merged;
      });
    }

    return out;
  }

  window.PORTFOLIO_I18N = {
    lang: currentLang,
    t: t,
    buildLangUrl: buildLangUrl,
    resolveInternalHref: resolveInternalHref,
    getSavedLang: readSavedLang,
    setSavedLang: writeSavedLang,
    localizeViz: localizeViz,
    isKo: function () { return currentLang === "ko"; }
  };

  var switchersInitialized = false;

  function init() {
    updateHreflang();
    rewriteSwitcherLinks();
    if (!switchersInitialized) {
      initLanguageSwitchers();
      switchersInitialized = true;
    }
    bindLangPersistenceClicks();
    applyKoChrome();
    carryLangOnInternalLinks();
  }

  window.addEventListener("pageshow", function (ev) {
    var freshLang = detectLang();
    if (freshLang !== currentLang) {
      currentLang = freshLang;
      window.PORTFOLIO_I18N.lang = freshLang;
    }
    rewriteSwitcherLinks();
    carryLangOnInternalLinks();
    if (ev.persisted && currentLang === "ko") {
      applyKoChrome();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
