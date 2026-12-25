/**
 * Phase 11 — Centralized Interactive Visualization Metadata
 *
 * Evidence policy:
 * - Every table, column, key, KPI figure, cohort percentage, endpoint, and WAPE
 *   metric below comes directly from verified repository documentation or
 *   committed evidence screenshots in this portfolio.
 * - No fabricated business results, accuracy scores, credentials, or
 *   unverified architectural services are included.
 * - Conceptual workflow diagrams are explicitly labeled as conceptual rather
 *   than live execution monitoring.
 */

window.PORTFOLIO_VIZ_DATA = {
  /* =========================================================================
     1. End-to-End Retail Data Warehouse
     ========================================================================= */
  "end-to-end-retail-data-warehouse": {
    intro:
      "Inspect the documented ETL lineage, star-schema PostgreSQL warehouse, Power BI KPI snapshot, and verification artifacts.",
    pipeline: {
      title: "Interactive Retail Data Pipeline",
      subtitle:
        "Select a stage to inspect its role, inputs, outputs, technologies, and documented validation checks.",
      evidenceLabel: "Documented Pipeline Lineage",
      evidenceType: "verified",
      provenance:
        "Derived directly from img/retail-data-warehouse.jpg and repository documentation (End-To-End-Retail-Data-Warehouse). This is an interactive documentation view, not live execution monitoring.",
      stages: [
        {
          id: "raw",
          step: "Stage 01",
          name: "Raw Ingestion",
          sub: "online_retail_raw",
          purpose:
            "Land the Online Retail transaction dataset into raw PostgreSQL tables before applying cleansing rules.",
          technologies: ["Python", "SQL", "PostgreSQL"],
          inputs: "Online Retail transaction dataset",
          outputs: "online_retail_raw table",
          validation:
            "Preserves source structure for cross-layer reconciliation downstream."
        },
        {
          id: "staging",
          step: "Stage 02",
          name: "Staging & Cleaning",
          sub: "online_retail_clean",
          purpose:
            "Standardize schemas, cleanse and deduplicate records, and derive the return indicator flag (is_return).",
          technologies: ["Python", "SQL", "ETL"],
          inputs: "online_retail_raw",
          outputs: "online_retail_clean",
          validation:
            "Schema standardization, deduplication, and return flag derivation documented in the pipeline diagram."
        },
        {
          id: "warehouse",
          step: "Stage 03",
          name: "Star-Schema Warehouse",
          sub: "fact_sales + 3 dims",
          purpose:
            "Separate transactional facts from descriptive date, customer, and product dimensions as the single source of truth.",
          technologies: ["PostgreSQL", "Dimensional Modeling", "SQL"],
          inputs: "online_retail_clean",
          outputs: "fact_sales, dim_date, dim_customer, dim_product",
          validation:
            "Fact-level validity checks and cross-layer reconciliation documented in data_operations/90_tests."
        },
        {
          id: "marts",
          step: "Stage 04",
          name: "Analytics Marts",
          sub: "customer_segments",
          purpose:
            "Package curated KPI and segmentation tables to simplify repeatable analytical querying.",
          technologies: ["SQL", "PostgreSQL"],
          inputs: "Star-schema warehouse tables",
          outputs: "customer_segments (and planned KPI marts per diagram)",
          validation:
            "KPI consistency checks across warehouse layers (data_operations/90_tests)."
        },
        {
          id: "bi",
          step: "Stage 05",
          name: "BI & Consumption",
          sub: "Power BI / Tableau",
          purpose:
            "Deliver executive KPI monitoring plus revenue, customer, and returns analysis to business stakeholders.",
          technologies: ["Power BI", "Tableau"],
          inputs: "Analytics marts & warehouse views",
          outputs: "Executive KPI Dashboard, Revenue & Returns Analysis",
          validation:
            "Published Power BI snapshot verified in assets/evidence/retail-powerbi.png."
        }
      ]
    },

    architecture: {
      title: "Warehouse Architecture Explorer",
      subtitle:
        "Select any component to highlight its connected data dependencies and review documented implementation notes.",
      evidenceLabel: "Verified Architecture Diagram",
      evidenceType: "verified",
      provenance:
        "Grounded in the committed pipeline diagram and ERD screenshot. No external cloud services or unverified orchestrators are added.",
      nodes: [
        {
          id: "src",
          label: "Online Retail Data",
          sub: "Raw Transactions",
          x: 20, y: 110, w: 145, h: 64,
          role: "Source",
          summary: "Operational retail transaction records feeding the raw layer.",
          details: "Documented as the Online Retail transaction dataset entering the warehouse ingestion step."
        },
        {
          id: "raw_tbl",
          label: "RAW Layer",
          sub: "online_retail_raw",
          x: 200, y: 110, w: 145, h: 64,
          role: "Ingestion",
          summary: "Landing table preserving raw operational records in PostgreSQL.",
          details: "Isolates source data before transformations run so downstream counts can be reconciled."
        },
        {
          id: "stg",
          label: "STAGING Layer",
          sub: "online_retail_clean",
          x: 380, y: 110, w: 155, h: 64,
          role: "Transformation",
          summary: "Applies schema standardization, cleansing, deduplication, and return flag derivation.",
          details: "Produces clean, typed records ready for dimensional key assignment."
        },
        {
          id: "dwh",
          label: "Core Warehouse",
          sub: "Star Schema (PG)",
          x: 570, y: 110, w: 155, h: 64,
          role: "Modeling",
          summary: "PostgreSQL star schema with fact_sales linked to dim_date, dim_customer, and dim_product.",
          details: "Reduces duplicated descriptive attributes and clarifies SQL join paths."
        },
        {
          id: "tests",
          label: "Quality Tests",
          sub: "data_operations/90_tests",
          x: 570, y: 215, w: 155, h: 56,
          role: "Validation",
          summary: "SQL tests checking fact validity, cross-layer reconciliation, and KPI consistency.",
          details: "Organized under data_operations/90_tests in the public repository."
        },
        {
          id: "marts",
          label: "Analytics Marts",
          sub: "customer_segments",
          x: 380, y: 215, w: 155, h: 56,
          role: "Aggregation",
          summary: "Reusable analytical marts supporting segmentation and KPI reporting.",
          details: "Diagram notes customer_segments plus planned KPI marts."
        },
        {
          id: "bi",
          label: "BI & Reporting",
          sub: "Power BI / Tableau",
          x: 185, y: 215, w: 155, h: 56,
          role: "Consumption",
          summary: "Executive KPI Dashboard covering revenue, orders, customers, AOV, and returns.",
          details: "Power BI output captured in assets/evidence/retail-powerbi.png."
        }
      ],
      edges: [
        { from: "src", to: "raw_tbl", label: "Load" },
        { from: "raw_tbl", to: "stg", label: "Standardize & Clean" },
        { from: "stg", to: "dwh", label: "Load Star Schema" },
        { from: "dwh", to: "tests", label: "Validate" },
        { from: "dwh", to: "marts", label: "Curate Marts" },
        { from: "marts", to: "bi", label: "Serve KPIs" }
      ]
    },

    erd: {
      title: "Retail Star-Schema ERD Explorer",
      subtitle:
        "Inspect the four tables, columns, inferred data categories, and key relationships from the verified Power BI/warehouse ERD.",
      evidenceLabel: "Verified Schema Screenshot",
      evidenceType: "verified",
      provenance:
        "Transcribed directly from assets/evidence/retail-erd.png (A·Z = text, 123 = numeric, clock = date, check = boolean). No credentials or sample rows are included.",
      tables: [
        {
          id: "fact_sales",
          name: "fact_sales",
          role: "fact",
          roleLabel: "Fact Table",
          x: 20, y: 110, w: 180, h: 170,
          description: "Core transactional sales fact table linking invoice line items to date, customer, and product dimensions.",
          columns: [
            { name: "invoice_no", type: "text", key: "" },
            { name: "date_key", type: "numeric", key: "FK" },
            { name: "customer_id", type: "text", key: "FK" },
            { name: "stock_code", type: "text", key: "FK" },
            { name: "quantity", type: "numeric", key: "" },
            { name: "unit_price", type: "numeric", key: "" },
            { name: "revenue", type: "numeric", key: "" },
            { name: "is_return", type: "boolean", key: "" }
          ]
        },
        {
          id: "dim_customer",
          name: "dim_customer",
          role: "dim",
          roleLabel: "Dimension",
          x: 340, y: 20, w: 180, h: 74,
          description: "Customer dimension capturing country-level geographic context.",
          columns: [
            { name: "customer_id", type: "text", key: "PK" },
            { name: "country", type: "text", key: "" }
          ]
        },
        {
          id: "dim_date",
          name: "dim_date",
          role: "dim",
          roleLabel: "Dimension",
          x: 340, y: 116, w: 180, h: 196,
          description: "Calendar dimension enabling year, quarter, month, weekday, and weekend slicing.",
          columns: [
            { name: "date_key", type: "numeric", key: "PK" },
            { name: "date", type: "date", key: "" },
            { name: "year", type: "numeric", key: "" },
            { name: "quarter", type: "numeric", key: "" },
            { name: "month", type: "numeric", key: "" },
            { name: "month_name", type: "text", key: "" },
            { name: "day", type: "numeric", key: "" },
            { name: "day_of_week", type: "numeric", key: "" },
            { name: "day_name", type: "text", key: "" },
            { name: "is_weekend", type: "boolean", key: "" }
          ]
        },
        {
          id: "dim_product",
          name: "dim_product",
          role: "dim",
          roleLabel: "Dimension",
          x: 340, y: 332, w: 180, h: 74,
          description: "Product dimension mapping stock codes to product descriptions.",
          columns: [
            { name: "stock_code", type: "text", key: "PK" },
            { name: "description", type: "text", key: "" }
          ]
        }
      ],
      relations: [
        { from: "fact_sales", to: "dim_customer", on: "fact_sales.customer_id = dim_customer.customer_id", card: "N : 1" },
        { from: "fact_sales", to: "dim_date", on: "fact_sales.date_key = dim_date.date_key", card: "N : 1" },
        { from: "fact_sales", to: "dim_product", on: "fact_sales.stock_code = dim_product.stock_code", card: "N : 1" }
      ]
    },

    analytics: {
      type: "kpi-snapshot",
      title: "Executive KPI Snapshot (Power BI Output)",
      subtitle:
        "Published top-level KPI values captured in the repository's Power BI dashboard screenshot.",
      evidenceLabel: "Verified BI Screenshot",
      evidenceType: "verified",
      provenance:
        "Values transcribed verbatim from assets/evidence/retail-powerbi.png. Currency unit and exact reporting cutoff date are not labeled on the screenshot; interpret MoM percentages strictly as the snapshot state shown.",
      metrics: [
        { label: "Revenue", value: "8.91M", note: "Headline total (unit unlabeled in screenshot)", tone: "accent" },
        { label: "Orders", value: "19K", note: "Headline count from dashboard card", tone: "neutral" },
        { label: "Customers", value: "13K", note: "Headline count from dashboard card", tone: "neutral" },
        { label: "AOV", value: "6.34K", note: "Reported average order value card", tone: "neutral" },
        { label: "MoM Change (Revenue)", value: "-55.40%", note: "Month-over-month snapshot variance", tone: "neg" },
        { label: "MoM Change (Orders)", value: "-70.73%", note: "Month-over-month snapshot variance", tone: "neg" }
      ]
    },

    evidence: [
      {
        title: "Star-Schema Join Pattern (Reconstructed from Verified ERD)",
        note: "Illustrative SQL query matching the exact table and column names verified in assets/evidence/retail-erd.png.",
        code:
`SELECT
  d.year,
  d.month_name,
  c.country,
  COUNT(DISTINCT f.invoice_no) AS orders,
  SUM(f.revenue)               AS revenue
FROM fact_sales f
JOIN dim_date d     ON f.date_key = d.date_key
JOIN dim_customer c ON f.customer_id = c.customer_id
JOIN dim_product p  ON f.stock_code = p.stock_code
WHERE f.is_return = FALSE
GROUP BY d.year, d.month_name, c.country;`
      },
      {
        title: "Quality & Reconciliation Structure",
        note: "The repository organizes validation SQL tests under data_operations/90_tests covering fact-level validity, cross-layer reconciliation, and KPI consistency. Automated pass/fail logs are not published in this static site.",
        links: [
          { label: "View GitHub Repository ↗", href: "https://github.com/hyuntaepark-gh/End-To-End-Retail-Data-Warehouse" },
          { label: "Open ERD Screenshot ↗", href: "../../assets/evidence/retail-erd.png" },
          { label: "Open Power BI Screenshot ↗", href: "../../assets/evidence/retail-powerbi.png" }
        ]
      }
    ]
  },

  /* =========================================================================
     2. AI Executive KPI Intelligence Micro-SaaS
     ========================================================================= */
  "ai-executive-kpi-intelligence-micro-saas": {
    intro:
      "Explore the containerized FastAPI + PostgreSQL + async LLM reporting architecture and verified endpoint contract.",
    architecture: {
      title: "Interactive System Architecture Explorer",
      subtitle:
        "Select a component to trace how a business question moves from REST request to SQL-grounded executive insight.",
      evidenceLabel: "Documented Architecture",
      evidenceType: "conceptual",
      provenance:
        "Built strictly from the public repository metadata and verified FastAPI screenshot (img/ai-kpi-intelligence.jpg). Does not include unverified cloud vendors or vector databases.",
      nodes: [
        {
          id: "client",
          label: "Caller / Docs UI",
          sub: "HTTP POST JSON",
          x: 20, y: 95, w: 145, h: 64,
          role: "Client",
          summary: "Sends natural-language business questions (e.g., \"Why did revenue drop last month?\") to the API.",
          details: "Verified via FastAPI OpenAPI Swagger UI screenshot calling POST /v1/ask-executive."
        },
        {
          id: "api",
          label: "FastAPI Service",
          sub: "POST /v1/ask-executive",
          x: 200, y: 95, w: 165, h: 64,
          role: "API Layer",
          summary: "REST API layer validating requests, enforcing x-api-key header auth, and coordinating responses.",
          details: "Packaged with Python & FastAPI inside Docker containers. API key value is omitted here for hygiene."
        },
        {
          id: "sql",
          label: "PostgreSQL KPIs",
          sub: "SQL & Driver Queries",
          x: 405, y: 35, w: 160, h: 64,
          role: "Data Layer",
          summary: "Deterministic SQL-driven KPI and business driver calculations anchored in PostgreSQL.",
          details: "Computes numeric metrics prior to narrative synthesis so executive reports remain grounded."
        },
        {
          id: "anom",
          label: "Anomaly & Risk",
          sub: "Async Diagnostics",
          x: 405, y: 150, w: 160, h: 64,
          role: "Analytics",
          summary: "Identifies KPI anomalies and operational risks via asynchronous job handling.",
          details: "Separates slower diagnostic checks and LLM generation from synchronous request routing."
        },
        {
          id: "llm",
          label: "LLM Synthesis",
          sub: "mode: agent_llm",
          x: 605, y: 95, w: 145, h: 64,
          role: "AI Reporting",
          summary: "Formats structured CFO-style executive_summary, key_findings, drivers, and next_actions.",
          details: "Exact response schema confirmed in img/ai-kpi-intelligence.jpg."
        }
      ],
      edges: [
        { from: "client", to: "api", label: "POST question" },
        { from: "api", to: "sql", label: "Run KPI SQL" },
        { from: "api", to: "anom", label: "Dispatch checks" },
        { from: "sql", to: "llm", label: "Structured metrics" },
        { from: "anom", to: "llm", label: "Anomaly context" },
        { from: "llm", to: "api", label: "final_report JSON" }
      ]
    },
    evidence: [
      {
        title: "Verified Endpoint Contract — POST /v1/ask-executive (Key Redacted)",
        note: "Structure taken from img/ai-kpi-intelligence.jpg. Header credential value and sample request ID are intentionally omitted/redacted.",
        code:
`POST /v1/ask-executive
Header: x-api-key: <REDACTED>
Content-Type: application/json

Request:
{
  "question": "Why did revenue drop last month?"
}

Response (200 OK — schema fields verified):
{
  "request_id": "<uuid>",
  "mode": "agent_llm",
  "latency_ms": "<local dev timing omitted>",
  "final_report": {
    "executive_summary": "...",
    "key_findings": ["..."],
    "drivers": ["..."],
    "next_actions": ["..."]
  }
}`
      },
      {
        title: "Repository & Evidence Links",
        note: "Automated test coverage, production latency benchmarks, and cost-per-request metrics are not published in the portfolio.",
        links: [
          { label: "View GitHub Repository ↗", href: "https://github.com/hyuntaepark-gh/AI-Executive-KPI-Intelligence-Micro-SaaS" },
          { label: "Open FastAPI Screenshot ↗", href: "../../img/ai-kpi-intelligence.jpg" }
        ]
      }
    ]
  },

  /* =========================================================================
     3. Olist SQL Analytics
     ========================================================================= */
  "olist-sql-analytics": {
    intro:
      "Explore the PostgreSQL 18 relational schema from pgAdmin and inspect the exact customer cohort retention matrix.",
    erd: {
      title: "Olist Relational ERD Explorer (PostgreSQL 18)",
      subtitle:
        "Filter or select tables to inspect primary keys, foreign keys, exact column data types, and order relationships.",
      evidenceLabel: "Verified pgAdmin ERD",
      evidenceType: "verified",
      provenance:
        "Transcribed directly from assets/evidence/olist-erd.png (olist schema in olist_db). Column names preserve exact Olist dataset spelling (including product_name_lenght / product_description_lenght). Note: geolocation appears in the pgAdmin table tree (9 tables total) but is not drawn on the ERD canvas.",
      tables: [
        {
          id: "orders",
          name: "orders",
          role: "fact",
          roleLabel: "Core Entity",
          x: 225, y: 120, w: 185, h: 170,
          description: "Central order lifecycle table connecting customers, items, payments, and reviews.",
          columns: [
            { name: "order_id", type: "text", key: "PK" },
            { name: "customer_id", type: "text", key: "FK" },
            { name: "order_status", type: "text", key: "" },
            { name: "order_purchase_timestamp", type: "timestamp", key: "" },
            { name: "order_approved_at", type: "timestamp", key: "" },
            { name: "order_delivered_carrier_date", type: "timestamp", key: "" },
            { name: "order_delivered_customer_date", type: "timestamp", key: "" },
            { name: "order_estimated_delivery_date", type: "timestamp", key: "" }
          ]
        },
        {
          id: "order_reviews",
          name: "order_reviews",
          role: "core",
          roleLabel: "Relational",
          x: 10, y: 110, w: 175, h: 145,
          description: "Customer review scores, comments, and creation/answer timestamps per order.",
          columns: [
            { name: "review_id", type: "text", key: "" },
            { name: "order_id", type: "text", key: "FK" },
            { name: "review_score", type: "integer", key: "" },
            { name: "review_comment_title", type: "text", key: "" },
            { name: "review_comment_message", type: "text", key: "" },
            { name: "review_creation_date", type: "timestamp", key: "" },
            { name: "review_answer_timestamp", type: "timestamp", key: "" }
          ]
        },
        {
          id: "customers",
          name: "customers",
          role: "dim",
          roleLabel: "Dimension",
          x: 450, y: 180, w: 180, h: 115,
          description: "Customer identifiers (order-scoped and unique) and city/state location fields.",
          columns: [
            { name: "customer_id", type: "text", key: "PK" },
            { name: "customer_unique_id", type: "text", key: "" },
            { name: "customer_zip_code_prefix", type: "text", key: "" },
            { name: "customer_city", type: "text", key: "" },
            { name: "customer_state", type: "text", key: "" }
          ]
        },
        {
          id: "order_payments",
          name: "order_payments",
          role: "core",
          roleLabel: "Relational",
          x: 170, y: 330, w: 190, h: 115,
          description: "Payment sequences, payment types, installments, and amounts per order.",
          columns: [
            { name: "order_id", type: "text", key: "PK" },
            { name: "payment_sequential", type: "integer", key: "PK" },
            { name: "payment_type", type: "text", key: "" },
            { name: "payment_installments", type: "integer", key: "" },
            { name: "payment_value", type: "numeric(12,2)", key: "" }
          ]
        },
        {
          id: "order_items",
          name: "order_items",
          role: "fact",
          roleLabel: "Line Items",
          x: 450, y: 30, w: 180, h: 130,
          description: "Item-level prices, freight values, shipping limits, and seller/product links.",
          columns: [
            { name: "order_id", type: "text", key: "PK" },
            { name: "order_item_id", type: "integer", key: "PK" },
            { name: "product_id", type: "text", key: "FK" },
            { name: "seller_id", type: "text", key: "FK" },
            { name: "shipping_limit_date", type: "timestamp", key: "" },
            { name: "price", type: "numeric(12,2)", key: "" },
            { name: "freight_value", type: "numeric(12,2)", key: "" }
          ]
        },
        {
          id: "sellers",
          name: "sellers",
          role: "dim",
          roleLabel: "Dimension",
          x: 230, y: 15, w: 175, h: 85,
          description: "Seller identifiers and city/state location attributes.",
          columns: [
            { name: "seller_id", type: "text", key: "PK" },
            { name: "seller_zip_code_prefix", type: "text", key: "" },
            { name: "seller_city", type: "text", key: "" },
            { name: "seller_state", type: "text", key: "" }
          ]
        },
        {
          id: "products",
          name: "products",
          role: "dim",
          roleLabel: "Dimension",
          x: 450, y: 320, w: 185, h: 135,
          description: "Product catalog attributes including category, weight, and dimensions.",
          columns: [
            { name: "product_id", type: "text", key: "PK" },
            { name: "product_category_name", type: "text", key: "" },
            { name: "product_name_lenght", type: "integer", key: "" },
            { name: "product_description_lenght", type: "integer", key: "" },
            { name: "product_photos_qty", type: "integer", key: "" },
            { name: "product_weight_g", type: "integer", key: "" },
            { name: "product_length_cm", type: "integer", key: "" },
            { name: "product_height_cm", type: "integer", key: "" },
            { name: "product_width_cm", type: "integer", key: "" }
          ]
        },
        {
          id: "product_category_name_translation",
          name: "product_category_name_translation",
          role: "dim",
          roleLabel: "Lookup",
          x: 10, y: 15, w: 190, h: 72,
          description: "Maps Portuguese category names to English equivalents.",
          columns: [
            { name: "product_category_name", type: "text", key: "PK" },
            { name: "product_category_name_english", type: "text", key: "" }
          ]
        }
      ],
      relations: [
        { from: "orders", to: "customers", on: "orders.customer_id = customers.customer_id", card: "N : 1" },
        { from: "order_reviews", to: "orders", on: "order_reviews.order_id = orders.order_id", card: "N : 1" },
        { from: "order_payments", to: "orders", on: "order_payments.order_id = orders.order_id", card: "N : 1" },
        { from: "order_items", to: "orders", on: "order_items.order_id = orders.order_id", card: "N : 1" },
        { from: "order_items", to: "sellers", on: "order_items.seller_id = sellers.seller_id", card: "N : 1" },
        { from: "order_items", to: "products", on: "order_items.product_id = products.product_id", card: "N : 1" }
      ]
    },

    analytics: {
      type: "cohort-retention",
      title: "Customer Cohort Retention Explorer (m0–m6)",
      subtitle:
        "Filter by acquisition year, switch between the retention matrix heatmap and retention curve, or inspect any cell for exact cohort size and rate.",
      evidenceLabel: "Verified Query Output",
      evidenceType: "verified",
      provenance:
        "All 23 rows (2016-09-01 through 2018-08-01), cohort_customers counts, m0–m6 percentages, and [null] entries are transcribed verbatim from assets/evidence/olist-cohort.png (pgAdmin 4 Data Output). Note the tiny 2016-12-01 cohort (n = 1) shows m1 = 100.0% because it represents a single returning customer.",
      periods: ["m0", "m1", "m2", "m3", "m4", "m5", "m6"],
      rows: [
        { month: "2016-09-01", year: "2016", size: 1,    vals: [100.0, null, null, null, null, null, null] },
        { month: "2016-10-01", year: "2016", size: 262,  vals: [100.0, null, null, null, null, null, 0.4] },
        { month: "2016-12-01", year: "2016", size: 1,    vals: [100.0, 100.0, null, null, null, null, null] },
        { month: "2017-01-01", year: "2017", size: 717,  vals: [100.0, 0.3, 0.3, 0.1, 0.4, 0.1, 0.4] },
        { month: "2017-02-01", year: "2017", size: 1628, vals: [100.0, 0.2, 0.3, 0.1, 0.4, 0.1, 0.2] },
        { month: "2017-03-01", year: "2017", size: 2503, vals: [100.0, 0.4, 0.4, 0.4, 0.4, 0.2, 0.2] },
        { month: "2017-04-01", year: "2017", size: 2256, vals: [100.0, 0.6, 0.2, 0.2, 0.3, 0.3, 0.4] },
        { month: "2017-05-01", year: "2017", size: 3451, vals: [100.0, 0.5, 0.5, 0.3, 0.3, 0.3, 0.4] },
        { month: "2017-06-01", year: "2017", size: 3037, vals: [100.0, 0.5, 0.4, 0.4, 0.3, 0.4, 0.4] },
        { month: "2017-07-01", year: "2017", size: 3752, vals: [100.0, 0.5, 0.3, 0.2, 0.3, 0.2, 0.3] },
        { month: "2017-08-01", year: "2017", size: 4057, vals: [100.0, 0.7, 0.3, 0.3, 0.3, 0.5, 0.3] },
        { month: "2017-09-01", year: "2017", size: 4004, vals: [100.0, 0.7, 0.5, 0.3, 0.4, 0.2, 0.2] },
        { month: "2017-10-01", year: "2017", size: 4328, vals: [100.0, 0.7, 0.3, 0.1, 0.2, 0.2, 0.2] },
        { month: "2017-11-01", year: "2017", size: 7060, vals: [100.0, 0.6, 0.4, 0.2, 0.2, 0.2, 0.1] },
        { month: "2017-12-01", year: "2017", size: 5338, vals: [100.0, 0.2, 0.3, 0.3, 0.3, 0.2, 0.2] },
        { month: "2018-01-01", year: "2018", size: 6842, vals: [100.0, 0.3, 0.4, 0.3, 0.3, 0.2, 0.2] },
        { month: "2018-02-01", year: "2018", size: 6288, vals: [100.0, 0.3, 0.4, 0.3, 0.3, 0.2, 0.2] },
        { month: "2018-03-01", year: "2018", size: 6774, vals: [100.0, 0.4, 0.3, 0.3, 0.1, 0.1, null] },
        { month: "2018-04-01", year: "2018", size: 6582, vals: [100.0, 0.6, 0.3, 0.2, 0.1, null, null] },
        { month: "2018-05-01", year: "2018", size: 6506, vals: [100.0, 0.5, 0.3, 0.2, null, null, null] },
        { month: "2018-06-01", year: "2018", size: 5878, vals: [100.0, 0.4, 0.3, null, null, null, null] },
        { month: "2018-07-01", year: "2018", size: 5949, vals: [100.0, 0.5, null, null, null, null, null] },
        { month: "2018-08-01", year: "2018", size: 6144, vals: [100.0, null, null, null, null, null, null] }
      ]
    },

    evidence: [
      {
        title: "Evidence & Validation Links",
        note: "Delivered-order coverage is reconciled across orders, order_items, order_payments, and order_reviews prior to KPI and cohort analysis.",
        links: [
          { label: "View GitHub Repository ↗", href: "https://github.com/hyuntaepark-gh/Olist-SQL-Analytics" },
          { label: "Open Full ERD Screenshot ↗", href: "../../assets/evidence/olist-erd.png" },
          { label: "Open Cohort Matrix Screenshot ↗", href: "../../assets/evidence/olist-cohort.png" }
        ]
      }
    ]
  },

  /* =========================================================================
     4. AI Warehouse Shipment Forecasting
     ========================================================================= */
  "ai-warehouse-shipment-forecasting": {
    intro:
      "Review the verified rolling one-week WAPE benchmark comparison, forecasting workflow, and evaluation limitations.",
    architecture: {
      title: "Forecasting Research & Exploration Architecture",
      subtitle:
        "Select a component to inspect the documented Python forecasting engine and Streamlit interface.",
      evidenceLabel: "Documented Architecture",
      evidenceType: "conceptual",
      provenance:
        "Based strictly on the public repository summary (Ai-Warehouse-Shipment-Forecasting). No unverified feature stores or live deployment pipelines are invented.",
      nodes: [
        {
          id: "hist",
          label: "Historical Demand",
          sub: "51 Matched 2016 Weeks",
          x: 20, y: 80, w: 165, h: 64,
          role: "Data Input",
          summary: "Historical warehouse order-demand series used in the capstone rolling evaluation.",
          details: "Evaluation covers 51 matched weeks in 2016."
        },
        {
          id: "eng",
          label: "Python Research Engine",
          sub: "XGBoost vs. Naive",
          x: 230, y: 80, w: 175, h: 64,
          role: "Modeling",
          summary: "Runs rolling one-week total-demand forecasts comparing XGBoost against a naive baseline.",
          details: "Produces retrospective WAPE comparison metrics."
        },
        {
          id: "eval",
          label: "Backtest Evaluation",
          sub: "WAPE Comparison",
          x: 450, y: 30, w: 165, h: 64,
          role: "Validation",
          summary: "Evaluates total-demand error across matched weeks: 12.48% (XGBoost) vs. 19.00% (Naive).",
          details: "Caveat: 2016 window was reused and earlier folds informed model selection."
        },
        {
          id: "ui",
          label: "Streamlit App",
          sub: "Research Interface",
          x: 450, y: 130, w: 165, h: 64,
          role: "Interface",
          summary: "Interactive interface for exploring historical forecast experiments.",
          details: "Public Render link is documented in project metadata (may sleep/time out when idle)."
        }
      ],
      edges: [
        { from: "hist", to: "eng", label: "Weekly demand" },
        { from: "eng", to: "eval", label: "Rolling 1-wk forecasts" },
        { from: "eng", to: "ui", label: "Explore results" }
      ]
    },
    aiMl: {
      title: "Rolling One-Week WAPE Benchmark",
      subtitle:
        "Documented total-demand forecast error across 51 matched weeks in 2016 (lower WAPE indicates lower aggregate percentage error).",
      evidenceLabel: "Verified Evaluation Metric",
      evidenceType: "verified",
      provenance:
        "Figures quoted verbatim from the verified project evaluation record in js/projects-data.js. Applies strictly to retrospective total-demand forecasts; operational cost savings were not measured.",
      metricUnit: "WAPE (%)",
      maxScale: 25,
      bars: [
        { label: "XGBoost (Rolling 1-wk)", value: 12.48, kind: "model" },
        { label: "Naive Baseline", value: 19.00, kind: "baseline" }
      ],
      deltaText: "−6.52 percentage points vs. naive baseline on 51 matched 2016 weeks",
      limitations: [
        "The 2016 evaluation period was reused and earlier folds informed model selection.",
        "Error reduction reflects retrospective total-demand forecasts only — not live production accuracy.",
        "Downstream warehouse staffing or operational cost savings were not measured."
      ]
    },
    evidence: [
      {
        title: "Repository & Live Demo Links",
        note: "Prediction-vs-actual weekly series CSVs are not yet published in this static portfolio, so no synthetic weekly line chart is rendered.",
        links: [
          { label: "View GitHub Repository ↗", href: "https://github.com/hyuntaepark-gh/Ai-Warehouse-Shipment-Forecasting" }
        ]
      }
    ]
  },

  /* =========================================================================
     5. Baseball Live Analytics
     ========================================================================= */
  "baseball-live-analytics": {
    intro:
      "Inspect the full-stack MLB analytics architecture connecting external sports APIs, PostgreSQL persistence, and the React dashboard.",
    architecture: {
      title: "Full-Stack Live Analytics Architecture",
      subtitle:
        "Select any component to trace how live game state, pitch-by-pitch data, and roster context reach the browser.",
      evidenceLabel: "Documented Architecture",
      evidenceType: "conceptual",
      provenance:
        "Derived from the project description and verified dashboard screenshot (img/baseball-live-analytics.jpg). External API vendor names not verified in code are omitted.",
      nodes: [
        {
          id: "ext",
          label: "MLB Stats APIs",
          sub: "Live Feeds & Rosters",
          x: 20, y: 85, w: 150, h: 64,
          role: "External Source",
          summary: "Provides live game state, pitch-by-pitch events, player/team stats, and transactions.",
          details: "Exact endpoint paths are pending public repository linking."
        },
        {
          id: "api",
          label: "FastAPI Backend",
          sub: "Python REST API",
          x: 215, y: 85, w: 155, h: 64,
          role: "Service Layer",
          summary: "Fetches, structures, and serves live game, pitch, and transaction endpoints.",
          details: "Decouples external API ingestion from browser rendering."
        },
        {
          id: "pg",
          label: "PostgreSQL DB",
          sub: "Structured Stats",
          x: 415, y: 30, w: 155, h: 64,
          role: "Persistence",
          summary: "Stores structured player, team, and game statistics for fast querying.",
          details: "Schema DDL is not published in this static portfolio."
        },
        {
          id: "react",
          label: "React Frontend",
          sub: "Command Center UI",
          x: 415, y: 140, w: 155, h: 64,
          role: "Presentation",
          summary: "Renders Live Games, 9-zone Batter Hot Zone (wOBA), Pitch Sequence, and Selected Pitch Details.",
          details: "UI verified in img/baseball-live-analytics.jpg."
        }
      ],
      edges: [
        { from: "ext", to: "api", label: "REST feeds" },
        { from: "api", to: "pg", label: "Persist stats" },
        { from: "pg", to: "api", label: "Query history" },
        { from: "api", to: "react", label: "JSON API" }
      ]
    },
    evidence: [
      {
        title: "Documented Dashboard Modules (from Verified Screenshot)",
        note: "Visible navigation & analytics panels in img/baseball-live-analytics.jpg: Live Games (Realtime / Today's Games / By Date), Batter Hot Zone (9-zone wOBA), Pitch Sequence (Attack Score, Threat, Confidence), Selected Pitch Details (Zone, Spin rate, Horizontal/Vertical break), Standings, Predictions, Probable Pitchers, Draft, Trades, Ballpark Intelligence, Prospects, and Minor League. Latency and data-freshness benchmarks are not published.",
        links: [
          { label: "Open Dashboard Screenshot ↗", href: "../../img/baseball-live-analytics.jpg" }
        ]
      }
    ]
  },

  /* =========================================================================
     6. Scientific Literature Research Framework
     ========================================================================= */
  "scientific-literature-research-framework": {
    intro:
      "Review the documented hybrid information retrieval and evidence-grounded RAG workflow.",
    pipeline: {
      title: "Hybrid Retrieval & RAG Workflow",
      subtitle:
        "Conceptual stage walkthrough based on the public GitHub profile README. Benchmark scores (Recall@K, MRR, NDCG) are omitted until imported from verified logs.",
      evidenceLabel: "Conceptual Workflow",
      evidenceType: "conceptual",
      provenance:
        "Derived from GitHub profile README summary. Not a live retrieval demo.",
      stages: [
        {
          id: "index",
          step: "Stage 01",
          name: "Document Indexing",
          sub: "Scientific corpus",
          purpose: "Prepare scientific papers for both lexical and semantic retrieval experiments.",
          technologies: ["Python", "Information Retrieval"],
          inputs: "Scientific literature corpus",
          outputs: "Searchable lexical & semantic indices",
          validation: "Reproducible evaluation workflow noted in README."
        },
        {
          id: "rank",
          step: "Stage 02",
          name: "Lexical & Hybrid Ranking",
          sub: "BM25 · TF-IDF · Hybrid",
          purpose: "Benchmark semantic and hybrid retrieval strategies directly against classical BM25 and TF-IDF baselines.",
          technologies: ["BM25", "TF-IDF", "Hybrid Retrieval"],
          inputs: "Research queries",
          outputs: "Ranked candidate passages",
          validation: "Baseline comparison methodology documented; numeric scores pending export."
        },
        {
          id: "rag",
          step: "Stage 03",
          name: "Grounded RAG & Citations",
          sub: "Evidence verification",
          purpose: "Synthesize paper comparisons while enforcing citation checks against retrieved evidence.",
          technologies: ["RAG", "LLM", "Evidence Verification"],
          inputs: "Top-ranked passages with citations",
          outputs: "Citation-backed research comparison",
          validation: "Evidence verification step documented in README."
        }
      ]
    },
    missingNotice:
      "Numeric retrieval benchmarks (Recall@K, MRR, NDCG) and a direct repository URL are not yet published in this portfolio, so benchmark bar charts are intentionally omitted."
  },

  /* =========================================================================
     7. Customer Churn Decision Analytics
     ========================================================================= */
  "customer-churn-decision-analytics": {
    intro:
      "Review the cost-sensitive churn decision workflow linking prediction outputs to retention targeting.",
    pipeline: {
      title: "Cost-Sensitive Churn Modeling Workflow",
      subtitle:
        "Conceptual walkthrough of how predictive churn modeling aligns with asymmetric retention costs.",
      evidenceLabel: "Conceptual Workflow",
      evidenceType: "conceptual",
      provenance:
        "Derived from verified repository topic metadata (Customer-Churn-Decision-Analytics). ROC-AUC, confusion matrix, and profit curve charts are omitted until exported verbatim from repository notebooks.",
      stages: [
        {
          id: "prep",
          step: "Stage 01",
          name: "Feature Preparation",
          sub: "Churn dataset",
          purpose: "Prepare customer-level features for supervised churn classification.",
          technologies: ["Python", "Business Analytics"],
          inputs: "Customer churn records",
          outputs: "Modeling feature table",
          validation: "Exact dataset source and split details pending inspection."
        },
        {
          id: "model",
          step: "Stage 02",
          name: "Churn Prediction",
          sub: "Supervised modeling",
          purpose: "Estimate customer churn risk probabilities.",
          technologies: ["Python", "Predictive Modeling"],
          inputs: "Prepared features",
          outputs: "Churn risk scores",
          validation: "Numeric ROC-AUC / F1 scores omitted pending notebook export."
        },
        {
          id: "cost",
          step: "Stage 03",
          name: "Cost-Sensitive Thresholding",
          sub: "Profit-oriented targeting",
          purpose: "Evaluate retention intervention thresholds under asymmetric false-positive vs. false-negative business costs.",
          technologies: ["Cost-Sensitive Learning", "Decision Analytics"],
          inputs: "Churn scores + cost assumptions",
          outputs: "Retention targeting strategy",
          validation: "Measured retention lift is not reported in public metadata."
        }
      ]
    },
    missingNotice:
      "Confusion matrices, ROC curves, and expected-profit figures are not yet exported from the repository, so quantitative charts are intentionally omitted."
  },

  /* =========================================================================
     8. EPL Team Style & Match Prediction
     ========================================================================= */
  "epl-team-style-match-prediction": {
    intro:
      "Review the two-stage unsupervised style profiling and match prediction workflow.",
    pipeline: {
      title: "PCA, Clustering & Prediction Workflow",
      subtitle:
        "Conceptual walkthrough of the verified public EPL analytics repository.",
      evidenceLabel: "Conceptual Workflow",
      evidenceType: "conceptual",
      provenance:
        "Derived from verified GitHub repository metadata (EPL-Team-Style-Analysis-Match-Prediction-System). No silhouette scores or match accuracy numbers are fabricated.",
      stages: [
        {
          id: "stats",
          step: "Stage 01",
          name: "Team Match Statistics",
          sub: "Feature table",
          purpose: "Organize team-level match statistics for dimensionality reduction and modeling.",
          technologies: ["Python"],
          inputs: "EPL team & match statistics",
          outputs: "Normalized feature matrix",
          validation: "Exact season span pending notebook verification."
        },
        {
          id: "unsup",
          step: "Stage 02",
          name: "PCA & Clustering",
          sub: "Playing-style segments",
          purpose: "Reduce feature collinearity with PCA and group clubs into interpretable tactical clusters.",
          technologies: ["Scikit-learn", "PCA", "Clustering"],
          inputs: "Normalized feature matrix",
          outputs: "Team style clusters",
          validation: "Silhouette scores / explained variance pending export."
        },
        {
          id: "pred",
          step: "Stage 03",
          name: "Match Prediction",
          sub: "Outcome modeling",
          purpose: "Incorporate tactical style context into match prediction evaluation.",
          technologies: ["Python", "Scikit-learn"],
          inputs: "Match & style features",
          outputs: "Match outcome predictions",
          validation: "Cross-validation accuracy omitted pending notebook export."
        }
      ]
    },
    missingNotice:
      "PCA scatter plots, cluster profiles, and cross-validation metrics are not yet published in this portfolio and are omitted to keep all reported evidence verified."
  },

  /* =========================================================================
     9. JFK Airport Flight Delay Analysis
     ========================================================================= */
  "jfk-airport-flight-delay-analysis": {
    intro:
      "Review the web-scraping and exploratory analysis workflow for airline and seasonal delay patterns.",
    pipeline: {
      title: "Scraping & Delay EDA Workflow",
      subtitle:
        "Conceptual walkthrough of the verified JFK-Airport-Web-Scraping repository.",
      evidenceLabel: "Conceptual Workflow",
      evidenceType: "conceptual",
      provenance:
        "Derived from verified GitHub repository metadata. Exact delay percentages and scraped record counts are omitted until exported verbatim.",
      stages: [
        {
          id: "scrape",
          step: "Stage 01",
          name: "Web Scraping",
          sub: "Semi-structured web data",
          purpose: "Collect JFK Airport flight records from web sources via Python scripting.",
          technologies: ["Python", "Web Scraping"],
          inputs: "Public web flight pages",
          outputs: "Raw scraped records",
          validation: "Capture window depends on source markup at run time."
        },
        {
          id: "clean",
          step: "Stage 02",
          name: "Cleaning & Structuring",
          sub: "Tabular formatting",
          purpose: "Convert scraped fields into structured columns for exploratory analysis.",
          technologies: ["Python"],
          inputs: "Raw scraped records",
          outputs: "Structured flight delay dataset",
          validation: "Exact row counts pending notebook verification."
        },
        {
          id: "eda",
          step: "Stage 03",
          name: "Delay Pattern EDA",
          sub: "Airline & seasonal",
          purpose: "Explore carrier-level and seasonal delay tendencies.",
          technologies: ["Exploratory Data Analysis", "Python"],
          inputs: "Structured flight delay dataset",
          outputs: "Summary delay patterns",
          validation: "Delay charts omitted pending verified notebook export."
        }
      ]
    },
    missingNotice:
      "Verified airline/seasonal delay CSV outputs are not yet published in this portfolio, so no quantitative delay chart is rendered."
  }
};
