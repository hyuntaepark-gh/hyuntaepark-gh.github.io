/**
 * Canonical 18-project portfolio catalog for Hyuntae Park (Phase 13.4.16).
 * Single source of truth for Explorer, case studies, sitemap, and i18n parity.
 *
 * Evidence policy:
 * - Only verified repository URLs, live demos, years, and preview assets are set.
 * - Unverified optional metadata is explicitly null or omitted.
 * - IDC Adversarial Robustness intentionally omits year, repo URL, acronym
 *   expansion, and unverified metrics; it links only to the GitHub profile.
 * - JFK Flight Delay Analysis preserves the verified existing repository URL
 *   https://github.com/hyuntaepark-gh/JFK-Airport-Web-Scraping.
 */
window.PORTFOLIO_PROJECTS = [
  {
    "slug": "baseball-live-analytics",
    "displayOrder": 1,
    "collection": "Featured Projects",
    "featured": true,
    "featuredOrder": 1,
    "name": "Baseball Live Analytics",
    "nameKo": "실시간 야구 데이터 분석",
    "category": "Full-Stack Data Products",
    "careerPaths": [
      "Data Analytics",
      "Data Engineering",
      "Full-Stack Data Products"
    ],
    "badgeType": "Full-Stack Data Product",
    "scope": "Independent Project",
    "year": "2026",
    "lifecycle": "published",
    "status": "In Portfolio",
    "shortDescription": "An MLB analytics web application integrating live game information, pitch-by-pitch analytics, player and team stats, and transaction tracking.",
    "shortDescriptionKo": "MLB 실시간 경기 정보, 투구별 분석, 선수·팀 통계 및 트레이드 정보를 통합한 FastAPI + React + PostgreSQL 웹 애플리케이션입니다.",
    "roleSkills": [
      "Full-Stack Development",
      "FastAPI",
      "React",
      "PostgreSQL",
      "API Integration"
    ],
    "techStack": [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React",
      "REST APIs"
    ],
    "previewType": "image",
    "preview": [
      "img/baseball-live-analytics.jpg",
      1400,
      1042,
      "Live game dashboard with pitch tracking and game context"
    ],
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": null,
    "githubLabel": "GitHub Profile",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": "https://baseball-live-analytics.onrender.com/",
    "sourceStatus": "verified-live-demo",
    "snapshot": {
      "problem": "Live MLB game state, player stats, and transactions are scattered across disconnected sources.",
      "built": "Full-stack React + FastAPI + PostgreSQL sports intelligence web application.",
      "validation": "Public project documentation and the live game dashboard illustrate the integrated workflow.",
      "value": "Unifies live pitch-by-pitch tracking and roster context in one interactive interface."
    },
    "executiveSummary": "A full-stack MLB analytics web application connecting live game information, pitch-by-pitch analytics, player and team statistics, and trade/transaction tracking through API-driven data integration.",
    "businessProblem": "Analysts and fans following live games often jump across multiple tools to view pitch-level context alongside season statistics and roster transactions.",
    "objectives": [
      "Integrate live game, player, team, and transaction data via REST APIs.",
      "Persist structured statistics in PostgreSQL.",
      "Present interactive visualizations through a React frontend."
    ],
    "dataSources": "External MLB/baseball statistics APIs (exact endpoint citations pending repository check).",
    "architecture": "React interactive frontend paired with a Python FastAPI REST backend and PostgreSQL database.",
    "workflow": [
      "Fetch live game, pitch, and transaction feeds via REST APIs.",
      "Store structured player and team statistics in PostgreSQL.",
      "Render interactive analytical views in React."
    ],
    "implementation": [
      "Python FastAPI REST service layer.",
      "PostgreSQL storage for player, team, and game statistics.",
      "React frontend delivering interactive pitch-by-pitch and transaction views."
    ],
    "dataModel": null,
    "engineeringDecisions": [
      {
        "decision": "Decoupled FastAPI backend and React frontend",
        "rationale": "Separates external API ingestion and database logic from interactive browser rendering."
      }
    ],
    "dataQuality": null,
    "evaluation": null,
    "results": "The public project description documents live game tracking, player and team insights, and transaction feeds.",
    "businessValue": "Demonstrates end-to-end delivery of an API-driven full-stack analytics product from data ingestion to user-facing UI.",
    "limitations": "Public documentation does not report data freshness or application performance benchmarks.",
    "coverImage": "img/baseball-live-analytics.jpg",
    "previewImage": "img/baseball-live-analytics.jpg",
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "Baseball Live Analytics — live game dashboard with pitch tracking and game context",
      "ko": "실시간 야구 데이터 분석 — 투구 추적 및 경기 상황 대시보드 화면"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "Profile README assets",
      "branch": "—",
      "path": "img/baseball-live-analytics.jpg",
      "targetLocalPath": "img/baseball-live-analytics.jpg",
      "status": "verified_local"
    },
    "resolvedCoverUrl": "img/baseball-live-analytics.jpg",
    "coverResolution": "local_verified"
  },
  {
    "slug": "ai-warehouse-shipment-forecasting",
    "displayOrder": 2,
    "collection": "Featured Projects",
    "featured": true,
    "featuredOrder": 2,
    "name": "Warehouse Shipment Forecasting",
    "nameKo": "AI 기반 물류 출하량 예측",
    "category": "AI & Machine Learning",
    "careerPaths": [
      "Business Analytics",
      "Data Analytics",
      "Applied AI & ML"
    ],
    "badgeType": "Time-Series",
    "scope": "Independent Project",
    "year": "2026",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "Retrospective warehouse order-demand forecasting with rolling backtests and baseline comparisons.",
    "shortDescriptionKo": "롤링 백테스트와 나이브 기준선 비교를 통해 과거 물류창고 주문 수요를 예측하는 시계열 분석 프로젝트입니다.",
    "roleSkills": [
      "Time-Series Forecasting",
      "Supply Chain Analytics",
      "Operations Optimization",
      "Decision Support"
    ],
    "techStack": [
      "Python",
      "XGBoost",
      "Streamlit",
      "Time-Series Forecasting"
    ],
    "previewType": "diagram",
    "preview": null,
    "diagram": "assets/diagrams/supply-chain.svg",
    "diagramLabel": "Conceptual pipeline diagram based on GitHub repository topics (not a live screenshot).",
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/Ai-Warehouse-Shipment-Forecasting",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": "https://ai-warehouse-shipment-forecasting.onrender.com/",
    "sourceStatus": "verified-repo-and-demo",
    "snapshot": {
      "problem": "Warehouse teams need visibility into shipment demand fluctuations to balance capacity and cost.",
      "built": "Python demand forecasting workflow with a Streamlit research interface.",
      "validation": "Rolling one-week evaluation compares XGBoost with a naive forecast on 51 matched weeks.",
      "value": "Supports shipment planning and cost-aware warehouse operations."
    },
    "executiveSummary": "A capstone forecasting study comparing historical warehouse order-demand forecasts against baseline methods to support capacity and staffing decisions.",
    "businessProblem": "Unexpected shipment volume swings strain warehouse staffing, storage capacity, and logistics budgets. Forecasting demand ahead of execution helps teams plan resources more reliably.",
    "objectives": [
      "Forecast warehouse shipment demand using time-series modeling.",
      "Frame forecasting outputs as operational decision support for cost optimization."
    ],
    "dataSources": "Historical warehouse order-demand data from the capstone study. The rolling comparison uses 51 matched weeks in 2016.",
    "architecture": "The public repository documents a Python research engine and a Streamlit application for exploring the forecast experiments.",
    "workflow": [
      "Prepare historical weekly demand.",
      "Generate rolling one-week forecasts.",
      "Compare XGBoost and naive forecasts on the same weeks."
    ],
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": null,
    "dataQuality": null,
    "evaluation": "On 51 matched 2016 weeks, rolling one-week total-demand WAPE was 12.48% for XGBoost and 19.00% for the naive baseline, a 6.52 percentage-point reduction.",
    "results": "The rolling comparison found lower aggregate forecast error for XGBoost on the historical cohort.",
    "businessValue": "Connects time-series forecasting directly to warehouse capacity planning and operational cost trade-offs.",
    "limitations": "The 2016 period was reused and earlier folds informed model selection. The error reduction applies to retrospective total-demand forecasts. Operational savings were not measured.",
    "coverImage": "assets/diagrams/supply-chain.svg",
    "previewImage": "assets/diagrams/supply-chain.svg",
    "architectureImage": "assets/diagrams/supply-chain.svg",
    "galleryImages": [],
    "imageAlt": {
      "en": "Conceptual pipeline diagram for AI Warehouse Shipment Forecasting (not a live screenshot)",
      "ko": "AI 기반 물류 출하량 예측 개념적 파이프라인 다이어그램 (실제 화면 캡처 아님)"
    },
    "isConceptualCover": true,
    "coverSource": {
      "repository": "Ai-Warehouse-Shipment-Forecasting",
      "branch": "main",
      "path": "images/01_Web_Application_Overview.png",
      "targetLocalPath": "img/projects/ai-warehouse-shipment-forecasting.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/Ai-Warehouse-Shipment-Forecasting/main/images/01_Web_Application_Overview.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "end-to-end-retail-data-warehouse",
    "displayOrder": 3,
    "collection": "Featured Projects",
    "featured": true,
    "featuredOrder": 3,
    "name": "End-to-End Retail Data Warehouse",
    "nameKo": "엔드투엔드 리테일 데이터 웨어하우스",
    "category": "Data Engineering",
    "careerPaths": [
      "Business Analytics",
      "Analytics Engineering",
      "Data Analytics",
      "Data Engineering"
    ],
    "badgeType": "Data Engineering",
    "scope": "Independent Project",
    "year": "2026",
    "lifecycle": "published",
    "status": "In Portfolio",
    "shortDescription": "An end-to-end retail data warehouse connecting raw operational data, ETL workflows, dimensional modeling, and business intelligence.",
    "shortDescriptionKo": "원천 운영 데이터, ETL 워크플로, 차원 모델링, 비즈니스 인텔리전스 리포팅을 연결한 PostgreSQL 기반 리테일 데이터 웨어하우스입니다.",
    "roleSkills": [
      "Data Engineering",
      "Dimensional Modeling",
      "ETL",
      "PostgreSQL",
      "KPI Design"
    ],
    "techStack": [
      "Python",
      "SQL",
      "PostgreSQL",
      "ETL",
      "Dimensional Modeling"
    ],
    "previewType": "image",
    "preview": [
      "img/retail-data-warehouse.jpg",
      561,
      831,
      "Repository data pipeline and lineage diagram"
    ],
    "diagram": "assets/diagrams/retail-dwh.svg",
    "diagramLabel": "Conceptual pipeline diagram based on GitHub profile README (not a live screenshot).",
    "evidenceImages": [
      {
        "src": "assets/evidence/retail-erd.png",
        "alt": {
          "en": "Retail Data Warehouse star-schema entity-relationship diagram (ERD)",
          "ko": "리테일 데이터 웨어하우스 스타 스키마 ERD 다이어그램"
        }
      },
      {
        "src": "assets/evidence/retail-powerbi.png",
        "alt": {
          "en": "Retail Data Warehouse Power BI analytical dashboard report",
          "ko": "리테일 데이터 웨어하우스 Power BI 분석 대시보드 화면"
        }
      }
    ],
    "githubUrl": "https://github.com/hyuntaepark-gh/End-To-End-Retail-Data-Warehouse",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo",
    "snapshot": {
      "problem": "Operational retail records are fragmented for consistent KPI and multi-dimensional reporting.",
      "built": "ETL workflow, PostgreSQL star schema, and analytics-ready data marts.",
      "validation": "Transformation and validation checks documented in the warehouse workflow.",
      "value": "Unified analytical layer for revenue, customer, product, and operational analysis."
    },
    "executiveSummary": "This data engineering project connects raw operational retail data to business intelligence through repeatable ETL pipelines, a star-schema dimensional warehouse in PostgreSQL, and analytics-ready data marts covering revenue, customer, product, and operational metrics.",
    "businessProblem": "Raw transactional retail tables are optimized for operational recording rather than analytical querying. Without standardized ingestion, validation, and dimensional modeling, downstream BI teams risk inconsistent KPI definitions, slow multi-table joins, and manual spreadsheet reconciliation.",
    "objectives": [
      "Standardize raw operational data ingestion, transformation, and validation.",
      "Model analytical entities using a star schema suited for BI query patterns.",
      "Deliver curated, analytics-ready data marts supporting consistent KPI calculation."
    ],
    "dataSources": "The repository documents the Online Retail transaction dataset and its path through raw tables, staging, and analysis.",
    "architecture": "A layered warehouse architecture moving from raw operational inputs through Python and SQL ETL stages into a PostgreSQL dimensional warehouse organized around fact and dimension tables, feeding downstream KPI data marts.",
    "workflow": [
      "Ingest raw operational retail records into staging.",
      "Apply Python/SQL transformations and data validation checks.",
      "Load cleaned records into a star-schema dimensional model in PostgreSQL.",
      "Expose analytics-ready data marts for revenue, customer, product, and operational KPIs."
    ],
    "implementation": [
      "Python and SQL scripts coordinating ingestion, transformation, and loading steps.",
      "PostgreSQL star-schema modeling separating transactional facts from descriptive dimensions.",
      "Structured KPI definitions packaged inside analytics-ready data marts."
    ],
    "dataModel": "The PostgreSQL warehouse uses a sales fact table linked to date, customer, and product dimensions. The repository documents the star schema and layer-by-layer data lineage.",
    "engineeringDecisions": [
      {
        "decision": "Star-schema dimensional modeling over flat reporting tables",
        "rationale": "Separating facts and dimensions reduces duplicated attributes, clarifies join paths for SQL analysts, and makes KPI definitions reusable across revenue, customer, and product marts."
      },
      {
        "decision": "PostgreSQL as the analytical store",
        "rationale": "Provides strong SQL conformance, relational constraint support, and reliable local/containerized reproducibility for portfolio demonstration."
      }
    ],
    "dataQuality": "The repository documents fact-level validity checks, cross-layer reconciliation, and checks on KPI consistency. The SQL tests are organized under data_operations/90_tests.",
    "evaluation": null,
    "results": "The warehouse supplies reusable marts and executive reports for revenue, customer segmentation, and return risk.",
    "businessValue": "Establishes a single analytical foundation enabling business teams to evaluate revenue drivers, customer behavior, product mix, and operational trends from consistent SQL metrics instead of ad-hoc flat files.",
    "limitations": "Public documentation describes the pipeline, model, and dashboards. Production throughput and runtime benchmarks are unavailable.",
    "coverImage": "img/retail-data-warehouse.jpg",
    "previewImage": "img/retail-data-warehouse.jpg",
    "architectureImage": "assets/diagrams/retail-dwh.svg",
    "galleryImages": [],
    "imageAlt": {
      "en": "End-to-End Retail Data Warehouse — repository data pipeline and lineage diagram",
      "ko": "엔드투엔드 리테일 데이터 웨어하우스 — 파이프라인 및 데이터 계보 다이어그램"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "Profile README assets",
      "branch": "—",
      "path": "img/retail-data-warehouse.jpg",
      "targetLocalPath": "img/retail-data-warehouse.jpg",
      "status": "verified_local"
    },
    "resolvedCoverUrl": "img/retail-data-warehouse.jpg",
    "coverResolution": "local_verified"
  },
  {
    "slug": "ai-executive-kpi-intelligence-micro-saas",
    "displayOrder": 4,
    "collection": "Featured Projects",
    "featured": true,
    "featuredOrder": 4,
    "name": "AI Executive KPI Intelligence Micro-SaaS",
    "nameKo": "AI 기반 경영 KPI 인텔리전스 플랫폼",
    "category": "Full-Stack Data Products",
    "careerPaths": [
      "Business Analytics",
      "Analytics Engineering",
      "Applied AI & ML",
      "Full-Stack Data Products"
    ],
    "badgeType": "AI Analytics",
    "scope": "Independent Project",
    "year": "2026",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "An AI-powered analytics backend designed to transform business questions into structured KPI analysis, anomaly detection, and executive insights.",
    "shortDescriptionKo": "비즈니스 질문을 SQL 기반 KPI·원인 분석, 이상 탐지, 비동기 AI 경영진 리포팅으로 전환하는 Docker 기반 FastAPI 분석 백엔드입니다.",
    "roleSkills": [
      "Full-Stack Data Products",
      "FastAPI",
      "SQL Analytics",
      "Docker",
      "LLM Integration"
    ],
    "techStack": [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "LLM Integration"
    ],
    "previewType": "image",
    "preview": [
      "img/ai-kpi-intelligence.jpg",
      1094,
      1254,
      "FastAPI documentation showing an executive report request and response"
    ],
    "diagram": "assets/diagrams/kpi-saas.svg",
    "diagramLabel": "Conceptual system diagram based on public repository description (not a live screenshot).",
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/AI-Executive-KPI-Intelligence-Micro-SaaS",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo",
    "snapshot": {
      "problem": "Executive KPI diagnostics and anomaly explanations often depend on slow, manual ad-hoc SQL.",
      "built": "Dockerized FastAPI backend combining PostgreSQL KPI queries, anomaly detection, and async AI jobs.",
      "validation": "Public repository verified; automated test coverage and latency numbers pending direct read.",
      "value": "Bridges structured SQL analytics with automated, executive-ready narrative reporting."
    },
    "executiveSummary": "A containerized FastAPI analytics backend built to translate business questions into structured SQL-driven KPI and driver analysis, anomaly detection, risk identification, and AI-assisted executive reporting via asynchronous jobs.",
    "businessProblem": "Leadership teams frequently need fast answers to why a core metric shifted or which business drivers carry operational risk. Relying solely on manual SQL cycles delays decisions and creates inconsistent narrative summaries.",
    "objectives": [
      "Ground business-question answering in structured, SQL-driven KPI and driver analysis.",
      "Surface anomalies and operational risks systematically.",
      "Decouple slower AI reporting workloads from request handling via asynchronous jobs."
    ],
    "dataSources": "Structured business KPI records stored in PostgreSQL (exact seed tables and sample schemas pending direct repository review).",
    "architecture": "FastAPI exposes REST API endpoints over a PostgreSQL analytical backend. Asynchronous job orchestration separates compute-intensive anomaly checks and LLM executive reporting from synchronous API responses, packaged inside Docker containers.",
    "workflow": [
      "Accept structured analytics requests via FastAPI REST endpoints.",
      "Run SQL-driven KPI and business driver queries against PostgreSQL.",
      "Perform anomaly detection and risk identification.",
      "Dispatch asynchronous AI-assisted executive reporting jobs.",
      "Return structured executive insights."
    ],
    "implementation": [
      "REST API layer built with Python and FastAPI.",
      "PostgreSQL persistence supporting SQL KPI and business driver queries.",
      "Asynchronous job handling for LLM-assisted executive reporting.",
      "Containerized deployment footprint using Docker."
    ],
    "dataModel": null,
    "engineeringDecisions": [
      {
        "decision": "Asynchronous jobs for AI-assisted reporting",
        "rationale": "LLM generation and anomaly diagnostics are higher-latency than simple reads; running them asynchronously keeps API endpoints responsive."
      },
      {
        "decision": "SQL-grounded KPI analysis before LLM synthesis",
        "rationale": "Computing KPIs and drivers deterministically in SQL before passing structured outputs to the LLM keeps executive summaries anchored to real database figures."
      },
      {
        "decision": "Docker containerization",
        "rationale": "Ensures consistent runtime dependencies across local development and cloud deployment."
      }
    ],
    "dataQuality": null,
    "evaluation": null,
    "results": "Public repository metadata confirms implementation of FastAPI REST APIs, SQL KPI/driver analysis, anomaly detection, async AI jobs, and Docker containerization. No unverified latency, accuracy, or cost numbers are claimed.",
    "businessValue": "Shortens the path from raw KPI variance to structured risk identification and executive briefing while preserving SQL auditability.",
    "limitations": "Backend-centric micro-SaaS architecture; no public live demo URL is published.",
    "coverImage": "img/ai-kpi-intelligence.jpg",
    "previewImage": "img/ai-kpi-intelligence.jpg",
    "architectureImage": "assets/diagrams/kpi-saas.svg",
    "galleryImages": [],
    "imageAlt": {
      "en": "AI Executive KPI Intelligence — FastAPI documentation showing executive report request and response",
      "ko": "AI 기반 경영 KPI 인텔리전스 플랫폼 — 임원 보고서 요청 및 응답 FastAPI 문서 화면"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "AI-Executive-KPI-Intelligence-Micro-SaaS",
      "branch": "master",
      "path": "docs/End-to-End System Architecture of the KPI Intelligence System.png",
      "targetLocalPath": "img/projects/ai-executive-kpi-intelligence-micro-saas.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/AI-Executive-KPI-Intelligence-Micro-SaaS/master/docs/End-to-End%20System%20Architecture%20of%20the%20KPI%20Intelligence%20System.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "scientific-literature-research-framework",
    "displayOrder": 5,
    "collection": "Featured Projects",
    "featured": true,
    "featuredOrder": 5,
    "name": "Advanced LLM Scientific Research System",
    "nameKo": "고급 LLM 기반 과학 연구 시스템",
    "category": "Research & Experimental Projects",
    "careerPaths": [
      "Applied AI & ML"
    ],
    "badgeType": "Research & AI",
    "scope": "Independent Project",
    "year": "2026",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "A scientific literature research system integrating hybrid information retrieval, RAG, BM25/TF-IDF ranking experiments, and evidence verification.",
    "shortDescriptionKo": "BM25/TF-IDF 어휘 검색, 시맨틱 하이브리드 검색, RAG 및 근거 검증을 결합한 재현 가능한 LLM 과학 문헌 연구 시스템입니다.",
    "roleSkills": [
      "Applied AI",
      "RAG",
      "Information Retrieval",
      "Evaluation Workflows"
    ],
    "techStack": [
      "Python",
      "RAG",
      "Information Retrieval",
      "BM25",
      "TF-IDF",
      "LLM"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/Advanced-LLM-Scientific-Research-System",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo",
    "snapshot": {
      "problem": "Comparing scientific papers manually is slow and prone to ungrounded synthesis.",
      "built": "Lexical, semantic, and hybrid retrieval framework with RAG and citation verification.",
      "validation": "Reproducible evaluation workflow confirmed in GitHub profile README.",
      "value": "Supports evidence-grounded paper comparison and reproducible IR benchmarking."
    },
    "executiveSummary": "A scientific literature research system combining lexical (BM25, TF-IDF), semantic, and hybrid document retrieval with retrieval-augmented generation (RAG) and evidence-grounded analysis.",
    "businessProblem": "Research teams need to synthesize large document collections accurately without hallucinations or missing citations.",
    "objectives": [
      "Benchmark lexical, semantic, and hybrid retrieval approaches.",
      "Enable research-paper comparison and citation analysis.",
      "Enforce evidence verification inside reproducible evaluation workflows."
    ],
    "dataSources": "Scientific literature corpus (exact document set pending repository inspection).",
    "architecture": "Python information retrieval and RAG pipeline comparing BM25/TF-IDF lexical ranking with semantic and hybrid retrieval strategies.",
    "workflow": [
      "Index scientific documents for lexical and semantic search.",
      "Execute BM25, TF-IDF, and hybrid retrieval ranking experiments.",
      "Compare papers with citation analysis and evidence verification."
    ],
    "implementation": [
      "Lexical (BM25, TF-IDF), semantic, and hybrid document retrieval experiments in Python.",
      "RAG synthesis grounded in retrieved paper citations."
    ],
    "dataModel": null,
    "engineeringDecisions": [
      {
        "decision": "Hybrid retrieval benchmarking against lexical baselines",
        "rationale": "Comparing semantic/RAG methods against BM25 and TF-IDF provides measurable baselines rather than assuming neural retrieval always wins."
      }
    ],
    "dataQuality": "README confirms reproducible evaluation and evidence verification workflows. Specific retrieval metrics (e.g., Recall@K, MRR, NDCG) are pending direct repository inspection.",
    "evaluation": null,
    "results": "Confirmed on GitHub profile README. Specific benchmark scores are omitted until imported verbatim from evaluation logs.",
    "businessValue": "Applicable to enterprise knowledge management, literature review automation, and citation-backed AI research assistants.",
    "limitations": "Retrieval benchmark numbers and verified preview screenshots are pending manual update.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "Advanced LLM Scientific Research System",
      "ko": "고급 LLM 기반 과학 연구 시스템"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "Advanced-LLM-Scientific-Research-System",
      "branch": "main",
      "path": "images/01_Scientific_Research_System_Architecture.png",
      "targetLocalPath": "img/projects/scientific-literature-research-framework.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/Advanced-LLM-Scientific-Research-System/main/images/01_Scientific_Research_System_Architecture.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "malware-guard-ai",
    "displayOrder": 6,
    "collection": "Applied Machine Learning & Research",
    "featured": false,
    "featuredOrder": null,
    "name": "Malware Guard AI",
    "nameKo": "AI 기반 악성코드 탐지",
    "category": "AI & Machine Learning",
    "careerPaths": [
      "Applied AI & ML"
    ],
    "badgeType": "Machine Learning",
    "scope": "Independent Project",
    "year": "2026",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "An applied machine learning project focused on malware detection and security analytics workflows.",
    "shortDescriptionKo": "악성코드 탐지 및 보안 분석 워크플로를 중심으로 한 응용 머신러닝 프로젝트입니다.",
    "roleSkills": [
      "Applied AI",
      "Machine Learning",
      "Security Analytics"
    ],
    "techStack": [
      "Python",
      "Machine Learning"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/Malware-Guard-AI",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo-metadata-pending",
    "snapshot": {
      "problem": "Automated detection requires structured ML classification workflows over security-relevant features.",
      "built": "Applied machine learning repository listed in the owner's portfolio inventory.",
      "validation": "Detailed metrics and evaluation logs pending direct repository read.",
      "value": "Extends applied ML practice into security analytics and threat detection."
    },
    "executiveSummary": "An applied machine learning repository focused on malware detection and security analytics.",
    "businessProblem": null,
    "objectives": null,
    "dataSources": null,
    "architecture": null,
    "workflow": null,
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": null,
    "dataQuality": null,
    "evaluation": null,
    "results": null,
    "businessValue": null,
    "limitations": "Detailed dataset descriptions, model benchmarks, and preview screenshots are omitted until verified directly from the repository.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "Malware Guard AI",
      "ko": "AI 기반 악성코드 탐지"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "Malware-Guard-AI",
      "branch": "main",
      "path": "outputs/figures/roc_curves.png",
      "targetLocalPath": "img/projects/malware-guard-ai.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/Malware-Guard-AI/main/outputs/figures/roc_curves.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "mlb-statcast-analytics",
    "displayOrder": 7,
    "collection": "Applied Machine Learning & Research",
    "featured": false,
    "featuredOrder": null,
    "name": "MLB Statcast Analytics",
    "nameKo": "MLB Statcast 데이터 분석",
    "category": "AI & Machine Learning",
    "careerPaths": [
      "Data Analytics",
      "Applied AI & ML"
    ],
    "badgeType": "Sports Analytics",
    "scope": "Independent Project",
    "year": "2026",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "Comprehensive baseball analytics exploring MLB Statcast tracking data and pitch-level performance insights.",
    "shortDescriptionKo": "MLB Statcast 트래킹 데이터와 투구 단위 성과 지표를 탐색·분석하는 종합 야구 분석 프로젝트입니다.",
    "roleSkills": [
      "Sports Analytics",
      "Python",
      "Data Analysis"
    ],
    "techStack": [
      "Python",
      "MLB Statcast",
      "Data Analysis"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/MLB-Statcast-Comprehensive-Analytics",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo-metadata-pending",
    "snapshot": {
      "problem": "Pitch-level baseball tracking data requires structured analysis to surface actionable player and team insights.",
      "built": "Comprehensive Statcast analytics repository for baseball performance evaluation.",
      "validation": "Detailed metrics and notebooks pending direct repository read.",
      "value": "Demonstrates domain-specific quantitative analysis on high-granularity sports tracking data."
    },
    "executiveSummary": "A baseball analytics project focused on comprehensive MLB Statcast tracking data exploration and performance analysis.",
    "businessProblem": null,
    "objectives": null,
    "dataSources": null,
    "architecture": null,
    "workflow": null,
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": null,
    "dataQuality": null,
    "evaluation": null,
    "results": null,
    "businessValue": null,
    "limitations": "Detailed seasonal coverage, model metrics, and preview visuals are omitted until verified directly from the repository.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "MLB Statcast Analytics",
      "ko": "MLB Statcast 데이터 분석"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "MLB-Statcast-Comprehensive-Analytics",
      "branch": "main",
      "path": "images/01_pitch_mix_history.png",
      "targetLocalPath": "img/projects/mlb-statcast-analytics.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/MLB-Statcast-Comprehensive-Analytics/main/images/01_pitch_mix_history.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "epl-team-style-match-prediction",
    "displayOrder": 8,
    "collection": "Applied Machine Learning & Research",
    "featured": false,
    "featuredOrder": null,
    "name": "EPL Team Style Analysis & Match Prediction",
    "nameKo": "EPL 팀 스타일 분석 및 경기 결과 예측",
    "category": "AI & Machine Learning",
    "careerPaths": [
      "Data Analytics",
      "Applied AI & ML"
    ],
    "badgeType": "Machine Learning",
    "scope": "Independent Project",
    "year": "2025–2026",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "Unsupervised machine learning analysis of EPL team playing styles using clustering and PCA, paired with match prediction modeling.",
    "shortDescriptionKo": "PCA와 클러스터링으로 잉글랜드 프리미어리그 팀의 전술 스타일을 분류하고 경기 예측 모델과 연계한 머신러닝 프로젝트입니다.",
    "roleSkills": [
      "Unsupervised Learning",
      "PCA",
      "Clustering",
      "Predictive Modeling"
    ],
    "techStack": [
      "Python",
      "Unsupervised Learning",
      "Clustering",
      "PCA",
      "Scikit-learn"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/EPL-Team-Style-Analysis-Match-Prediction-System",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo",
    "snapshot": {
      "problem": "League standings alone obscure tactical playing styles affecting matchup outcomes.",
      "built": "PCA and clustering analysis of EPL playing styles combined with match prediction.",
      "validation": "Direct public GitHub repository verified.",
      "value": "Demonstrates combining unsupervised segmentation with supervised prediction."
    },
    "executiveSummary": "Verified public repository analyzing English Premier League team playing styles through unsupervised machine learning (PCA and clustering) integrated with match prediction.",
    "businessProblem": "Summary tables flatten distinct tactical identities into a single point total. Unsupervised profiling reveals latent style groups that enrich predictive analysis.",
    "objectives": [
      "Reduce high-dimensional team performance features via PCA.",
      "Cluster EPL teams into interpretable playing-style segments.",
      "Apply style insights in a match prediction system."
    ],
    "dataSources": "EPL team and match statistics (verify exact season span inside repository README).",
    "architecture": "Python machine learning workflow combining dimensionality reduction (PCA), clustering, match prediction, and documentation/dashboard components.",
    "workflow": [
      "Prepare team-level match statistics.",
      "Apply PCA and clustering to profile playing styles.",
      "Evaluate match prediction modeling."
    ],
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": [
      {
        "decision": "Unsupervised profiling prior to match prediction",
        "rationale": "Provides interpretable tactical segments and reduces feature collinearity through PCA."
      }
    ],
    "dataQuality": null,
    "evaluation": null,
    "results": "Direct public repository URL verified. Specific cross-validation accuracy or silhouette scores are omitted until inspected directly in the notebooks.",
    "businessValue": "Transfers directly to customer segmentation, product profiling, and behavioral analytics in business settings.",
    "limitations": "Quantitative model metrics and exact sample seasons are pending manual import.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "EPL Team Style Analysis & Match Prediction",
      "ko": "EPL 팀 스타일 분석 및 경기 결과 예측"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "EPL-Team-Style-Analysis-Match-Prediction-System",
      "branch": "main",
      "path": "screenshot/epl_pca_team_styles.png",
      "targetLocalPath": "img/projects/epl-team-style-match-prediction.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/EPL-Team-Style-Analysis-Match-Prediction-System/main/screenshot/epl_pca_team_styles.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "idc-adversarial-robustness",
    "displayOrder": 9,
    "collection": "Applied Machine Learning & Research",
    "featured": false,
    "featuredOrder": null,
    "name": "IDC Adversarial Robustness",
    "nameKo": "IDC 적대적 공격 강건성 연구",
    "category": "Adversarial Machine Learning",
    "careerPaths": [
      "Applied AI & ML"
    ],
    "badgeType": "Research",
    "scope": "In Portfolio",
    "year": null,
    "lifecycle": "active",
    "status": "In Portfolio",
    "shortDescription": "A deep learning research project focused on adversarial attacks, model robustness, and explainable AI.",
    "shortDescriptionKo": "적대적 공격, 모델 강건성 및 설명 가능한 인공지능을 중심으로 한 딥러닝 연구 프로젝트.",
    "roleSkills": [
      "Deep Learning",
      "Adversarial Attacks",
      "Model Robustness",
      "Explainable AI"
    ],
    "techStack": [
      "PyTorch",
      "Deep Learning",
      "Adversarial Attacks",
      "Model Robustness",
      "Explainable AI"
    ],
    "previewType": "image",
    "preview": "img/projects/idc-adversarial-robustness.png",
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/IDC-Adversarial-Robustness",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": "https://github.com/hyuntaepark-gh",
    "githubProfileLabel": "View GitHub Profile",
    "liveDemoUrl": null,
    "sourceStatus": "verified-profile-readme-only",
    "snapshot": null,
    "executiveSummary": "A deep learning research project focused on adversarial attacks, model robustness, and explainable AI.",
    "businessProblem": null,
    "objectives": [
      "Deep Learning",
      "Adversarial Attacks",
      "Model Robustness",
      "Explainable AI"
    ],
    "dataSources": null,
    "architecture": null,
    "workflow": null,
    "implementation": [
      "Verified focus areas listed on the GitHub profile README: Deep Learning, Adversarial Attacks, Model Robustness, and Explainable AI.",
      "Verified framework reference from the portfolio tech stack: PyTorch."
    ],
    "dataModel": null,
    "engineeringDecisions": null,
    "dataQuality": null,
    "evaluation": null,
    "results": null,
    "businessValue": null,
    "limitations": "This entry reflects only verified information from the owner's public GitHub profile README and portfolio tech stack. Publication year, dedicated repository URL, dataset, model architectures, and evaluation metrics are intentionally omitted until verified.",
    "coverImage": "img/projects/idc-adversarial-robustness.png",
    "previewImage": "img/projects/idc-adversarial-robustness.png",
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "IDC Adversarial Robustness — final results overview",
      "ko": "IDC 적대적 공격 강건성 연구 — 최종 결과 요약"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "https://github.com/hyuntaepark-gh/IDC-Adversarial-Robustness",
      "branch": "main",
      "path": "images/FINAL_RESULTS_OVERVIEW.png",
      "targetLocalPath": "img/projects/idc-adversarial-robustness.png",
      "rawUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/IDC-Adversarial-Robustness/main/images/FINAL_RESULTS_OVERVIEW.png",
      "status": "verified_local_copy"
    },
    "resolvedCoverUrl": null,
    "coverResolution": "unresolved"
  },
  {
    "slug": "applied-ai-research-lab",
    "displayOrder": 10,
    "collection": "Applied Machine Learning & Research",
    "featured": false,
    "featuredOrder": null,
    "name": "Applied AI Research Lab",
    "nameKo": "응용 AI 연구 프로젝트",
    "category": "Research & Experimental Projects",
    "careerPaths": [
      "Applied AI & ML"
    ],
    "badgeType": "Research",
    "scope": "Independent Project",
    "year": "2026",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "An experimental research lab repository exploring applied AI workflows, modeling prototypes, and evaluation methods.",
    "shortDescriptionKo": "응용 AI 워크플로, 모델링 프로토타입 및 평가 방법을 탐색하는 실험적 리서치 랩 저장소입니다.",
    "roleSkills": [
      "Applied AI",
      "Experimentation",
      "Evaluation"
    ],
    "techStack": [
      "Python",
      "Applied AI",
      "Machine Learning"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/Applied-AI-Research-Lab",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo-metadata-pending",
    "snapshot": {
      "problem": "Applied AI ideas require structured prototyping and evaluation before product integration.",
      "built": "Research lab repository documenting applied AI experiments.",
      "validation": "Detailed experiment logs pending direct repository read.",
      "value": "Provides a sandbox for testing emerging AI workflows and evaluation approaches."
    },
    "executiveSummary": "An applied AI research lab repository dedicated to experimental prototyping and evaluation workflows.",
    "businessProblem": null,
    "objectives": null,
    "dataSources": null,
    "architecture": null,
    "workflow": null,
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": null,
    "dataQuality": null,
    "evaluation": null,
    "results": null,
    "businessValue": null,
    "limitations": "Specific experiments, evaluation scores, and preview visuals are omitted until verified directly from the repository.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "Applied AI Research Lab",
      "ko": "응용 AI 연구 프로젝트"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "Applied-AI-Research-Lab",
      "branch": "main",
      "path": "images/research_lab_overview.png",
      "targetLocalPath": "img/projects/applied-ai-research-lab.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/Applied-AI-Research-Lab/main/images/research_lab_overview.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "customer-churn-decision-analytics",
    "displayOrder": 11,
    "collection": "Business Analytics & Data Intelligence",
    "featured": false,
    "featuredOrder": null,
    "name": "Churn Decision Analytics",
    "nameKo": "고객 이탈 예측 및 의사결정 분석",
    "category": "Business Intelligence & Analytics",
    "careerPaths": [
      "Business Analytics",
      "Data Analytics",
      "Applied AI & ML"
    ],
    "badgeType": "Decision Analytics",
    "scope": "Independent Project",
    "year": "2026",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "Predictive customer churn modeling paired with cost-sensitive learning and profit-oriented retention strategy evaluation.",
    "shortDescriptionKo": "예측적 고객 이탈 모델링과 비용 민감 학습(Cost-Sensitive Learning)을 결합해 수익 중심의 고객 유지 전략을 평가한 프로젝트입니다.",
    "roleSkills": [
      "Decision Analytics",
      "Predictive Modeling",
      "Cost-Sensitive Learning",
      "Retention Strategy"
    ],
    "techStack": [
      "Python",
      "Predictive Modeling",
      "Cost-Sensitive Learning",
      "Business Analytics"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/Customer-Churn-Decision-Analytics",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo",
    "snapshot": {
      "problem": "Accuracy alone treats false positives and missed churn events as equal business costs.",
      "built": "Churn prediction combined with cost-sensitive evaluation for retention targeting.",
      "validation": "Public repository verified in GitHub's decision-analytics topic index.",
      "value": "Aligns machine learning targeting directly with retention profit optimization."
    },
    "executiveSummary": "A verified public repository connecting predictive customer churn modeling with cost-sensitive learning and profit-optimization decision framing for retention strategy.",
    "businessProblem": "Standard classification accuracy ignores asymmetric business costs—contacting non-churners wastes budget, while missing at-risk customers forfeits recurring revenue.",
    "objectives": [
      "Predict customer churn risk using Python modeling.",
      "Apply cost-sensitive learning to align retention targeting with expected profit."
    ],
    "dataSources": "Customer churn dataset documented in the repository (exact source pending inspection).",
    "architecture": "Python predictive modeling and cost-sensitive decision-analytics pipeline.",
    "workflow": [
      "Prepare customer churn features.",
      "Train supervised churn prediction models.",
      "Evaluate retention thresholds using cost-sensitive decision criteria."
    ],
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": [
      {
        "decision": "Cost-sensitive evaluation over accuracy",
        "rationale": "Directly connects model thresholds to real retention intervention costs and business profit."
      }
    ],
    "dataQuality": null,
    "evaluation": null,
    "results": "Repository verified public on GitHub. Specific model metrics (e.g., ROC-AUC or expected profit) are omitted until read directly from verified outputs.",
    "businessValue": "Demonstrates commercial judgment by framing machine learning around unit economics and retention ROI rather than abstract metrics.",
    "limitations": "The public project description does not report model benchmarks or measured retention lift.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "Churn Decision Analytics",
      "ko": "고객 이탈 예측 및 의사결정 분석"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "Customer-Churn-Decision-Analytics",
      "branch": "main",
      "path": "images/02_contract_service_heatmap.png",
      "targetLocalPath": "img/projects/customer-churn-decision-analytics.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/Customer-Churn-Decision-Analytics/main/images/02_contract_service_heatmap.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "olist-sql-analytics",
    "displayOrder": 12,
    "collection": "Business Analytics & Data Intelligence",
    "featured": false,
    "featuredOrder": null,
    "name": "Olist SQL Analytics",
    "nameKo": "Olist 이커머스 SQL 분석",
    "category": "Business Intelligence & Analytics",
    "careerPaths": [
      "Business Analytics",
      "Analytics Engineering",
      "Data Analytics"
    ],
    "badgeType": "SQL Analytics",
    "scope": "Independent Project",
    "year": "2025–2026",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "Advanced SQL analysis covering e-commerce revenue performance, cohort retention, and core business KPIs in PostgreSQL.",
    "shortDescriptionKo": "이커머스 매출 성과, 고객 코호트 유지율(m0–m6), 핵심 비즈니스 KPI를 PostgreSQL 18로 분석한 프로젝트입니다.",
    "roleSkills": [
      "Business Analytics",
      "Advanced SQL",
      "Cohort Retention",
      "KPI Reporting"
    ],
    "techStack": [
      "SQL",
      "PostgreSQL"
    ],
    "previewType": "image",
    "preview": [
      "img/olist-sql-analytics.jpg",
      801,
      677,
      "Olist customer cohort retention matrix"
    ],
    "diagram": "assets/diagrams/olist-sql.svg",
    "diagramLabel": "Conceptual SQL analytics workflow based on GitHub profile README (not a live screenshot).",
    "evidenceImages": [
      {
        "src": "assets/evidence/olist-erd.png",
        "alt": {
          "en": "Olist e-commerce relational database entity-relationship diagram (ERD)",
          "ko": "Olist 이커머스 관계형 데이터베이스 ERD 다이어그램"
        }
      },
      {
        "src": "assets/evidence/olist-cohort.png",
        "alt": {
          "en": "Olist customer cohort retention analysis heatmap matrix",
          "ko": "Olist 고객 코호트 리텐션 분석 히트맵 매트릭스"
        }
      }
    ],
    "githubUrl": "https://github.com/hyuntaepark-gh/Olist-SQL-Analytics",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo",
    "snapshot": {
      "problem": "Top-line revenue totals obscure repeat-customer retention and cohort behavior.",
      "built": "Structured SQL analytical queries for revenue analysis, cohort retention, and business KPIs.",
      "validation": "Delivered-order coverage checked across four relational tables.",
      "value": "Clarifies customer retention dynamics alongside core e-commerce revenue metrics."
    },
    "executiveSummary": "An advanced SQL business analytics project focused on evaluating e-commerce revenue performance, customer cohort retention, and business KPIs using structured relational querying.",
    "businessProblem": "E-commerce businesses often track aggregate sales while missing whether growth is driven by healthy customer retention or constant acquisition spend. Cohort-level SQL analysis is required to separate those drivers.",
    "objectives": [
      "Measure revenue performance accurately using structured SQL aggregations.",
      "Evaluate customer cohort retention across acquisition periods.",
      "Produce clear, decision-oriented business KPIs."
    ],
    "dataSources": "Brazilian E-Commerce Public Dataset by Olist, loaded into PostgreSQL 18.",
    "architecture": "The PostgreSQL setup and validation scripts precede KPI, order funnel, cohort retention, and delivery delay analysis.",
    "workflow": [
      "Review relational table relationships and order/customer completeness.",
      "Compute revenue performance metrics via advanced SQL.",
      "Group customers into cohorts to measure retention over time.",
      "Consolidate outputs into business KPI summaries."
    ],
    "implementation": [
      "Advanced SQL queries targeting revenue breakdown, cohort retention, and business KPI calculation."
    ],
    "dataModel": "The Olist schema relates orders to item, payment, and review records. The ERD below documents the relational model.",
    "engineeringDecisions": [
      {
        "decision": "SQL-first analytical layer",
        "rationale": "Performing cohort and KPI aggregation directly in SQL ensures repeatable, transparent metric logic that can plug straight into BI tools like Tableau or Power BI."
      }
    ],
    "dataQuality": "The order coverage check reconciles delivered orders across orders, order items, payments, and reviews before analysis.",
    "evaluation": null,
    "results": "The published cohort analysis shows a sharp drop in customer retention after the first purchase, identifying a reason to investigate post-purchase engagement.",
    "businessValue": "Equips business and marketing stakeholders with retention visibility to guide customer lifecycle decisions beyond total revenue.",
    "limitations": "The findings describe behavior in the Olist dataset. The analysis does not measure the effect of a retention intervention.",
    "coverImage": "assets/evidence/olist-erd.png",
    "previewImage": "assets/evidence/olist-erd.png",
    "architectureImage": "assets/diagrams/olist-sql.svg",
    "galleryImages": [],
    "imageAlt": {
      "en": "Olist SQL Analytics — customer cohort retention matrix",
      "ko": "Olist 이커머스 SQL 분석 — 고객 코호트 리텐션 매트릭스"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "Olist-SQL-Analytics",
      "branch": "main",
      "path": "docs/schema/ERD_Olist_Schema.png",
      "targetLocalPath": "img/projects/olist-sql-analytics.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/Olist-SQL-Analytics/main/docs/schema/ERD_Olist_Schema.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "aws-sql-database-analytics",
    "displayOrder": 13,
    "collection": "Business Analytics & Data Intelligence",
    "featured": false,
    "featuredOrder": null,
    "name": "AWS SQL Database Analytics",
    "nameKo": "AWS 기반 SQL 데이터베이스 분석",
    "category": "Data Engineering",
    "careerPaths": [
      "Analytics Engineering",
      "Data Analytics",
      "Data Engineering"
    ],
    "badgeType": "SQL & Cloud",
    "scope": "Independent Project",
    "year": "2025",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "Hands-on cloud database practice covering relational design, normalization, and business SQL queries on AWS.",
    "shortDescriptionKo": "AWS 환경에서 관계형 설계, 정규화 및 비즈니스 SQL 쿼리를 수행한 클라우드 데이터베이스 실습 프로젝트입니다.",
    "roleSkills": [
      "SQL",
      "Relational Design",
      "Normalization",
      "AWS"
    ],
    "techStack": [
      "AWS",
      "SQL",
      "Relational Databases"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/AWS-SQL-Database-Analytics",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo-metadata-pending",
    "snapshot": {
      "problem": "Applying relational database design and SQL querying in a cloud environment.",
      "built": "Structured SQL database analytics exercises covering schema design and business queries.",
      "validation": "Detailed query outputs pending direct repository read.",
      "value": "Builds practical cloud SQL and relational modeling foundations."
    },
    "executiveSummary": "Hands-on database practice covering relational design, normalization, and business SQL queries in an AWS environment.",
    "businessProblem": null,
    "objectives": null,
    "dataSources": null,
    "architecture": null,
    "workflow": null,
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": null,
    "dataQuality": null,
    "evaluation": null,
    "results": null,
    "businessValue": null,
    "limitations": "Specific AWS service configurations, query outputs, and screenshots are omitted until verified directly from the repository.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "AWS SQL Database Analytics",
      "ko": "AWS 기반 SQL 데이터베이스 분석"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "AWS-SQL-Database-Analytics",
      "branch": "main",
      "path": "screenshots/01-system-architecture-diagram.png",
      "targetLocalPath": "img/projects/aws-sql-database-analytics.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/AWS-SQL-Database-Analytics/main/screenshots/01-system-architecture-diagram.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "tableau-visualization-projects",
    "displayOrder": 14,
    "collection": "Business Analytics & Data Intelligence",
    "featured": false,
    "featuredOrder": null,
    "name": "Tableau Visualization Projects",
    "nameKo": "Tableau 데이터 시각화 프로젝트",
    "category": "Business Intelligence & Analytics",
    "careerPaths": [
      "Business Analytics",
      "Data Analytics"
    ],
    "badgeType": "BI & Visualization",
    "scope": "Independent Project",
    "year": "2025",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "Interactive Tableau dashboards visualizing sports and global-development datasets for exploratory storytelling.",
    "shortDescriptionKo": "스포츠 및 글로벌 개발 데이터를 탐색적으로 시각화한 인터랙티브 Tableau 대시보드 프로젝트 모음입니다.",
    "roleSkills": [
      "Tableau",
      "Data Visualization",
      "Dashboard Design"
    ],
    "techStack": [
      "Tableau",
      "Data Visualization",
      "Business Intelligence"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/Tableau-Visualization-Projects",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo-metadata-pending",
    "snapshot": {
      "problem": "Raw multi-dimensional datasets benefit from interactive visual exploration.",
      "built": "Collection of Tableau visualization dashboards across sports and global-development topics.",
      "validation": "Dashboard screenshots pending direct export.",
      "value": "Communicates trends and comparisons through accessible interactive visuals."
    },
    "executiveSummary": "Interactive Tableau dashboards visualizing sports and global-development datasets.",
    "businessProblem": null,
    "objectives": null,
    "dataSources": null,
    "architecture": null,
    "workflow": null,
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": null,
    "dataQuality": null,
    "evaluation": null,
    "results": null,
    "businessValue": null,
    "limitations": "Workbook screenshots and dataset citations are omitted until verified directly from the repository.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "Tableau Visualization Projects",
      "ko": "Tableau 데이터 시각화 프로젝트"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "Tableau-Visualization-Projects",
      "branch": "main",
      "path": "3-nba-scoring-evolution-player-similarity/images/1. Hans Rosling Gapminder.jpg",
      "targetLocalPath": "img/projects/tableau-visualization-projects.jpg",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/Tableau-Visualization-Projects/main/3-nba-scoring-evolution-player-similarity/images/1.%20Hans%20Rosling%20Gapminder.jpg",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "sap-s4hana-labs",
    "displayOrder": 15,
    "collection": "Business Analytics & Data Intelligence",
    "featured": false,
    "featuredOrder": null,
    "name": "SAP S/4HANA Labs",
    "nameKo": "SAP S/4HANA 실습 프로젝트",
    "category": "Business Intelligence & Analytics",
    "careerPaths": [
      "Business Analytics"
    ],
    "badgeType": "Enterprise ERP",
    "scope": "Independent Project",
    "year": "2025",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "Hands-on ERP labs using Global Bike to practice end-to-end business processes in SAP S/4HANA.",
    "shortDescriptionKo": "Global Bike 시나리오를 활용해 SAP S/4HANA의 엔드투엔드 비즈니스 프로세스를 실습한 ERP 프로젝트입니다.",
    "roleSkills": [
      "SAP S/4HANA",
      "ERP Processes",
      "Supply Chain"
    ],
    "techStack": [
      "SAP S/4HANA",
      "ERP"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/SAP-S4HANA-Labs",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo-metadata-pending",
    "snapshot": {
      "problem": "Understanding how enterprise transactions generate operational data across business functions.",
      "built": "Structured SAP S/4HANA Global Bike ERP laboratory exercises.",
      "validation": "Lab documentation pending direct repository read.",
      "value": "Connects analytics engineering with real-world enterprise ERP process flows."
    },
    "executiveSummary": "Hands-on ERP labs using Global Bike to practice business processes in SAP S/4HANA.",
    "businessProblem": null,
    "objectives": null,
    "dataSources": null,
    "architecture": null,
    "workflow": null,
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": null,
    "dataQuality": null,
    "evaluation": null,
    "results": null,
    "businessValue": null,
    "limitations": "Individual module artifacts and screenshots are omitted until verified directly from the repository.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "SAP S/4HANA Labs",
      "ko": "SAP S/4HANA 실습 프로젝트"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "SAP-S4HANA-Labs",
      "branch": "main",
      "path": "screenshot/SAP_EasyAccess_MainMenu.png",
      "targetLocalPath": "img/projects/sap-s4hana-labs.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/SAP-S4HANA-Labs/main/screenshot/SAP_EasyAccess_MainMenu.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "jfk-airport-flight-delay-analysis",
    "displayOrder": 16,
    "collection": "Additional Analytics Projects",
    "featured": false,
    "featuredOrder": null,
    "name": "JFK Flight Delay Analysis",
    "nameKo": "JFK 공항 항공편 지연 분석",
    "category": "Business Intelligence & Analytics",
    "careerPaths": [
      "Data Analytics"
    ],
    "badgeType": "EDA & Scraping",
    "scope": "Independent Project",
    "year": "2020",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "Web scraping and exploratory analysis of JFK Airport flight data to examine airline and seasonal delay patterns.",
    "shortDescriptionKo": "JFK 공항 항공편 데이터를 웹 스크래핑으로 수집해 항공사·계절별 지연 패턴을 탐색적으로 분석한 프로젝트입니다.",
    "roleSkills": [
      "Web Scraping",
      "Python",
      "Exploratory Data Analysis"
    ],
    "techStack": [
      "Python",
      "Web Scraping",
      "Exploratory Data Analysis"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/JFK-Airport-Web-Scraping",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo",
    "snapshot": {
      "problem": "Raw flight schedules lack accessible summaries of carrier and seasonal delay patterns.",
      "built": "Python web scraping script paired with exploratory delay analysis.",
      "validation": "Direct public GitHub repository verified.",
      "value": "Demonstrates collecting unstructured external data and turning it into structured analysis."
    },
    "executiveSummary": "A verified public repository collecting JFK Airport flight records via web scraping and analyzing airline and seasonal delay patterns.",
    "businessProblem": "When clean public APIs are unavailable, analysts must extract, clean, and structure external web data reliably before performing exploratory analysis.",
    "objectives": [
      "Collect JFK Airport flight data through web scraping.",
      "Explore airline-level and seasonal delay tendencies."
    ],
    "dataSources": "Web-scraped JFK Airport flight records (exact capture window documented in the repository).",
    "architecture": "Python web scraping and exploratory data analysis scripts.",
    "workflow": [
      "Scrape raw JFK Airport flight records.",
      "Clean and structure collected fields.",
      "Explore carrier and seasonal delay distributions."
    ],
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": null,
    "dataQuality": null,
    "evaluation": null,
    "results": "Direct public repository URL verified (JFK-Airport-Web-Scraping). Exact delay percentages or record counts are omitted until inspected directly.",
    "businessValue": "Demonstrates practical data acquisition from semi-structured web sources and exploratory operational analysis.",
    "limitations": "Web-scraped snapshots depend on source markup and capture date; exact delay figures are pending manual import.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "JFK Flight Delay Analysis",
      "ko": "JFK 공항 항공편 지연 분석"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "JFK-Airport-Flight-Delay-Analysis",
      "branch": "main",
      "path": "images/33_executive_summary_final.png",
      "targetLocalPath": "img/projects/jfk-airport-flight-delay-analysis.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/JFK-Airport-Flight-Delay-Analysis/main/images/33_executive_summary_final.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "bitcoin-price-regression",
    "displayOrder": 17,
    "collection": "Additional Analytics Projects",
    "featured": false,
    "featuredOrder": null,
    "name": "Bitcoin Price Regression",
    "nameKo": "비트코인 가격 회귀 분석",
    "category": "AI & Machine Learning",
    "careerPaths": [
      "Data Analytics",
      "Applied AI & ML"
    ],
    "badgeType": "Regression",
    "scope": "Independent Project",
    "year": "2020",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "Exploratory regression analysis examining historical Bitcoin pricing patterns and statistical relationships.",
    "shortDescriptionKo": "과거 비트코인 가격 패턴과 통계적 관계를 탐색하는 회귀 분석 프로젝트입니다.",
    "roleSkills": [
      "Regression Analysis",
      "Exploratory Data Analysis",
      "Statistics"
    ],
    "techStack": [
      "Python",
      "Regression",
      "Data Analysis"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/Bitcoin-Price-Regression-Analysis",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo-metadata-pending",
    "snapshot": {
      "problem": "Evaluating statistical relationships in volatile historical asset prices.",
      "built": "Regression analysis repository exploring Bitcoin price series.",
      "validation": "Model metrics pending direct repository read.",
      "value": "Demonstrates foundational statistical modeling and exploratory analysis."
    },
    "executiveSummary": "A regression analysis project examining historical Bitcoin price series and statistical relationships.",
    "businessProblem": null,
    "objectives": null,
    "dataSources": null,
    "architecture": null,
    "workflow": null,
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": null,
    "dataQuality": null,
    "evaluation": null,
    "results": null,
    "businessValue": null,
    "limitations": "Specific regression metrics, sample periods, and charts are omitted until verified directly from the repository.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "Bitcoin Price Regression",
      "ko": "비트코인 가격 회귀 분석"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "Bitcoin-Price-Regression-Analysis",
      "branch": "main",
      "path": "images/35_final_HARX_crisis_window.png",
      "targetLocalPath": "img/projects/bitcoin-price-regression.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/Bitcoin-Price-Regression-Analysis/main/images/35_final_HARX_crisis_window.png",
    "coverResolution": "remote_github_raw"
  },
  {
    "slug": "moneyball-analysis",
    "displayOrder": 18,
    "collection": "Additional Analytics Projects",
    "featured": false,
    "featuredOrder": null,
    "name": "Moneyball Analysis",
    "nameKo": "머니볼 데이터 분석",
    "category": "Business Intelligence & Analytics",
    "careerPaths": [
      "Data Analytics"
    ],
    "badgeType": "Sports Analytics",
    "scope": "Independent Project",
    "year": "2025",
    "lifecycle": "published",
    "status": "Public Repository",
    "shortDescription": "Quantitative baseball analytics exploring player value, team efficiency, and Moneyball-style statistical evaluation.",
    "shortDescriptionKo": "선수 가치, 팀 효율성 및 머니볼 스타일의 통계적 평가를 탐색하는 정량 야구 분석 프로젝트입니다.",
    "roleSkills": [
      "Statistical Analysis",
      "Sports Analytics",
      "Data Analysis"
    ],
    "techStack": [
      "Python",
      "Statistics",
      "Sports Analytics"
    ],
    "previewType": "text",
    "preview": null,
    "diagram": null,
    "diagramLabel": null,
    "evidenceImages": [],
    "githubUrl": "https://github.com/hyuntaepark-gh/Moneyball-Analysis",
    "githubLabel": "Repository ↗",
    "githubProfileUrl": null,
    "githubProfileLabel": null,
    "liveDemoUrl": null,
    "sourceStatus": "verified-repo-metadata-pending",
    "snapshot": {
      "problem": "Identifying undervalued performance contributions under resource constraints.",
      "built": "Moneyball-inspired statistical baseball analysis repository.",
      "validation": "Detailed outputs pending direct repository read.",
      "value": "Applies quantitative evaluation frameworks to resource-allocation decisions."
    },
    "executiveSummary": "A quantitative baseball analytics project exploring player value and efficiency through Moneyball-style statistical evaluation.",
    "businessProblem": null,
    "objectives": null,
    "dataSources": null,
    "architecture": null,
    "workflow": null,
    "implementation": null,
    "dataModel": null,
    "engineeringDecisions": null,
    "dataQuality": null,
    "evaluation": null,
    "results": null,
    "businessValue": null,
    "limitations": "Specific statistical outputs, datasets, and visuals are omitted until verified directly from the repository.",
    "coverImage": null,
    "previewImage": null,
    "architectureImage": null,
    "galleryImages": [],
    "imageAlt": {
      "en": "Moneyball Analysis",
      "ko": "머니볼 데이터 분석"
    },
    "isConceptualCover": false,
    "coverSource": {
      "repository": "Moneyball-Analysis",
      "branch": "main",
      "path": "visuals/obp_vs_runs.png",
      "targetLocalPath": "img/projects/moneyball-analysis.png",
      "status": "pending_original_asset"
    },
    "resolvedCoverUrl": "https://raw.githubusercontent.com/hyuntaepark-gh/Moneyball-Analysis/main/visuals/obp_vs_runs.png",
    "coverResolution": "remote_github_raw"
  }
];
