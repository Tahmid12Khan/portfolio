/**
 * Single source of truth for every word on the site.
 *
 * To update the portfolio you almost never touch a component — edit the data
 * here. Adding a job, project, stat, or skill is a one-object edit. Inline
 * emphasis inside body copy uses plain HTML: <strong>…</strong> for bold,
 * <span class="hl">…</span> for the accent colour, <span class="hl-green">…</span>
 * for the green "growth" colour. (Content is author-trusted, so it is rendered
 * via the small <Rich> helper.)
 */
import type { SiteContent } from "./types";

const links = {
  email: "tahmidkhan37@gmail.com",
  linkedin: "https://www.linkedin.com/in/tahmid-khan",
  github: "https://github.com/Tahmid12Khan",
  cv: "assets/cv.pdf",
};

export const content: SiteContent = {
  links,

  hero: {
    nameLines: ["Tahmidur", "Rahman Khan"],
    subtitle: "Staff Software Engineer — Backend Platforms & Distributed Systems",
    statusBadge: "Dhaka, BD · open to staff / principal backend roles",
    body: "I architect and modernize large-scale backend platforms — event-driven systems, Kubernetes, and cloud-native services on AWS — for a Norwegian media group. I turn legacy monoliths into resilient, observable, high-throughput platforms, and I set the engineering standards teams build on.",
    stats: [
      { value: "10×", label: "p99 latency cut" },
      { value: "7+ yrs", label: "backend platforms" },
      { value: "30+", label: "microservices" },
      { value: "~15k", label: "tx/min peak" },
    ],
  },

  about: {
    paragraphs: [
      "Staff Software Engineer with <strong>7+ years</strong> building large-scale backend platforms and distributed systems for <strong>DN Media Group</strong> through <strong>Cefalo</strong>. I specialize in Java / Spring ecosystems, event-driven architecture, Kubernetes platforms, and cloud-native modernization on AWS.",
      "I've led platform-wide migrations to <strong>Java 25 / Spring Boot 4</strong>, architected an organization-wide API gateway, replaced a third-party consent SaaS with an in-house platform, and pushed high-traffic system performance up by <span class=\"hl-green\">10×</span>. I'm happiest where architecture, performance, and reliability meet.",
      "My problem-solving foundation comes from competitive programming — an ICPC regional finalist and Codeforces <span class=\"hl\">Candidate Master</span>. These days I also drive adoption of AI-assisted engineering across teams.",
    ],
    facts: [
      { label: "role", value: "Staff Software Engineer" },
      { label: "focus", value: "Distributed systems · platform eng" },
      { label: "cloud", value: "AWS (EKS, Lambda, SQS, EventBridge)" },
      { label: "langs", value: "Java · Python · TypeScript" },
      { label: "based", value: "Dhaka, BD · hybrid / remote" },
      { label: "spoken", value: "English (fluent) · Bengali" },
    ],
  },

  impact: {
    cards: [
      {
        value: "10×",
        desc: "Content-delivery API p99 300 ms → 30 ms, ~50% less compute",
        span: 2,
        minHeight: 188,
        fontSize: 64,
        color: "var(--green-bright)",
        glow: "rgba(87,161,31,0.5)",
      },
      {
        value: "~15k",
        unit: "/min",
        desc: "Transactions sustained at peak on the editorial delivery platform",
        span: 2,
        minHeight: 188,
        fontSize: 48,
        color: "var(--text)",
        glow: "rgba(0,169,220,0.45)",
      },
      {
        value: "500→30",
        unit: "ms",
        desc: "Consent-check latency after replacing a third-party SaaS",
        span: 1,
        minHeight: 160,
        fontSize: 30,
        color: "var(--ac)",
        glow: "rgba(0,169,220,0.4)",
      },
      {
        value: "30+",
        desc: "Microservices migrated to AWS EKS & right-sized",
        span: 1,
        minHeight: 160,
        fontSize: 44,
        color: "var(--text)",
        glow: "rgba(0,64,129,0.6)",
      },
      {
        value: "~20",
        unit: "%",
        desc: "AWS spend reduced via resource right-sizing",
        span: 1,
        minHeight: 160,
        fontSize: 44,
        color: "var(--green-bright)",
        glow: "rgba(87,161,31,0.4)",
      },
      {
        value: "6+",
        desc: "Custom API-gateway plugins; onboarding cut days → hours",
        span: 1,
        minHeight: 160,
        fontSize: 44,
        color: "var(--text)",
        glow: "rgba(0,169,220,0.35)",
      },
      {
        value: "20+",
        desc: "Services on a reusable CI/CD library & 20+ alerts as code",
        span: 2,
        minHeight: 150,
        fontSize: 44,
        color: "var(--text)",
        glow: "rgba(0,64,129,0.5)",
      },
      {
        value: "13+",
        desc: "Services wired with end-to-end distributed tracing",
        span: 2,
        minHeight: 150,
        fontSize: 44,
        color: "var(--ac)",
        glow: "rgba(0,169,220,0.4)",
      },
    ],
  },

  experience: {
    intro: {
      company: "Cefalo <span class=\"muted\">— engineering for DN Media Group (Norway)</span>",
      dates: "Jan 2019 — Present · Dhaka, Bangladesh · Hybrid",
      description:
        "DN Media Group is a Norwegian media conglomerate (Dagens Næringsliv, TradeWinds, Intrafish, Upstream, Recharge and more). I build and run the backend platforms behind its subscription, identity, content-delivery and analytics systems.",
    },
    roles: [
      {
        title: "Staff Software Engineer",
        dates: "Jan 2025 — Present",
        bullets: [
          "Architected an <strong>organization-wide API gateway</strong> — standardized authentication, authorization, rate limiting and caching fronting ~20 microservices; new-API onboarding cut from <strong>days to hours</strong>.",
          "Led <strong>Java 25 / Spring Boot 4</strong> modernization of the content-delivery platform; tuned Redis, caching and GC to take p99 latency from <strong>300 ms → 30 ms (10×)</strong> at ~15k tx/min with ~50% less compute.",
          "Replaced a third-party consent SaaS with an <strong>in-house GDPR consent platform</strong> — consent-check latency <strong>500 ms → 30 ms</strong>, with a zero-downtime migration of millions of records.",
          "Authored an <strong>org-standard Java service template</strong> with machine-enforced architecture and quality gates, adopted as the baseline for new services.",
          "Drove <strong>AI-assisted engineering</strong> adoption and acted as technical mentor across cross-functional teams.",
        ],
      },
      {
        title: "Senior Software Engineer",
        dates: "Jan 2022 — Dec 2024",
        bullets: [
          "Re-architected the subscription stack into microservices (Spring Boot, Django, Vue, Express); served as <strong>primary technical liaison with Oslo stakeholders</strong>.",
          "Replaced synchronous user-data sync with an <strong>asynchronous event-driven pipeline</strong> (SQS, EventBridge, Lambda, RabbitMQ), eliminating timeout and retry bugs.",
          "Migrated <strong>30+ services to AWS EKS</strong> with autoscaling and reduced AWS spend <strong>~20%</strong> through resource right-sizing.",
          "Authored the organization's <strong>reusable CI/CD library</strong>, standardizing pipelines across 20+ services; integrated OpenTelemetry tracing across 13+ services.",
        ],
      },
      {
        title: "Software Engineer · Associate · Trainee",
        dates: "Jan 2019 — Dec 2021",
        bullets: [
          "Built subscription-stack microservices and authored Helm charts for the EKS migration.",
          "Modernized legacy <strong>Spring / Java 7 → Spring Boot 2 / Java 11</strong>, reducing code size and improving quality.",
          "Built an RSS 2.0 feed system and newsletter-distribution APIs powering editorial distribution.",
          "Set up Jenkins / OpenShift automated testing pipelines, cutting manual QA.",
        ],
      },
    ],
  },

  leadership: [
    {
      glyph: "◆",
      title: "Platform ownership",
      body: "Sole or primary owner of organization-wide systems other teams build on: the API gateway (~20 services), the enforced Java service template, shared auth / subscription SDKs, and the event & analytics data-contract registry.",
    },
    {
      glyph: "↑",
      title: "Modernization leadership",
      body: "Led the Java 25 / Spring Boot 4 migration program and the on-prem / OpenShift → AWS cloud migrations across the service fleet — coordinating cutovers without downtime.",
    },
    {
      glyph: "§",
      title: "Standards & mentoring",
      body: "Set engineering standards — architecture rules, CI/CD, observability, security — codified so humans and AI agents can't bypass them. Mentors junior and mid-level engineers and has led multiple teams.",
    },
    {
      glyph: "↔",
      title: "Stakeholder liaison",
      body: "Primary technical point-of-contact with Oslo-based product and management stakeholders, translating business goals into platform architecture.",
    },
    {
      glyph: "∗",
      title: "AI-adoption coach",
      body: "Drives adoption of agentic / AI-assisted engineering across teams — applying it to large-scale migrations, code modernization, contract verification and onboarding.",
    },
    {
      glyph: "∑",
      title: "Early leadership",
      body: "At University of Dhaka: organized departmental programming contests (×2), trained juniors in algorithms & data structures, and managed project teams of <strong>4 to 32</strong> members.",
    },
  ],

  work: {
    note: "Project names are withheld; each card describes what the system does, the role I played, and the outcome.",
    groups: [
      {
        category: "Platform & edge",
        projects: [
          {
            title: "Organization-wide API gateway platform",
            description:
              "Centralized edge auth, authorization, rate limiting, caching and observability fronting ~20 microservices. Built 6+ custom plugins — Sentinel-aware distributed rate limiting, bot protection, CORS hardening, resolvers, cache-control — with a full unit / integration / load test pyramid.",
            tags: ["Kong", "Lua", "Redis Sentinel", "OpenTelemetry", "k6"],
          },
          {
            title: "Org-standard Java service template",
            description:
              "The reusable scaffold every new JVM service is generated from, with machine-enforced standards (architecture-layering tests, formatting, commit gates), a virtual-thread HTTP client, structured logging and RFC 7807 errors — so the whole org starts from a hardened baseline.",
            tags: ["Java 25", "Spring Boot 4", "Gradle 9", "ArchUnit"],
          },
          {
            title: "Edge reverse-proxy & CDN migration",
            description:
              "Moved subscription, order-flow and editorial traffic from on-prem to AWS across 8+ publications with zero-downtime cutovers, and consolidated three legacy image services onto a managed CDN image optimizer — ending recurring traffic-scaling incidents.",
            tags: ["Varnish VCL", "Fastly", "AWS"],
          },
        ],
      },
      {
        category: "Performance & modernization",
        projects: [
          {
            title: "High-traffic content-delivery API",
            description:
              "Led the Java 25 / Spring Boot 4 / Jackson 3 migration and tuned the hot path (Redis access, cache TTLs, GC). Result: p99 latency <strong>300 ms → 30 ms (10×)</strong>, ~50% less compute, sustaining ~15k transactions/minute at peak.",
            tags: ["Java 25", "Spring Boot 4", "Redis", "Fastly"],
          },
          {
            title: "In-house GDPR consent platform",
            description:
              "Replaced a third-party consent SaaS dependency: chunked stream-based backfill of millions of consent records with throttling, async deletion via RabbitMQ, and JPA-audited soft-delete for right-to-erasure. Result: consent-check <strong>500 ms → 30 ms</strong>, zero downtime.",
            tags: ["Spring Boot 4", "RabbitMQ", "JPA", "GDPR"],
          },
        ],
      },
      {
        category: "Identity & subscription",
        projects: [
          {
            title: "Identity & access management service",
            description:
              "SSO, login / session / refresh and cross-system user provisioning (incl. a SCIM 2.0 design) with a RabbitMQ event pipeline across 10 lifecycle events, serving 7+ publications. Owned and hardened over 5+ years — including a production memory-leak fix.",
            tags: ["Java 21", "Spring Boot 3.5", "Spring Security", "RabbitMQ"],
          },
          {
            title: "Multi-tenant subscription portals & checkout",
            description:
              "Many publication brands served from single codebases: self-service account & billing, B2B corporate seat management, and multi-step checkout across several payment rails — with OpenTelemetry tracing and Redis caching on AWS EKS.",
            tags: ["Django 5", "Vue 3", "Redis", "AWS EKS"],
          },
          {
            title: "Org-wide auth / subscription client SDK",
            description:
              "A contract-stable, semver-disciplined library consumed by every frontend. Standardized resilient HTTP (idempotent retry, trace-id propagation, secret-redacting logging) and hardened cross-origin behavior by default.",
            tags: ["Node 22", "axios", "Jest"],
          },
        ],
      },
      {
        category: "Event-driven & data",
        projects: [
          {
            title: "Event-driven integration pipelines",
            description:
              "Async user-sync and idempotent product-sync across 8+ publications using an SQS + DLQ backpressure pattern and RabbitMQ topologies — plus retrofitting tracing and GDPR deletion into a decade-old Spring monolith without interruption.",
            tags: ["RabbitMQ", "AWS SQS", "EventBridge", "Lambda"],
          },
          {
            title: "Event & analytics data-contract registry",
            description:
              "Authored the organization's versioned JSON-Schema contracts governing analytics events and inter-service messages, with a backward-compatibility policy and an LLM-backed contract verifier — consumed downstream by the data platform (warehouse / dbt / dashboards).",
            tags: ["JSON Schema", "Python", "CI gates"],
          },
        ],
      },
      {
        category: "Observability & infrastructure",
        projects: [
          {
            title: "Observability-as-code",
            description:
              "20+ alerts, custom dashboards and severity-routed alerting defined as code in Elastic Cloud, plus OpenTelemetry distributed tracing across 13+ services — turning previously blind systems into measurable ones.",
            tags: ["TypeScript", "Elastic", "OpenTelemetry"],
          },
          {
            title: "GitOps & CI/CD standardization",
            description:
              "Authored a reusable CI/CD library used across 20+ services, onboarded 15+ GitOps applications, and right-sized CPU / memory across 30+ EKS services — removing pipeline drift and reclaiming capacity (~20% cost).",
            tags: ["GitHub Actions", "ArgoCD", "Kubernetes"],
          },
        ],
      },
      {
        category: "R&D & side projects",
        note: "Personal / research builds — not client work, included to show range.",
        projects: [
          {
            title: "AI-powered applicant tracking system",
            description:
              "Built end-to-end as sole backend author: async vector store + OpenAI embeddings, schema extraction, weighted scoring, a RabbitMQ pipeline, PII redaction, and Terraform-provisioned infrastructure.",
            tags: ["FastAPI", "ChromaDB", "OpenAI", "Terraform"],
          },
          {
            title: "Hybrid + RAG search service",
            description:
              "Semantic search with Reciprocal Rank Fusion over an editorial corpus, plus a retrieval-augmented-generation endpoint with streaming LLM responses.",
            tags: ["Spring Boot", "Elasticsearch", "OpenAI"],
          },
          {
            title: "Request-time edge rule engine",
            description:
              "A visual decision-graph platform with a high-throughput proxy that gates and transforms live HTTP responses (paywalls, content truncation) at a sub-30 ms overhead budget, with a hard fail-open guarantee. Written in Rust.",
            tags: ["Rust", "axum", "PostgreSQL", "React Flow"],
          },
        ],
      },
    ],
  },

  stack: [
    {
      category: "languages",
      items: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "Lua", "C++"],
    },
    {
      category: "backend",
      items: ["Spring Boot", "Spring Data JPA", "Django", "Node / Express", "FastAPI"],
    },
    {
      category: "cloud & platform",
      items: [
        "AWS (EKS, Lambda, SQS, EventBridge, API GW, RDS, S3)",
        "Kubernetes",
        "OpenShift",
        "Docker",
        "Terraform",
        "ArgoCD",
      ],
    },
    {
      category: "gateway & edge",
      items: ["Kong (Lua plugins)", "Fastly", "Varnish", "Redis (Sentinel)"],
    },
    {
      category: "event-driven",
      items: ["RabbitMQ", "AWS SQS", "EventBridge", "Virtual threads"],
    },
    {
      category: "observability",
      items: ["OpenTelemetry", "Elastic / Kibana", "Logback / MDC"],
    },
    {
      category: "data & search",
      items: ["MySQL", "PostgreSQL", "Elasticsearch", "OpenSearch", "Redis"],
    },
    {
      category: "ci/cd & frontend",
      items: ["GitHub Actions", "Jenkins", "Vue / Nuxt 3", "AI: Claude Code, Cursor, Copilot"],
    },
  ],

  education: {
    education: {
      title: "Education",
      degree: "B.Sc. in Software Engineering",
      dates: "2016 — 2019",
      detail: "University of Dhaka · CGPA <span class=\"hl-green\">3.86 / 4.00</span>",
    },
    certifications: {
      title: "Certifications",
      items: [
        "AWS Cloud Quest: Cloud Practitioner",
        "HackerRank — Problem Solving (Advanced), REST API (Intermediate)",
        "LinkedIn — Microservices Design Patterns, Kubernetes, Advanced Python & SQL",
      ],
    },
    competitive: {
      title: "Competitive programming",
      items: [
        { rank: "16th", text: "ICPC Asia Dhaka Regional 2018–19 (onsite, team DU_Retribution)" },
        { rank: "CM", text: "Codeforces — Candidate Master (max rating 1935)" },
        { rank: "1873", text: "CodeChef — max rating" },
        { rank: "∑", text: "Set original contest problems · judged & coached contestants" },
      ],
    },
  },

  contact: {
    title: "Let's build something resilient.",
    body: "Open to staff / principal backend & platform roles. The fastest way to reach me is email.",
  },

  footer: {
    copyright: "Tahmidur Rahman Khan",
    note: "WebGL · Three.js · move your cursor to orbit",
  },
};
