import caseImg1 from "./images/caseImg1.webp";
import caseImg2 from "./images/caseImg2.webp";
import caseImg3 from "./images/caseImg3.webp";
import caseImg4 from "./images/caseImg4.webp";
import caseImg5 from "./images/caseImg5.webp";
import caseImg6 from "./images/caseImg6.webp";
import caseImg7 from "./images/caseImg7.webp";
import caseImg8 from "./images/caseImg8.webp";
import caseImg9 from "./images/caseImg9.webp";
import caseImg10 from "./images/caseImg10.webp";
import caseImg11 from "./images/caseImg11.webp";
import caseImg12 from "./images/caseImg12.webp";

type Case = {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  features: string[];
};

export const caseStudiesData: Case[] = [
  {
    id: 1,
    title: "Machine Learning Project",
    category: "Machine Learning",
    description:
      "Custom ML models designed and optimized for complex business challenges, leveraging cutting-edge deep learning techniques.",
    image: caseImg1,
    features: [
      "Deep learning model development",
      "Neural network architecture",
      "Computer vision solutions",
      "Natural language processing",
      "Model optimization and scaling",
    ],
  },
  {
    id: 2,
    title: "Blockchain DeFi Protocol",
    category: "Web Engineering",
    description:
      "Decentralized finance infrastructure built for high-frequency trading with top-tier security standards and smart contract auditing.",
    image: caseImg2,
    features: [
      "Smart contract development",
      "DeFi liquidity pools",
      "Gas fee optimization",
      "Cross-chain bridge integration",
      "Security audit compliance",
    ],
  },
  {
    id: 3,
    title: "Financial Market Analytics",
    category: "Machine Learning",
    description:
      "Real-time algorithmic trading and risk assessment platform providing accurate predictive forecasting for institutional brokers.",
    image: caseImg3,
    features: [
      "Algorithmic trading systems",
      "Risk management analytics",
      "Market trend visualization",
      "High-frequency data streams",
      "Automated fraud detection",
    ],
  },
  {
    id: 4,
    title: "Enterprise Data Warehouse",
    category: "Data Engineering",
    description:
      "Scalable cloud-based data lake architecture designed to unify siloed business intelligence streams and enhance reporting speed.",
    image: caseImg4,
    features: [
      "ETL pipeline automation",
      "Cloud migration strategy",
      "Big data query tuning",
      "Data governance frameworks",
      "Interactive BI dashboards",
    ],
  },
  {
    id: 5,
    title: "AI Healthcare Diagnostics",
    category: "Machine Learning",
    description:
      "Computer vision platform assisting radiologists in detecting anomalies and early-stage diseases from medical scans with 99% accuracy.",
    image: caseImg5,
    features: [
      "Medical image segmentation",
      "DICOM data integration",
      "Patient outcome prediction",
      "Clinical trial data analysis",
      "HIPAA-compliant security",
    ],
  },
  {
    id: 6,
    title: "Smart Manufacturing Hub",
    category: "IoT & Automation",
    description:
      "Industrial IoT ecosystem utilizing predictive maintenance algorithms to minimize assembly line downtime and cut operational costs.",
    image: caseImg6,
    features: [
      "Predictive sensor telemetry",
      "Quality control automation",
      "Supply chain tracking",
      "Energy consumption audit",
      "Robotic arm synchronization",
    ],
  },
  {
    id: 7,
    title: "E-commerce Personalization Engine",
    category: "Web Engineering",
    description:
      "AI-driven recommendation matrix tailored to shopper behavior, boosting conversion rates and average order value for global retailers.",
    image: caseImg7,
    features: [
      "Real-time recommendation API",
      "Dynamic pricing algorithms",
      "Customer segmentation models",
      "Inventory sync automation",
      "A/B testing framework",
    ],
  },
  {
    id: 8,
    title: "Autonomous Logistics Fleet",
    category: "IoT & Automation",
    description:
      "Route optimization software and telematics dashboard for large-scale delivery fleets operating in dense metropolitan environments.",
    image: caseImg8,
    features: [
      "GPS route pathfinding",
      "Fuel consumption tracking",
      "Driver performance scoring",
      "Real-time dispatching",
      "Traffic hazard avoidance",
    ],
  },
  {
    id: 9,
    title: "Cybersecurity Threat Intelligence",
    category: "Web Engineering",
    description:
      "Automated SIEM platform powered by behavioral anomaly detection to neutralize enterprise network intrusions before they occur.",
    image: caseImg9,
    features: [
      "Zero-day exploit detection",
      "Network packet inspection",
      "Incident response workflow",
      "Vulnerability assessment",
      "Encrypted log retention",
    ],
  },
  {
    id: 10,
    title: "AgriTech Crop Yield Predictor",
    category: "Data Engineering",
    description:
      "Satellite imagery and IoT soil sensor fusion pipeline providing farmers with precise micro-climate forecasts and irrigation guides.",
    image: caseImg10,
    features: [
      "Multispectral satellite mapping",
      "Soil moisture telemetry",
      "Weather pattern modeling",
      "Harvest timing optimizer",
      "Yield estimation reporting",
    ],
  },
  {
    id: 11,
    title: "EdTech Adaptive Learning Platform",
    category: "Web Engineering",
    description:
      "Personalized digital curriculum engine that adjusts difficulty levels and study tracks based on individual student performance.",
    image: caseImg11,
    features: [
      "Knowledge gap assessment",
      "Interactive quiz generation",
      "Student progress analytics",
      "Gamified reward loops",
      "Video streaming integration",
    ],
  },
  {
    id: 12,
    title: "Renewable Energy Grid Manager",
    category: "IoT & Automation",
    description:
      "Smart grid distribution software balancing solar and wind power output against fluctuating regional consumer demand in real time.",
    image: caseImg12,
    features: [
      "Load balancing algorithms",
      "Battery storage optimization",
      "Weather forecast synchronization",
      "Microgrid failover routing",
      "Carbon emission tracking",
    ],
  },
];

type DataForCard = {
  id: number;
  slug: string;
  client: string;
  industry: string;
  location: string;
  duration: string;
  year: number;
  teamSize: number;
  role: string;
  status: string;
  heroSummary: string;
  challenge: string;
  solution: string;

  architecture: {
    overview: string;
    ingestion: string;
    training: string;
    serving: string;
    monitoring: string;
  };

  techStack: string[];
  metrics: { label: string; value: string; delta: string }[];
  deliverables: string[];
  gallery: { image: string; caption: string }[];
  testimonial: { quote: string; author: string; position: string };
  links: { liveUrl: null; repoUrl: null; casePdf: null };
};

export const caseStudiesDetails: DataForCard[] = [
  {
    id: 1,
    slug: "machine-learning-project",
    client: "Northstar FinTech Group",
    industry: "Financial Services",
    location: "London, UK",
    duration: "7 months",
    year: 2026,
    teamSize: 8,
    role: "ML Architecture & Frontend Telemetry UI",
    status: "Production",
    heroSummary:
      "End-to-end deep learning platform for credit risk scoring, multimodal document parsing, and low-latency fraud triage.",
    challenge:
      "Legacy rule-based scoring produced high false-positive rates on thin-file applicants and took up to 42 seconds per batch run during peak market hours.",
    solution:
      "Replaced static rules with an ensemble of gradient-boosted trees, transformer-based NLP extractors, and vision models for KYC scans, backed by automated drift monitoring.",
    architecture: {
      overview:
        "Hybrid batch and streaming inference pipeline with feature store versioning.",
      ingestion:
        "Kafka event streams + S3 object storage for scanned documents",
      training:
        "PyTorch distributed training on multi-GPU nodes with MLflow tracking",
      serving: "Triton Inference Server behind autoscaling Kubernetes pods",
      monitoring:
        "PSI/KS drift alerts, shadow deployments, and SHAP explainability logs",
    },
    techStack: [
      "Python",
      "PyTorch",
      "FastAPI",
      "Kubernetes",
      "Redis",
      "PostgreSQL",
      "React",
      "TypeScript",
    ],
    metrics: [
      { label: "Inference p95 Latency", value: "68 ms", delta: "-84%" },
      { label: "False Positives", value: "1.9%", delta: "-31%" },
      { label: "AUC-ROC", value: "0.964", delta: "+0.07" },
      { label: "Annualized Savings", value: "$1.4M", delta: "+22%" },
    ],
    deliverables: [
      "Feature engineering & lineage registry",
      "Computer vision OCR & tampering detector",
      "Real-time model evaluation dashboard",
      "CI/CD retraining pipelines",
    ],
    gallery: [
      { image: caseImg1, caption: "Streaming & batch inference topology" },
    ],
    testimonial: {
      quote:
        "Model rollouts went from quarterly fire drills to repeatable weekly releases with full auditability.",
      author: "Hannah Lindholm",
      position: "VP of Risk Engineering",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
  {
    id: 2,
    slug: "blockchain-defi-protocol",
    client: "Vektor Liquidity Labs",
    industry: "Decentralized Finance",
    location: "Zurich, Switzerland",
    duration: "9 months",
    year: 2026,
    teamSize: 10,
    role: "Smart Contract Integration & Trading Interface",
    status: "Audited & Live",
    heroSummary:
      "Concentrated-liquidity AMM and cross-chain settlement protocol engineered for MEV resistance and deterministic gas usage.",
    challenge:
      "High slippage during volatile market spikes and fragmented liquidity across L2 rollups eroded trader execution quality and LP yields.",
    solution:
      "Implemented custom tick-math pools, commit-reveal order batching, and verified bridge adapters with continuous invariant fuzzing.",
    architecture: {
      overview:
        "Modular Solidity core contracts paired with an off-chain indexer and sub-second quote engine.",
      ingestion: "WebSocket block listeners + multi-RPC consensus aggregator",
      training: "Foundry invariant fuzzing & formal verification harnesses",
      serving: "Rust routing engine + optimistic finality relayers",
      monitoring: "Forta threat bots, circuit breakers, and TVL anomaly alerts",
    },
    techStack: [
      "Solidity",
      "Foundry",
      "Rust",
      "TypeScript",
      "The Graph",
      "Wagmi",
      "Arbitrum",
    ],
    metrics: [
      { label: "Avg Swap Gas", value: "94k", delta: "-27%" },
      { label: "Peak TVL", value: "$185M", delta: "+140%" },
      { label: "Slippage (1M trade)", value: "0.08%", delta: "-62%" },
      { label: "Uptime", value: "99.99%", delta: "0 incidents" },
    ],
    deliverables: [
      "Audited AMM & router smart contracts",
      "Cross-chain bridge verification module",
      "Real-time depth & impermanent loss calculator",
      "Emergency pause & multisig runbooks",
    ],
    gallery: [
      { image: caseImg2, caption: "Concentrated liquidity & cross-chain flow" },
    ],
    testimonial: {
      quote:
        "The routing engine consistently beats aggregators on size without compromising security invariants.",
      author: "Daniel Meyer",
      position: "Protocol Lead",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
  {
    id: 3,
    slug: "financial-market-analytics",
    client: "Meridian Execution Partners",
    industry: "Capital Markets",
    location: "Chicago, USA",
    duration: "11 months",
    year: 2026,
    teamSize: 12,
    role: "Quant Telemetry & Execution UI",
    status: "Production",
    heroSummary:
      "Low-latency order book analytics, regime detection models, and automated risk guardrails for multi-asset desks.",
    challenge:
      "Disparate exchange feeds caused clock skew and delayed exposure calculations, preventing desks from reacting to liquidity vacuums.",
    solution:
      "Built a normalized tick-store, online volatility classifiers, and pre-trade risk limits with sub-millisecond kill switches.",
    architecture: {
      overview:
        "Lock-free ingestion ring buffers feeding streaming ML signals and browser WebGL charts.",
      ingestion: "FIX/ITCH binary parsers + PTP-synchronized timestamps",
      training:
        "Walk-forward backtesting cluster with slippage-aware simulators",
      serving: "C++ risk gate + gRPC signal bus",
      monitoring: "Drawdown limits, feed-gap detectors, and audit replay logs",
    },
    techStack: [
      "C++",
      "Python",
      "ClickHouse",
      "gRPC",
      "React",
      "WebGL",
      "Docker",
    ],
    metrics: [
      { label: "Risk Check Time", value: "0.4 ms", delta: "-78%" },
      { label: "Sharpe Ratio", value: "2.31", delta: "+0.44" },
      { label: "Feed Dropouts", value: "0", delta: "-100%" },
      { label: "Desk Capacity", value: "3.5x", delta: "+250%" },
    ],
    deliverables: [
      "Normalized L2/L3 market data lake",
      "Regime-switching forecast models",
      "Pre-trade notional & VaR guardrails",
      "Session replay & post-trade TCA suite",
    ],
    gallery: [
      { image: caseImg3, caption: "Order book imbalance & signal overlay" },
    ],
    testimonial: {
      quote:
        "Post-trade TCA and live VaR finally live in the same mental model for our traders.",
      author: "Claire Novak",
      position: "Head of Electronic Trading",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
  {
    id: 4,
    slug: "enterprise-data-warehouse",
    client: "Krono Retail Holdings",
    industry: "Omnichannel Retail",
    location: "Frankfurt, Germany",
    duration: "6 months",
    year: 2026,
    teamSize: 7,
    role: "Lakehouse Architecture & Semantic Layer",
    status: "Production",
    heroSummary:
      "Unified bronze/silver/gold data lakehouse consolidating ERP, POS, CRM, and ad-spend pipelines across 14 countries.",
    challenge:
      "Nightly SQL jobs frequently timed out, locking executive dashboards until noon and creating conflicting revenue definitions.",
    solution:
      "Migrated to incremental dbt models, Apache Iceberg tables, and a governed metrics layer with automated data quality contracts.",
    architecture: {
      overview:
        "Declarative ELT orchestration with partitioned Iceberg storage and BI caching.",
      ingestion: "CDC connectors from SAP/PostgreSQL + Airbyte SaaS syncs",
      training:
        "Automated anomaly checks on null rates, cardinality, and freshness",
      serving: "Snowflake / Trino query federation + semantic API",
      monitoring:
        "SLA lineage graphs, cost attribution per team, and dbt tests",
    },
    techStack: [
      "SQL",
      "dbt",
      "Apache Iceberg",
      "Airflow",
      "Snowflake",
      "Terraform",
    ],
    metrics: [
      { label: "Report Refresh", value: "12 min", delta: "-94%" },
      { label: "Warehouse Spend", value: "-33%", delta: "cost cut" },
      { label: "Schema Failures", value: "0.1%", delta: "-88%" },
      { label: "Active Analysts", value: "240+", delta: "+65%" },
    ],
    deliverables: [
      "Medallion data modeling & SCD Type 2",
      "PII masking & RBAC governance policies",
      "Self-serve executive & cohort dashboards",
      "FinOps warehouse query budgets",
    ],
    gallery: [{ image: caseImg4, caption: "Column-level lineage & SLA map" }],
    testimonial: {
      quote:
        "Finance and growth now argue about strategy instead of reconciling spreadsheets.",
      author: "Lukas Weber",
      position: "Director of Data Platform",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
  {
    id: 5,
    slug: "ai-healthcare-diagnostics",
    client: "Helvetia MedImaging",
    industry: "Healthcare & MedTech",
    location: "Basel, Switzerland",
    duration: "14 months",
    year: 2026,
    teamSize: 11,
    role: "CV Pipeline & Reviewer Workspace",
    status: "Clinical Validation",
    heroSummary:
      "3D segmentation and triage assistant for chest CT and MRI scans with DICOM PACS integration and uncertainty overlays.",
    challenge:
      "Rising scan volumes stretched radiologist turnaround times, while subtle early nodules were easy to miss under fatigue.",
    solution:
      "Trained nnU-Net and vision-transformer ensembles with calibrated confidence maps and strict de-identification at the edge.",
    architecture: {
      overview:
        "Zero-trust DICOM ingestion into isolated GPU inference nodes with human-in-the-loop sign-off.",
      ingestion: "Orthanc DICOM gateway + automated PHI scrubbing",
      training:
        "Cross-hospital federated validation with radiologist consensus labels",
      serving: "MONAI Deploy pipelines + signed audit trails",
      monitoring:
        "Scanner-shift calibration checks and false-negative review queues",
    },
    techStack: [
      "Python",
      "MONAI",
      "PyTorch",
      "DICOM",
      "FHIR",
      "React",
      "TypeScript",
    ],
    metrics: [
      { label: "Sensitivity", value: "99.1%", delta: "+4.2%" },
      { label: "Triage Speed", value: "3.2x", delta: "faster" },
      { label: "PHI Leaks", value: "0", delta: "HIPAA/GDPR" },
      { label: "Reviewer Adoption", value: "92%", delta: "pilot" },
    ],
    deliverables: [
      "3D lesion segmentation & volumetry",
      "PACS viewer plugin with heatmap toggles",
      "Regulatory traceability & model cards",
      "Edge anonymization appliance",
    ],
    gallery: [
      { image: caseImg5, caption: "Multi-slice segmentation & confidence map" },
    ],
    testimonial: {
      quote:
        "The uncertainty overlays earn trust because the system clearly flags ambiguous scans for senior review.",
      author: "Dr. Elena Rossi",
      position: "Chief of Neuroradiology",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
  {
    id: 6,
    slug: "smart-manufacturing-hub",
    client: "Bavaria Precision Works",
    industry: "Industrial Manufacturing",
    location: "Munich, Germany",
    duration: "8 months",
    year: 2026,
    teamSize: 9,
    role: "Edge Telemetry & Operator Console",
    status: "Production",
    heroSummary:
      "Predictive maintenance and optical defect inspection across CNC cells, stamping presses, and robotic assembly lines.",
    challenge:
      "Unplanned spindle bearing failures halted entire shifts for 6–10 hours, cascading into missed OEM delivery windows.",
    solution:
      "Deployed high-frequency vibration FFT models at the edge paired with line-side alerts and automated spare-parts ordering.",
    architecture: {
      overview:
        "MQTT edge gateways buffering telemetry locally and syncing aggregates to a time-series store.",
      ingestion: "OPC-UA & Modbus PLC adapters + 25 kHz accelerometers",
      training: "Spectral autoencoders & remaining-useful-life survival models",
      serving: "TimescaleDB + Grafana/React shift control tower",
      monitoring: "Sensor health checks, OEE tracking, and MTTR telemetry",
    },
    techStack: [
      "MQTT",
      "OPC-UA",
      "TimescaleDB",
      "Rust",
      "Python",
      "React",
      "Docker",
    ],
    metrics: [
      { label: "Unplanned Downtime", value: "-46%", delta: "YoY" },
      { label: "Scrap Rate", value: "0.7%", delta: "-38%" },
      { label: "OEE Score", value: "86.4%", delta: "+9.1 pts" },
      { label: "Payback Period", value: "5.5 mo", delta: "ROI" },
    ],
    deliverables: [
      "Edge vibration & acoustic anomaly SDK",
      "Line-camera defect classification",
      "CMMS work-order auto-ticketing",
      "Energy peak-shaving recommendations",
    ],
    gallery: [{ image: caseImg6, caption: "Spindle harmonic spectrum & OEE" }],
    testimonial: {
      quote:
        "We now swap bearings during planned changeovers instead of losing an entire Friday night shift.",
      author: "Markus Hoffmann",
      position: "Plant Operations Director",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
  {
    id: 7,
    slug: "ecommerce-personalization-engine",
    client: "Nordic Commerce Collective",
    industry: "E-Commerce",
    location: "Stockholm, Sweden",
    duration: "5 months",
    year: 2026,
    teamSize: 6,
    role: "Ranking API & Storefront Experimentation",
    status: "Production",
    heroSummary:
      "Context-aware recommendation, search re-ranking, and margin-conscious dynamic merchandising for 4M+ SKUs.",
    challenge:
      "Static best-seller carousels ignored real-time stock levels and session intent, hurting checkout conversion on mobile.",
    solution:
      "Built a two-tower retrieval + learning-to-rank service with bandit exploration and live inventory/margin constraints.",
    architecture: {
      overview:
        "Low-latency vector retrieval + feature-rich re-ranker with server-side A/B assignment.",
      ingestion: "Clickstream events, cart mutations, and ERP stock webhooks",
      training: "Offline counterfactual evaluation + online contextual bandits",
      serving: "Qdrant / FAISS recall + Redis feature cache",
      monitoring: "CTR, revenue-per-session, catalog coverage, and bias audits",
    },
    techStack: [
      "Python",
      "Redis",
      "Vector DB",
      "Node.js",
      "TypeScript",
      "React",
      "Kafka",
    ],
    metrics: [
      { label: "Conversion Rate", value: "+19.4%", delta: "mobile" },
      { label: "Average Order Value", value: "+11.2%", delta: "bundles" },
      { label: "Ranking p99", value: "24 ms", delta: "SLA" },
      { label: "Zero-Result Searches", value: "1.8%", delta: "-64%" },
    ],
    deliverables: [
      "Session-based embeddings & cold-start rules",
      "Merchandising guardrails & margin boost",
      "CUPED-adjusted A/B testing harness",
      "Real-time stockout suppression",
    ],
    gallery: [
      { image: caseImg7, caption: "Candidate retrieval to checkout funnel" },
    ],
    testimonial: {
      quote:
        "Personalization finally respects gross margin and warehouse availability at the exact same millisecond.",
      author: "Astrid Lindqvist",
      position: "VP of Digital Growth",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
  {
    id: 8,
    slug: "autonomous-logistics-fleet",
    client: "RheinCargo Distribution",
    industry: "Logistics & Supply Chain",
    location: "Rotterdam, Netherlands",
    duration: "9 months",
    year: 2026,
    teamSize: 8,
    role: "Dispatch Engine & Driver Telemetry App",
    status: "Production",
    heroSummary:
      "Dynamic VRPTW routing, fuel/EV range modeling, and dock-slot orchestration for 1,200+ regional vehicles.",
    challenge:
      "Static morning route plans broke down under highway incidents and port delays, causing missed SLA windows and empty backhauls.",
    solution:
      "Implemented rolling-horizon re-optimization with live traffic hazards, depot charging constraints, and backhaul matching.",
    architecture: {
      overview:
        "Event-driven solver workers updating active manifests via WebSockets and map tiles.",
      ingestion: "GPS telematics, traffic feeds, and warehouse WMS dock events",
      training: "Travel-time uncertainty models & eco-driving scorecards",
      serving: "OR-Tools / heuristic solver cluster + PostGIS routing",
      monitoring: "On-time-in-full (OTIF), idling minutes, and geofence alerts",
    },
    techStack: [
      "Go",
      "Python",
      "PostGIS",
      "Redis",
      "WebSockets",
      "React",
      "TypeScript",
    ],
    metrics: [
      { label: "OTIF Delivery", value: "97.6%", delta: "+8.4 pts" },
      { label: "Fuel / Energy Use", value: "-16%", delta: "per stop" },
      { label: "Empty Miles", value: "-23%", delta: "backhaul" },
      { label: "Dispatcher Load", value: "4x", delta: "fleets" },
    ],
    deliverables: [
      "Dynamic re-routing & SLA risk scorer",
      "Geofenced yard & dock arrival ETA",
      "Driver coaching & safety telemetry",
      "Customer live-tracking portal",
    ],
    gallery: [
      { image: caseImg8, caption: "Multi-depot re-optimization & SLA heat" },
    ],
    testimonial: {
      quote:
        "When a corridor closes at 9 AM, the system reshuffles half the wave before drivers even finish coffee.",
      author: "Pieter van Dijk",
      position: "Head of Fleet Operations",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
  {
    id: 9,
    slug: "cybersecurity-threat-intelligence",
    client: "Aegis Shield Systems",
    industry: "Cybersecurity",
    location: "Tel Aviv / Remote",
    duration: "10 months",
    year: 2026,
    teamSize: 9,
    role: "SOAR Workflow UI & Detection Engine",
    status: "Production",
    heroSummary:
      "High-volume SIEM correlation, UEBA anomaly detection, and automated containment playbooks for hybrid cloud estates.",
    challenge:
      "SOC analysts drowned in 18,000 low-fidelity alerts per day, delaying lateral-movement containment during active campaigns.",
    solution:
      "Correlated DNS, EDR, and IAM telemetry into attack-graph episodes with confidence scoring and one-click isolation.",
    architecture: {
      overview:
        "Streaming graph enrichment with immutable warm storage and automated playbook runners.",
      ingestion: "eBPF sensors, CloudTrail, Okta logs, and threat feeds",
      training:
        "Sequence anomalies, beaconing detectors, and MITRE ATT&CK mapping",
      serving: "ClickHouse + Neo4j/graph index + SOAR executor",
      monitoring: "MTTD/MTTR SLAs, false-escalation rate, and rule coverage",
    },
    techStack: [
      "Rust",
      "ClickHouse",
      "Kafka",
      "eBPF",
      "TypeScript",
      "React",
      "GraphQL",
    ],
    metrics: [
      { label: "Alert Noise", value: "-79%", delta: "grouped" },
      { label: "Mean Time to Contain", value: "4.5 min", delta: "-86%" },
      { label: "Log Ingestion", value: "2.4 TB/day", delta: "sustained" },
      { label: "ATT&CK Coverage", value: "91%", delta: "mapped" },
    ],
    deliverables: [
      "Attack-graph timeline & blast-radius view",
      "Automated host/token quarantine actions",
      "Immutable forensic log export",
      "Custom YARA/Sigma rule simulator",
    ],
    gallery: [
      { image: caseImg9, caption: "Correlated lateral-movement graph" },
    ],
    testimonial: {
      quote:
        "Junior analysts now investigate complete narratives instead of chasing isolated port scans.",
      author: "Noam Mizrahi",
      position: "CISO",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
  {
    id: 10,
    slug: "agritech-crop-yield-predictor",
    client: "TerraPulse Agro",
    industry: "AgriTech",
    location: "Valencia, Spain",
    duration: "6 months",
    year: 2026,
    teamSize: 5,
    role: "Geospatial Pipeline & Agronomist App",
    status: "Production",
    heroSummary:
      "Multi-spectral satellite fusion, LoRa soil telemetry, and precision irrigation scheduling across 45,000 hectares.",
    challenge:
      "Uniform watering schedules wasted groundwater in wet zones while causing stress yield losses in sandy micro-sectors.",
    solution:
      "Combined Sentinel/NDVI indices, probe arrays, and evapotranspiration forecasts into variable-rate prescription maps.",
    architecture: {
      overview:
        "Tiled raster processing workers paired with low-power LoRaWAN gateways and mobile sync.",
      ingestion: "Satellite COG tiles, LoRa soil sensors, and weather APIs",
      training: "Spatiotemporal yield & evapotranspiration regressors",
      serving: "GeoTIFF tile API + offline-capable field app",
      monitoring: "Sensor battery health, cloud-mask quality, and water KPIs",
    },
    techStack: [
      "Python",
      "GDAL",
      "LoRaWAN",
      "PostGIS",
      "React",
      "MapLibre",
      "AWS",
    ],
    metrics: [
      { label: "Water Saved", value: "28%", delta: "per season" },
      { label: "Yield Forecast MAE", value: "3.4%", delta: "-41%" },
      { label: "Active Fields", value: "45k ha", delta: "3x growth" },
      { label: "Frost Alert Lead", value: "14 hrs", delta: "early" },
    ],
    deliverables: [
      "Cloud-free NDVI/NDWI time-series builder",
      "Variable-rate irrigation zone exports",
      "Pest & fungal risk advisories",
      "Harvest logistics & silo capacity planner",
    ],
    gallery: [
      { image: caseImg10, caption: "Soil moisture & prescription map" },
    ],
    testimonial: {
      quote:
        "Precision zones paid for the hardware rollout in a single dry summer.",
      author: "Carlos Mendoza",
      position: "Head of Agronomy",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
  {
    id: 11,
    slug: "edtech-adaptive-learning-platform",
    client: "SkillForge Academy",
    industry: "EdTech",
    location: "Toronto, Canada",
    duration: "7 months",
    year: 2026,
    teamSize: 7,
    role: "Adaptive Engine & Interactive Player",
    status: "Production",
    heroSummary:
      "Item-response-theory learning paths, spaced-repetition scheduling, and real-time code/concept diagnostics.",
    challenge:
      "Linear video courses caused high drop-off: advanced learners got bored while beginners hit unaddressed prerequisite gaps.",
    solution:
      "Built Bayesian mastery graphs that dynamically swap modules, generate targeted drills, and predict exam readiness.",
    architecture: {
      overview:
        "Event-sourced learner telemetry driving real-time graph updates and CDN media delivery.",
      ingestion:
        "Attempt timing, hint usage, rubric grades, and watch-time events",
      training: "Bayesian Knowledge Tracing & IRT difficulty calibration",
      serving: "GraphQL curriculum API + edge-cached video/labs",
      monitoring:
        "Completion cohorts, mastery calibration, and p95 API latency",
    },
    techStack: [
      "TypeScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "GraphQL",
      "Docker",
    ],
    metrics: [
      { label: "Course Completion", value: "74%", delta: "+29 pts" },
      { label: "Time to Mastery", value: "-32%", delta: "median" },
      { label: "Exam Pass Rate", value: "91%", delta: "+14 pts" },
      { label: "Daily Active Learners", value: "120k", delta: "peak" },
    ],
    deliverables: [
      "Prerequisite mastery graph & diagnostics",
      "Spaced-repetition review queue",
      "Instructor cohort bottleneck heatmap",
      "Accessible low-bandwidth lesson player",
    ],
    gallery: [
      { image: caseImg11, caption: "Adaptive skill graph & readiness" },
    ],
    testimonial: {
      quote:
        "Students spend time where they actually struggle instead of scrubbing through slides they already know.",
      author: "Priya Nair",
      position: "VP of Curriculum",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
  {
    id: 12,
    slug: "renewable-energy-grid-manager",
    client: "HeliosGrid Utilities",
    industry: "Energy & Utilities",
    location: "Copenhagen, Denmark",
    duration: "12 months",
    year: 2026,
    teamSize: 10,
    role: "Dispatch Console & Forecasting Integration",
    status: "Production",
    heroSummary:
      "Grid-balancing orchestration coupling wind/solar forecasts, utility BESS dispatch, and demand-response curtailment.",
    challenge:
      "Rapid cloud cover and wind gusts triggered frequency imbalances and expensive peaker-plant activations.",
    solution:
      "Deployed probabilistic generation forecasts and model-predictive battery dispatch with sub-second substation telemetry.",
    architecture: {
      overview:
        "Redundant SCADA/IEC-61850 bridges feeding optimization solvers and operator consoles.",
      ingestion:
        "Substation PMUs, inverter telemetry, and NWP weather ensembles",
      training: "Quantile solar/wind forecasters & battery degradation models",
      serving: "MPC dispatch optimizer + failover microgrid controllers",
      monitoring: "Frequency deviation, state-of-health, and curtailment logs",
    },
    techStack: [
      "Python",
      "Rust",
      "TimescaleDB",
      "IEC-61850",
      "Kubernetes",
      "React",
      "TypeScript",
    ],
    metrics: [
      { label: "Renewable Curtailment", value: "-41%", delta: "MWh saved" },
      { label: "Balancing Costs", value: "-26%", delta: "quarterly" },
      { label: "Failover Response", value: "120 ms", delta: "islanded" },
      { label: "Battery Cycle Life", value: "+18%", delta: "SoH" },
    ],
    deliverables: [
      "Probabilistic generation & load forecasts",
      "Multi-site BESS charge/discharge scheduler",
      "Automated microgrid islanding workflows",
      "Carbon intensity & ESG ledger exports",
    ],
    gallery: [
      { image: caseImg12, caption: "Wind/solar forecast vs. BESS dispatch" },
    ],
    testimonial: {
      quote:
        "We absorb twice as much intermittent wind without sacrificing grid stability or battery longevity.",
      author: "Kasper Holm",
      position: "Grid Operations Lead",
    },
    links: {
      liveUrl: null,
      repoUrl: null,
      casePdf: null,
    },
  },
];
