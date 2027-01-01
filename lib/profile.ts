// Single source of truth for every piece of portfolio content.
// Edit these values to update the hero, sections, and contact details.

export const profile = {
  name: "Braj Bhushan Shivvedi",
  shortName: "Braj Shivvedi",
  headline: ["Building", "Beyond", "Possible."],
  role: "Full-Stack Developer · Python & Java · Data Analytics · Machine Learning & Agentic AI",
  intro:
    "I build fast React interfaces, reliable back-end APIs, data dashboards, and verification-first AI workflows — from first schema to production.",
  tagline: ["Full-stack developer", "AI & data analytics", "Jabalpur · Open to remote"],
  workLink: "#work",
  contactLink: "mailto:brajshivvedii@gmail.com",
  email: "brajshivvedii@gmail.com",
  phone: "+91 77250 14273",
  phoneHref: "tel:+917725014273",
  github: "https://github.com/brajshivvedi",
  linkedin: "https://www.linkedin.com/in/braj-shivvedi-676ab821a/",
  location: "Jabalpur, Madhya Pradesh, India",
  availability: "Open to remote & relocation",
  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
  ],
} as const;

export const about = {
  eyebrow: "01 — About",
  heading: "Engineering, analytics, and AI — end to end.",
  paragraphs: [
    "I'm a Computer Applications postgraduate (MCA, 2026; BCA, 2024) who works across the whole stack — modern front-ends, scalable back-end APIs, full-stack products, data analytics pipelines, and verification-first Machine Learning / Agentic AI workflows.",
    "I care about clean architecture, measurable business impact, automated testing, and reliable production delivery. That means deterministic checks behind AI features, documented evidence behind data work, and interfaces that stay fast and accessible.",
  ],
  stats: [
    {
      value: "~40%",
      label: "Less manual turnaround after automating Python & SQL validation pipelines at Infotact Solutions",
    },
    {
      value: "100%",
      label: "Data accuracy held across production validation workflows",
    },
    {
      value: ">95%",
      label: "On-time delivery across freelance production releases",
    },
    {
      value: "5 decades",
      label: "Of climate and air-quality data cleaned, reconciled, and visualised (1970–2019)",
    },
  ],
} as const;

export const services = {
  eyebrow: "02 — Services",
  heading: "What I can own for you.",
  lede: "Six connected practice areas — pick one or hand me the whole build.",
  items: [
    {
      index: "S.01",
      title: "Data Analytics & BI",
      description:
        "End-to-end data cleaning, validation, SQL querying (joins, CTEs, aggregations), Excel/PowerPoint reporting, and executive dashboards in Power BI & Tableau that turn raw datasets into actionable business insights.",
    },
    {
      index: "S.02",
      title: "Front-End Development",
      description:
        "Responsive, accessible, fast user interfaces with React.js, Redux, TypeScript, JavaScript (ES6+), HTML5, and CSS3 — including human-in-the-loop AI review screens and real-time dashboards.",
    },
    {
      index: "S.03",
      title: "Back-End Development",
      description:
        "Modular RESTful APIs, JWT/bcrypt role-based access control (RBAC), scheduled background jobs with node-cron, WebSockets (Socket.IO), SQL/MySQL & MongoDB data modelling, and structured logging.",
    },
    {
      index: "S.04",
      title: "Full-Stack Development",
      description:
        "Complete end-to-end web products — from database schema and backend APIs to polished React front-ends — delivered with Git/GitHub workflows, Docker basics, Linux, and AWS fundamentals.",
    },
    {
      index: "S.05",
      title: "Python & Java Development",
      description:
        "Automation scripts, data pipelines, backend services, OOP/OOD architecture, Core Java (Collections, Exception Handling, Spring Boot basics), and Python 3 APIs with automated testing in Pytest.",
    },
    {
      index: "S.06",
      title: "Machine Learning & Agentic AI",
      description:
        "Generative AI, LLM API integration, LangChain, RAG pipelines, Model Context Protocol (MCP), multi-step agent orchestration, prompt & context engineering, structured JSON extraction, hallucination mitigation, and deterministic AI evaluation suites.",
    },
  ],
} as const;

export const work = {
  eyebrow: "03 — Selected work",
  heading: "Projects built to be verified, not assumed.",
  lede: "Four featured builds across full-stack engineering, agentic AI, developer tooling, and data analytics.",
  items: [
    {
      index: "P.01",
      tag: "Real-Time Full-Stack Web Application",
      title: "The SmartNest Platform",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT", "node-cron"],
      points: [
        "Architected and shipped an end-to-end platform with modular RESTful APIs, JWT/bcrypt RBAC, scheduled background tasks via node-cron, and live WebSocket updates every 30 seconds.",
        "Implemented structured logging and clear error handling across backend services, with responsive React screens built for reliable monitoring and maintainability.",
      ],
    },
    {
      index: "P.02",
      tag: "Agentic AI · Evaluation",
      title: "AI Agent Orchestration & Automated Evaluation Suite",
      stack: ["Python 3", "LLM APIs", "LangChain", "RAG", "Model Context Protocol (MCP)", "Pytest"],
      points: [
        "Built multi-step agentic workflows that convert unstructured requests into schema-validated JSON outputs grounded in retrieved context using RAG and MCP patterns.",
        "Designed deterministic Pytest evaluation harnesses to grade outputs, expose silent reasoning failures, and verify reliability across edge cases before deployment.",
      ],
    },
    {
      index: "P.03",
      tag: "AI Developer Tooling",
      title: "AI Code Fixer",
      stack: ["Python", "LLM APIs", "AST Parsing", "React.js", "REST APIs", "Git"],
      points: [
        "Developed a human-in-the-loop diagnostic tool pairing Python backend APIs with a React.js UI: AST-based defect inspection, transparent reasoning, and side-by-side diff previews.",
        "Embedded deterministic static validation checks so AI-generated patches are audited for intent, correctness, and edge cases rather than blindly trusted.",
      ],
    },
    {
      index: "P.04",
      tag: "Environmental Data · BI",
      title: "50-Year Climate & Air Quality Dashboard",
      stack: ["Python", "SQL", "Microsoft Excel", "Power BI", "Tableau"],
      points: [
        "Cleaned, reconciled, sorted, filtered, and deduplicated five decades (1970–2019) of multi-source environmental datasets to guarantee complete data accuracy.",
        "Built interactive Power BI and Tableau dashboards highlighting long-term sustainability and air-quality trends for clear executive reporting.",
      ],
    },
  ],
} as const;

export const experience = {
  eyebrow: "04 — Experience & education",
  heading: "Where the work has been tested.",
  roles: [
    {
      role: "Data & Technical Operations Intern",
      company: "Infotact Solutions",
      period: "2025 – 2026",
      points: [
        "Built automated Python and SQL validation workflows inside existing pipelines — maintaining 100% data accuracy and reducing manual turnaround time by ~40%.",
        "Investigated edge-case data anomalies systematically, documenting exact root causes, test evidence, and process improvements for engineering leads.",
      ],
    },
    {
      role: "Freelance Full-Stack Developer",
      company: "Freelance & Astrobites Projects",
      period: "2024 – 2026",
      points: [
        "Developed, debugged, and shipped features on existing production web codebases (including Astrobites.in) using React.js, TypeScript, Redux, Node.js, REST APIs, and Git, with >95% on-time delivery.",
      ],
    },
  ],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      school: "Gyan Ganga Institute of Technology and Science",
      period: "2024 – 2026",
      score: "CGPA 7.1 (71%)",
      coursework:
        "Artificial Intelligence, Data Analytics, Data Structures & Algorithms, DBMS & SQL, Software Engineering, Cloud Computing",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "St. Aloysius College",
      period: "2021 – 2024",
      score: "CGPA 7.0 (70%)",
      coursework:
        "Python Programming, Java & C++ (OOP), Relational Databases, Operating Systems, Computer Networks, Web Technologies",
    },
  ],
} as const;

export const stack = {
  eyebrow: "05 — Technical stack",
  heading: "Tools I reach for.",
  groups: [
    {
      label: "Languages",
      items: [
        "Python 3",
        "Java (Core, OOP, Collections)",
        "JavaScript (ES6+)",
        "TypeScript",
        "SQL (MySQL)",
        "C++",
        "HTML5",
        "CSS3",
      ],
    },
    {
      label: "Frameworks & AI",
      items: [
        "React.js",
        "Redux",
        "Node.js",
        "Express.js",
        "Spring Boot basics",
        "LangChain",
        "RAG pipelines",
        "Prompt & context engineering",
        "Model Context Protocol (MCP)",
        "LLM API integration",
        "Pytest",
      ],
    },
    {
      label: "Data & BI",
      items: [
        "SQL — joins, CTEs, schema modelling",
        "MongoDB (NoSQL)",
        "Power BI",
        "Tableau",
        "Microsoft Excel",
        "PowerPoint",
        "Data validation pipelines",
      ],
    },
    {
      label: "Cloud, DevOps & Tools",
      items: [
        "Git & GitHub",
        "Docker basics",
        "Kubernetes basics",
        "Linux fundamentals",
        "AWS fundamentals",
        "Postman",
        "ServiceNow Administration Fundamentals",
        "GitHub Copilot",
        "Cursor",
      ],
    },
  ],
} as const;

export const recognition = {
  eyebrow: "06 — Certifications & languages",
  heading: "Credentials and communication.",
  certifications: [
    { issuer: "Oracle Academy", title: "Agentic AI Certification" },
    {
      issuer: "Google & Kaggle",
      title: "5-Day AI Agents Intensive — LLM APIs, RAG, MCP & Evaluations",
    },
    { issuer: "Deloitte Australia · Forage", title: "Data Analytics Job Simulation" },
    { issuer: "ServiceNow & AICTE", title: "ServiceNow Administration Fundamentals" },
    {
      issuer: "Cisco Networking Academy",
      title: "Python Programming Essentials, C++ Essentials & Introduction to Networks",
    },
  ],
  languages: [
    { name: "English", level: "Fluent / C1 — written & spoken" },
    { name: "Hindi", level: "Native" },
  ],
} as const;

export const contact = {
  eyebrow: "07 — Contact",
  heading: "Let’s build something precise.",
  lede: "I’m open to full-stack, back-end, data analytics, and AI engineering roles and freelance engagements — remote or on-site.",
  emailCta: "Email me",
  phoneCta: "Call +91 77250 14273",
} as const;
