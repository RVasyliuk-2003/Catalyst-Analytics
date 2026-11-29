import pipette from "./images/Pipette.svg";
import smartphone from "./images/Smartphone.svg";
import suitcase from "./images/Suitcase.svg";
import widget from "./images/Widget.svg";

export type Department =
  | "Design"
  | "Engineering"
  | "Marketing"
  | "Management"
  | "AI & Data"
  | "Blockchain"
  | "Trading";

export type ExperienceLevel =
  | "1+ year"
  | "2+ years"
  | "3+ years"
  | "4+ years"
  | "5+ years";

export type JobType = "Full-time" | "Part-time" | "Contract";

export type WorkplaceType = "Remote" | "Hybrid" | "On-site";

export type Job = {
  id: string;
  slug: string;
  title: string;
  icon: string;
  department: Department;
  jobType: JobType;
  workplaceType: WorkplaceType;
  salary: string;
  experience: ExperienceLevel;
  deadline: string;
  skillsSummary: string;
  details: {
    about: string[];
    responsibilities: string[];
    requirements: string[];
    benefits: string[];
  };
};

export const openPosition: Job[] = [
  {
    id: "web-designer",
    slug: "web-designer",
    title: "WEB DESIGNER",
    icon: pipette,
    department: "Design",
    jobType: "Full-time",
    workplaceType: "Remote",
    salary: "$45,000 - $60,000 per year",
    experience: "1+ year",
    deadline: "30/09/2025",
    skillsSummary:
      "Proficiency in Adobe Creative Suite (Photoshop, Illustrator, etc.), strong understanding of UI/UX design principles, responsive design expertise.",
    details: {
      about: [
        "We are looking for a creative and detail-oriented Web Designer to craft intuitive, high-converting interfaces across web platforms and digital products.",
        "You will collaborate closely with frontend engineers, product managers, and stakeholders to translate complex workflows into clean visual systems.",
        "From wireframes and interactive prototypes to production-ready design systems, your work will shape how users experience our core products.",
      ],
      responsibilities: [
        "Design responsive web pages, landing experiences, and UI components aligned with brand guidelines.",
        "Build and maintain reusable design systems, typography scales, and component libraries.",
        "Create wireframes, user flows, and interactive prototypes for user testing and stakeholder reviews.",
        "Collaborate with developers during implementation to ensure visual accuracy and smooth handoff.",
        "Optimize visual assets and layouts for performance, accessibility, and cross-browser consistency.",
        "Iterate on designs based on analytics, user feedback, and conversion experiments.",
      ],
      requirements: [
        "1+ year of commercial experience designing modern websites or web applications.",
        "Proficiency in Figma and Adobe Creative Suite (Photoshop, Illustrator, etc.).",
        "Strong understanding of UI/UX design principles, visual hierarchy, and responsive layouts.",
        "Portfolio demonstrating clean typography, layout structure, and attention to detail.",
      ],
      benefits: [
        "Competitive compensation and flexible remote or hybrid work arrangements.",
        "Work alongside experienced engineers, designers, and product builders.",
        "Annual budget for design tools, courses, conferences, and hardware upgrades.",
        "Paid vacation, sick leave, and supportive team culture.",
      ],
    },
  },
  {
    id: "mobile-app-developer",
    slug: "mobile-app-developer",
    title: "MOBILE APP DEVELOPER",
    icon: smartphone,
    department: "Engineering",
    jobType: "Full-time",
    workplaceType: "Hybrid",
    salary: "$55,000 - $75,000 per year",
    experience: "2+ years",
    deadline: "15/10/2025",
    skillsSummary:
      "Proficiency in iOS or Android development (Swift, Kotlin), knowledge of mobile app design patterns, experience with mobile testing and debugging.",
    details: {
      about: [
        "Join our engineering team as a Mobile App Developer to build fast, reliable, and security-conscious mobile applications.",
        "You will work end-to-end on feature architecture, API integrations, real-time state updates, and smooth animations.",
        "We value clean code, predictable performance, and thoughtful engineering trade-offs.",
      ],
      responsibilities: [
        "Develop and maintain core features for mobile applications with high reliability and responsiveness.",
        "Integrate REST and WebSocket APIs with proper caching, offline handling, and error states.",
        "Write unit and integration tests and debug performance bottlenecks across devices.",
        "Collaborate with UI/UX designers to implement fluid transitions and adaptive layouts.",
        "Manage app store releases, build pipelines, and crash monitoring.",
        "Participate in code reviews and architectural discussions.",
      ],
      requirements: [
        "2+ years of hands-on experience in mobile development (Swift, Kotlin, or cross-platform mobile stacks).",
        "Solid knowledge of mobile app design patterns, state management, and asynchronous programming.",
        "Experience debugging, profiling memory/battery usage, and testing mobile builds.",
        "Familiarity with Git workflows and CI/CD practices.",
      ],
      benefits: [
        "Competitive salary and performance-based bonuses.",
        "Hybrid work options and modern equipment setup.",
        "Dedicated time and budget for technical growth and certifications.",
        "Health coverage and paid time off.",
      ],
    },
  },
  {
    id: "digital-marketing-specialist",
    slug: "digital-marketing-specialist",
    title: "DIGITAL MARKETING SPECIALIST",
    icon: widget,
    department: "Marketing",
    jobType: "Full-time",
    workplaceType: "Remote",
    salary: "$50,000 - $65,000 per year",
    experience: "3+ years",
    deadline: "20/11/2025",
    skillsSummary:
      "Proficiency in SEO, SEM, and social media marketing, experience with analytics tools (Google Analytics, etc.), content marketing expertise.",
    details: {
      about: [
        "We are seeking a data-driven Digital Marketing Specialist to scale organic and paid acquisition channels across global markets.",
        "You will plan campaigns, track funnel metrics, and turn audience insights into measurable growth.",
        "This role suits a proactive marketer who pairs creative messaging with disciplined analytics.",
      ],
      responsibilities: [
        "Plan and execute SEO, paid search (SEM), and social media acquisition campaigns.",
        "Track traffic, conversion rates, and ROI using Google Analytics and marketing dashboards.",
        "Develop content strategies, landing page copy angles, and campaign experiments.",
        "Segment audiences and optimize messaging across channels to lower acquisition costs.",
        "Coordinate with designers and product teams on launches and announcements.",
        "Prepare regular performance reports with clear actionable recommendations.",
      ],
      requirements: [
        "3+ years of experience in digital marketing across SEO, SEM, and social channels.",
        "Hands-on experience with Google Analytics, Search Console, and campaign tracking.",
        "Strong content marketing skills and ability to write clear, persuasive copy.",
        "Analytical mindset with experience running A/B tests and funnel audits.",
      ],
      benefits: [
        "Remote-first flexibility and autonomy over campaign execution.",
        "Competitive compensation with growth incentives.",
        "Access to modern marketing analytics and SEO tooling.",
        "Paid annual leave and professional development support.",
      ],
    },
  },
  {
    id: "project-manager",
    slug: "project-manager",
    title: "PROJECT MANAGER",
    icon: suitcase,
    department: "Management",
    jobType: "Full-time",
    workplaceType: "Hybrid",
    salary: "$60,000 - $80,000 per year",
    experience: "5+ years",
    deadline: "05/12/2025",
    skillsSummary:
      "Strong organizational and communication skills, ability to manage project timelines and resources, experience in Agile project management methodologies.",
    details: {
      about: [
        "We are looking for an experienced Project Manager to keep cross-functional engineering, design, and analytics initiatives on track.",
        "You will bring clarity to roadmaps, align priorities across teams, and remove blockers before they delay milestones.",
        "Ideal for someone calm under pressure who communicates clearly with both technical and business stakeholders.",
      ],
      responsibilities: [
        "Define project scopes, milestones, timelines, and resource allocation plans.",
        "Facilitate Agile ceremonies, sprint planning, backlog grooming, and delivery reviews.",
        "Identify risks, dependencies, and bottlenecks early and drive practical mitigation.",
        "Maintain transparent status reporting for leadership and client stakeholders.",
        "Align requirements between product owners, engineers, QA, and operations.",
        "Continuously improve delivery workflows and team documentation.",
      ],
      requirements: [
        "5+ years of experience managing software, data, or digital product projects.",
        "Strong organizational, negotiation, and written/verbal communication skills.",
        "Proven experience with Agile / Scrum / Kanban methodologies and task trackers.",
        "Ability to balance scope, deadlines, and quality across multiple workstreams.",
      ],
      benefits: [
        "Competitive compensation package and clear career progression.",
        "Hybrid schedule with collaborative team syncs.",
        "Support for Agile/PM certifications and training.",
        "Comprehensive paid time off and benefits package.",
      ],
    },
  },
  {
    id: "frontend-developer-react",
    slug: "frontend-developer-react",
    title: "FRONTEND DEVELOPER (REACT)",
    icon: widget,
    department: "Engineering",
    jobType: "Full-time",
    workplaceType: "Remote",
    salary: "$55,000 - $75,000 per year",
    experience: "2+ years",
    deadline: "18/12/2025",
    skillsSummary:
      "Strong knowledge of React, TypeScript, and modern CSS/SCSS, experience with state management, API integration, and UI performance optimization.",
    details: {
      about: [
        "We need a Frontend Developer with strong React and TypeScript skills to build fast, accessible, and maintainable web interfaces.",
        "You will turn complex data views and interactive workflows into clean modular components.",
        "We care deeply about code readability, strict typing, and smooth user interactions.",
      ],
      responsibilities: [
        "Build and maintain scalable frontend features using React and TypeScript.",
        "Implement responsive layouts and animations from design specs with SCSS or CSS Modules.",
        "Integrate frontend views with backend APIs, handling loading, error, and edge states.",
        "Optimize bundle size, rendering performance, and web vitals.",
        "Collaborate with backend engineers and designers to refine API contracts and UX.",
        "Write clean, well-structured code and participate in peer code reviews.",
      ],
      requirements: [
        "2+ years of commercial experience with React, JavaScript (ES6+), and TypeScript.",
        "Solid command of semantic HTML, modern CSS/SCSS, Flexbox, and Grid.",
        "Experience working with REST/GraphQL APIs and client/server state patterns.",
        "Familiarity with Git, linting/formatting tools, and responsive testing.",
      ],
      benefits: [
        "100% remote work with flexible core hours.",
        "Competitive salary and regular performance reviews.",
        "Budget for learning resources, courses, and home office gear.",
        "Paid vacation and supportive engineering culture.",
      ],
    },
  },
  {
    id: "ui-ux-product-designer",
    slug: "ui-ux-product-designer",
    title: "UI/UX PRODUCT DESIGNER",
    icon: pipette,
    department: "Design",
    jobType: "Full-time",
    workplaceType: "Hybrid",
    salary: "$50,000 - $70,000 per year",
    experience: "2+ years",
    deadline: "22/12/2025",
    skillsSummary:
      "Expertise in Figma, design systems, and user research, ability to turn complex workflows into intuitive interfaces and interactive prototypes.",
    details: {
      about: [
        "We are looking for a UI/UX Product Designer to own user journeys from discovery and wireframing through polished UI delivery.",
        "You will simplify data-heavy dashboards and multi-step flows so users can complete tasks effortlessly.",
        "You will work closely with product leads and frontend developers from concept to release.",
      ],
      responsibilities: [
        "Map user flows, wireframes, and interactive prototypes for new product features.",
        "Expand and maintain scalable Figma component libraries with tokens and states.",
        "Conduct usability tests, gather user feedback, and refine interface friction points.",
        "Ensure consistent spacing, accessibility contrast, and responsive behavior across breakpoints.",
        "Partner with engineers during QA to polish visual details and micro-interactions.",
        "Document design decisions and component usage guidelines.",
      ],
      requirements: [
        "2+ years of product or UI/UX design experience on web or mobile apps.",
        "Advanced proficiency in Figma (auto-layout, variants, variables, prototyping).",
        "Strong grasp of UX architecture, accessibility basics, and usability principles.",
        "Portfolio showing problem-solving process and real shipped interfaces.",
      ],
      benefits: [
        "Hybrid work setup and collaborative product environment.",
        "Competitive compensation and annual growth budget.",
        "Modern workstation and design software licenses.",
        "Paid time off and wellness benefits.",
      ],
    },
  },
  {
    id: "ai-machine-learning-engineer",
    slug: "ai-machine-learning-engineer",
    title: "AI / MACHINE LEARNING ENGINEER",
    icon: widget,
    department: "AI & Data",
    jobType: "Full-time",
    workplaceType: "Remote",
    salary: "$75,000 - $105,000 per year",
    experience: "3+ years",
    deadline: "10/01/2026",
    skillsSummary:
      "Strong Python skills, experience with ML/DL frameworks (PyTorch, scikit-learn), model evaluation, data pipelines, and production deployment.",
    details: {
      about: [
        "We are hiring an AI / Machine Learning Engineer to design, train, and deploy practical models that solve real business and analytical problems.",
        "You will bridge experimentation and production—focusing on data quality, evaluation metrics, latency, and reliability.",
        "Ideal for engineers who value measurable outcomes over hype.",
      ],
      responsibilities: [
        "Build data preprocessing, feature engineering, and model training pipelines in Python.",
        "Experiment with machine learning and deep learning models using clear evaluation benchmarks.",
        "Package and deploy models into production services with monitoring for drift and latency.",
        "Collaborate with backend and data engineers to integrate inference APIs reliably.",
        "Analyze error cases and iterate on datasets and model architectures.",
        "Document experiments, hyperparameters, and production runbooks.",
      ],
      requirements: [
        "3+ years of experience building and deploying machine learning solutions in Python.",
        "Hands-on experience with PyTorch or similar ML/DL frameworks and data libraries.",
        "Strong understanding of statistics, validation strategies, and model evaluation metrics.",
        "Familiarity with Docker, APIs, and cloud/containerized deployment workflows.",
      ],
      benefits: [
        "Competitive compensation aligned with technical impact.",
        "Remote work and strong engineering autonomy.",
        "Compute/learning budget and access to modern AI tooling.",
        "Paid vacation, sick leave, and flexible schedule.",
      ],
    },
  },
  {
    id: "blockchain-smart-contract-engineer",
    slug: "blockchain-smart-contract-engineer",
    title: "BLOCKCHAIN & SMART CONTRACT ENGINEER",
    icon: suitcase,
    department: "Blockchain",
    jobType: "Contract",
    workplaceType: "Remote",
    salary: "$70,000 - $95,000 per year",
    experience: "3+ years",
    deadline: "15/01/2026",
    skillsSummary:
      "Experience with smart contracts, Solidity or Rust, on-chain security best practices, testing frameworks, and Web3 wallet/RPC integrations.",
    details: {
      about: [
        "We are seeking a Blockchain & Smart Contract Engineer to architect secure on-chain logic, integrations, and auditing workflows.",
        "Security, gas efficiency, and deterministic testing are top priorities across every contract and protocol integration we touch.",
        "You will work alongside security researchers, backend engineers, and product leads.",
      ],
      responsibilities: [
        "Write, test, and optimize smart contracts and on-chain interaction services.",
        "Review contract logic for vulnerabilities, edge cases, reentrancy, and gas inefficiencies.",
        "Build automated unit, integration, and fuzz tests prior to deployment.",
        "Integrate smart contracts with frontend/backend services and indexing pipelines.",
        "Assist with technical audits, incident response readiness, and protocol upgrades.",
        "Keep clear technical documentation for contract interfaces and deployments.",
      ],
      requirements: [
        "3+ years of software engineering experience with at least 1.5+ years in blockchain/smart contracts.",
        "Proficiency in Solidity or Rust and modern smart contract testing/tooling.",
        "Strong understanding of blockchain architecture, transaction lifecycle, and security risks.",
        "Disciplined approach to testing, code reviews, and security hygiene.",
      ],
      benefits: [
        "High-impact remote contract or full-time arrangement.",
        "Competitive rate and transparent milestone/review process.",
        "Exposure to diverse protocols, analytics, and auditing challenges.",
        "Flexible hours and paid time off.",
      ],
    },
  },
  {
    id: "quantitative-algorithmic-developer",
    slug: "quantitative-algorithmic-developer",
    title: "ALGORITHMIC TRADING DEVELOPER",
    icon: widget,
    department: "Trading",
    jobType: "Full-time",
    workplaceType: "Hybrid",
    salary: "$80,000 - $110,000 per year",
    experience: "3+ years",
    deadline: "25/01/2026",
    skillsSummary:
      "Strong Python or C++/TypeScript skills, experience with time-series data, backtesting, execution logic, risk controls, and low-latency systems.",
    details: {
      about: [
        "Join our quantitative team as an Algorithmic Trading Developer to build backtesting engines, market data pipelines, and execution systems.",
        "You will work closely with researchers to turn hypotheses into resilient, low-latency automated workflows with strict risk guardrails.",
        "Precision, observability, and disciplined engineering are essential in this role.",
      ],
      responsibilities: [
        "Develop and maintain market data ingestion, normalization, and historical storage pipelines.",
        "Build reliable backtesting and simulation environments free from look-ahead bias.",
        "Implement execution logic, order management, rate limiting, and risk controls.",
        "Monitor live system health, slippage, fills, and alerts across trading environments.",
        "Optimize bottlenecks in data processing and network/API interactions.",
        "Maintain detailed logs, audit trails, and post-mortem analysis notes.",
      ],
      requirements: [
        "3+ years of software development experience in Python, C++, Go, or TypeScript.",
        "Experience handling real-time streams, time-series data, and asynchronous systems.",
        "Strong grasp of testing, error handling, concurrency, and system reliability.",
        "Analytical mindset and comfort working with financial/market data concepts.",
      ],
      benefits: [
        "Competitive compensation and performance-linked rewards.",
        "Collaborative engineering and research environment.",
        "Modern hardware and dedicated engineering budget.",
        "Paid leave and flexible hybrid schedule.",
      ],
    },
  },
  {
    id: "backend-nodejs-developer",
    slug: "backend-nodejs-developer",
    title: "BACKEND DEVELOPER (NODE.JS / TS)",
    icon: smartphone,
    department: "Engineering",
    jobType: "Full-time",
    workplaceType: "Remote",
    salary: "$55,000 - $75,000 per year",
    experience: "2+ years",
    deadline: "30/01/2026",
    skillsSummary:
      "Proficiency in Node.js and TypeScript, experience with relational/NoSQL databases, REST/GraphQL APIs, authentication, and cloud deployment.",
    details: {
      about: [
        "We are looking for a Backend Developer to design clean APIs, background workers, and reliable data layers for our web applications.",
        "You will focus on data integrity, security, clear architecture, and predictable performance under load.",
        "Great fit for an engineer who writes self-documenting code and thinks through failure modes.",
      ],
      responsibilities: [
        "Design and implement RESTful/GraphQL APIs and microservices using Node.js and TypeScript.",
        "Model database schemas, write efficient queries, and manage migrations.",
        "Implement authentication, authorization, input validation, and rate limiting.",
        "Build background jobs, webhooks, and third-party service integrations.",
        "Set up logging, error tracking, and automated tests for critical endpoints.",
        "Collaborate with frontend developers to ship features smoothly and reliably.",
      ],
      requirements: [
        "2+ years of backend engineering experience with Node.js and TypeScript.",
        "Solid experience with PostgreSQL, MySQL, or MongoDB and query optimization.",
        "Understanding of API design, caching, queuing, and security fundamentals.",
        "Experience with Git, Docker, and Linux/cloud environments.",
      ],
      benefits: [
        "Remote work with flexible schedule.",
        "Competitive salary and regular growth reviews.",
        "Training and equipment budget.",
        "Paid vacation and supportive team.",
      ],
    },
  },
  {
    id: "qa-automation-engineer",
    slug: "qa-automation-engineer",
    title: "QA & TEST AUTOMATION ENGINEER",
    icon: suitcase,
    department: "Engineering",
    jobType: "Full-time",
    workplaceType: "Hybrid",
    salary: "$45,000 - $62,000 per year",
    experience: "2+ years",
    deadline: "05/02/2026",
    skillsSummary:
      "Experience with manual and automated testing (Playwright/Cypress/Jest), API testing, bug reporting, CI pipelines, and quality assurance workflows.",
    details: {
      about: [
        "We are hiring a QA & Test Automation Engineer to safeguard product quality across web interfaces, APIs, and release cycles.",
        "You will combine exploratory manual testing with reliable end-to-end and integration test suites.",
        "Your feedback will help the team catch regressions early and ship with confidence.",
      ],
      responsibilities: [
        "Create test plans, test cases, and automated end-to-end/API test suites.",
        "Perform functional, regression, cross-browser, and responsive UI testing.",
        "Identify, reproduce, and document bugs with clear steps, logs, and severity.",
        "Integrate automated test runs into CI/CD pipelines and review failed builds.",
        "Partner with developers and product managers before major releases.",
        "Track quality metrics and help improve release readiness checklists.",
      ],
      requirements: [
        "2+ years of QA experience with hands-on test automation (e.g., Playwright, Cypress, or similar).",
        "Understanding of web technologies (HTTP, REST APIs, browser DevTools, DOM).",
        "Experience writing structured bug reports and collaborating closely with devs.",
        "Attention to detail and a user-first mindset.",
      ],
      benefits: [
        "Hybrid work setup and collaborative engineering team.",
        "Competitive compensation and paid time off.",
        "Support for QA tools and technical courses.",
        "Clear career growth path.",
      ],
    },
  },
  {
    id: "product-operations-manager",
    slug: "product-operations-manager",
    title: "PRODUCT OPERATIONS SPECIALIST",
    icon: pipette,
    department: "Management",
    jobType: "Full-time",
    workplaceType: "Remote",
    salary: "$48,000 - $65,000 per year",
    experience: "2+ years",
    deadline: "14/02/2026",
    skillsSummary:
      "Strong analytical and operational skills, experience with process optimization, reporting, documentation, and cross-team coordination.",
    details: {
      about: [
        "We are looking for a Product Operations Specialist to streamline internal processes, operational reporting, and cross-team coordination.",
        "You will turn recurring manual tasks into clear playbooks, trackers, and metrics that help teams move faster.",
        "Ideal for an organized problem-solver who enjoys bringing structure to growing workflows.",
      ],
      responsibilities: [
        "Audit operational workflows and streamline handoffs across product, design, and support.",
        "Build and maintain operational dashboards, KPI trackers, and weekly status reports.",
        "Write and update internal documentation, SOPs, and onboarding guides.",
        "Coordinate feedback loops from users and internal teams into product backlogs.",
        "Assist with launch checklists, release communications, and vendor coordination.",
        "Identify operational bottlenecks and propose practical process improvements.",
      ],
      requirements: [
        "2+ years of experience in product operations, business operations, or project coordination.",
        "Strong analytical skills and comfort working with spreadsheets, data, and workflows.",
        "Excellent written communication and documentation habits.",
        "Self-starter attitude with high ownership over assigned processes.",
      ],
      benefits: [
        "Remote flexibility and structured, supportive team environment.",
        "Competitive salary and annual development budget.",
        "Paid vacation and sick days.",
        "Opportunity to shape operational processes from the ground up.",
      ],
    },
  },
];
