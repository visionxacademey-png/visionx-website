"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import "./Software.css";
import techHqImg from "../../assets/real/tech-hq.jpg";
import cyberSocImg from "../../assets/real/cyber-soc.jpg";
import aiAnalyticsImg from "../../assets/real/ai-analytics.jpg";
import mobileAppImg from "../../assets/real/mobile-app.jpg";
import aiDocsImg from "../../assets/real/ai-docs.jpg";
import cyberPentestImg from "../../assets/real/cyber-pentest.jpg";
import uiuxDesignImg from "../../assets/real/uiux-design.jpg";
import teamWorkImg from "../../assets/real/team-work.jpg";
import enterpriseSoftwareImg from "../../assets/services/enterprise-software.jpg";
import cloudSolutionsImg from "../../assets/services/cloud-solutions.jpg";

const CORE_CAPABILITIES = [
  // Software Engineering (12)
  {
    category: "Software",
    title: "Web Development",
    tags: ["React", "Node.js", "MongoDB"],
    desc: "Modern, scalable and responsive web applications.",
  },
  {
    category: "Software",
    title: "App Development",
    tags: ["Flutter", "React Native", "Android"],
    desc: "Cross-platform and native mobile applications.",
  },
  {
    category: "Software",
    title: "Enterprise Software",
    tags: ["Java", "Spring Boot", ".NET"],
    desc: "Secure and high-performance business systems.",
  },
  {
    category: "Software",
    title: "UI/UX Design",
    tags: ["Figma", "Adobe XD"],
    desc: "User-centered interface design solutions.",
  },
  {
    category: "Software",
    title: "Cloud Solutions",
    tags: ["AWS", "Azure", "Docker"],
    desc: "Reliable and scalable cloud infrastructure.",
  },
  {
    category: "Software",
    title: "E-Commerce Development",
    tags: ["Shopify", "MERN", "Payment Gateway"],
    desc: "Custom online stores with secure payment integration.",
  },
  {
    category: "Software",
    title: "API Development",
    tags: ["REST", "GraphQL", "JWT"],
    desc: "Secure and scalable API architecture.",
  },
  {
    category: "Software",
    title: "AI & Machine Learning",
    tags: ["Python", "TensorFlow", "OpenCV"],
    desc: "Intelligent systems powered by modern AI technologies.",
  },
  {
    category: "Software",
    title: "DevOps & CI/CD",
    tags: ["Docker", "GitHub Actions", "Kubernetes"],
    desc: "Automated deployment and continuous integration pipelines.",
  },
  {
    category: "Software",
    title: "Database Engineering",
    tags: ["MySQL", "PostgreSQL", "MongoDB"],
    desc: "Optimized and secure database architecture.",
  },
  {
    category: "Software",
    title: "Custom Software Solutions",
    tags: ["Full Stack", "Microservices"],
    desc: "Tailored software solutions for business needs.",
  },
  {
    category: "Software",
    title: "SaaS Development",
    tags: ["Multi-tenant", "Cloud", "Scalable"],
    desc: "Build scalable software-as-a-service platforms.",
  },
  // Cybersecurity (6)
  {
    category: "Cybersecurity",
    title: "Penetration Testing",
    tags: ["OWASP", "Kali Linux", "Burp Suite"],
    desc: "Identify vulnerabilities before attackers do.",
  },
  {
    category: "Cybersecurity",
    title: "Network Security",
    tags: ["Firewalls", "IDS/IPS", "SIEM"],
    desc: "Protect infrastructure from internal and external threats.",
  },
  {
    category: "Cybersecurity",
    title: "Cloud Security",
    tags: ["AWS Shield", "Azure Security", "IAM"],
    desc: "Secure cloud workloads and prevent breaches.",
  },
  {
    category: "Cybersecurity",
    title: "Security Auditing",
    tags: ["Compliance", "Risk Analysis", "ISO"],
    desc: "Comprehensive security assessments and compliance audits.",
  },
  {
    category: "Cybersecurity",
    title: "Endpoint Protection",
    tags: ["EDR", "Antivirus", "Monitoring"],
    desc: "Advanced endpoint monitoring and threat response.",
  },
  {
    category: "Cybersecurity",
    title: "SOC Monitoring",
    tags: ["24/7 Monitoring", "SIEM"],
    desc: "Real-time threat detection and incident response.",
  },
  // AI Agents (6)
  {
    category: "AI Agents",
    title: "SupportX AI Agent",
    tags: ["Autonomous Support", "Omnichannel"],
    desc: "Autonomous customer support & omnichannel ticket resolution.",
  },
  {
    category: "AI Agents",
    title: "SalesFlow AI Agent",
    tags: ["Lead Qualification", "CRM Automation"],
    desc: "Intelligent lead qualification, outreach & CRM automation.",
  },
  {
    category: "AI Agents",
    title: "SecurOps AI Agent",
    tags: ["Threat Triage", "Incident Response"],
    desc: "24/7 threat triage, log correlation & incident response.",
  },
  {
    category: "AI Agents",
    title: "CodePilot AI Agent",
    tags: ["Code Review", "DevOps Pipeline"],
    desc: "Automated code review, testing & DevOps pipeline assistant.",
  },
  {
    category: "AI Agents",
    title: "DataPulse AI Agent",
    tags: ["Enterprise Analytics", "Forecasting"],
    desc: "Real-time enterprise analytics, forecasting & executive insights.",
  },
  {
    category: "AI Agents",
    title: "DocuMind AI Agent",
    tags: ["Document Extraction", "Compliance"],
    desc: "Smart document extraction, compliance checks & workflow routing.",
  },
];

const WORKSHOPS = [
  {
    title: "Advanced React",
    platform: "React • Hooks • three.js",
    desc: "Deep dive into advanced 3D patterns and optimization.",
    image: mobileAppImg,
  },
  {
    title: "Spring Boot Bootcamp",
    platform: "Java • Spring Boot • REST",
    desc: "Enterprise backend systems with Spring Boot.",
    image: aiDocsImg,
  },
  {
    title: "Ethical Hacking",
    platform: "Kali Linux • VAPT",
    desc: "Penetration testing and vulnerability scanning.",
    image: cyberPentestImg,
  },
  {
    title: "AI & Machine Learning",
    platform: "Python • ML • TensorFlow",
    desc: "Building intelligent AI systems.",
    image: aiAnalyticsImg,
  },
  {
    title: "Cloud Deployment",
    platform: "AWS • Docker • CI/CD",
    desc: "Scalable apps using cloud infrastructure.",
    image: techHqImg,
  },
  {
    title: "UI/UX Masterclass",
    platform: "Figma • UX Research",
    desc: "Modern user-focused interfaces.",
    image: uiuxDesignImg,
  },
  {
    title: "DevOps",
    platform: "Docker • Kubernetes • CI/CD",
    desc: "Real-world DevOps tools and deployment pipelines.",
    image: teamWorkImg,
  },
  {
    title: "Cyber Defense Pro",
    platform: "SIEM • SOC • Threat Analysis",
    desc: "Enterprise security monitoring techniques.",
    image: cyberSocImg,
  },
];

const HEX_PILLARS = [
  { lines: ["WEB & APP"], inner: "BUILD", category: "Software" },
  { lines: ["CLOUD &", "DEVOPS"], inner: "SCALE", category: "Software" },
  { lines: ["CYBER", "SECURITY"], inner: "DEFEND", category: "Cybersecurity" },
  { lines: ["AI AGENTS"], inner: "AUTOMATE", category: "AI Agents" },
  { lines: ["DATA & API"], inner: "CONNECT", category: "Software" },
  { lines: ["UI/UX &", "SAAS"], inner: "DESIGN", category: "Software" },
];

function arcSectorPath(cx, cy, rIn, rOut, startDeg, endDeg) {
  const toRad = (d) => (d * Math.PI) / 180;
  const x1 = cx + rOut * Math.cos(toRad(startDeg));
  const y1 = cy + rOut * Math.sin(toRad(startDeg));
  const x2 = cx + rOut * Math.cos(toRad(endDeg));
  const y2 = cy + rOut * Math.sin(toRad(endDeg));
  const x3 = cx + rIn * Math.cos(toRad(endDeg));
  const y3 = cy + rIn * Math.sin(toRad(endDeg));
  const x4 = cx + rIn * Math.cos(toRad(startDeg));
  const y4 = cy + rIn * Math.sin(toRad(startDeg));
  return `M ${x1} ${y1} A ${rOut} ${rOut} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rIn} ${rIn} 0 0 0 ${x4} ${y4} Z`;
}

const CATEGORIES = ["All", "Software", "Cybersecurity", "AI Agents"];

function SoftwarePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeHex, setActiveHex] = useState(0);
  const [workshopPage, setWorkshopPage] = useState(0);

  const filteredCapabilities =
    activeCategory === "All"
      ? CORE_CAPABILITIES
      : CORE_CAPABILITIES.filter((c) => c.category === activeCategory);

  const totalWorkshopPages = 2;
  const visibleWorkshops = WORKSHOPS.slice(
    workshopPage * 4,
    workshopPage * 4 + 4
  );

  const jumpToCategory = (cat) => {
    setActiveCategory(cat);
    const el = document.getElementById("capabilities-list");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="svc-framework-page">
      {/* 1. ARCHITECTURAL PERSPECTIVE HERO */}
      <div className="svc-hero">
        <div className="all-services-hero-top" aria-hidden="true" />
        <div className="svc-hero-arches" aria-hidden="true">
          <div className="svc-arch svc-arch-1" />
          <div className="svc-arch svc-arch-2" />
          <div className="svc-arch svc-arch-3" />
          <div className="svc-arch svc-arch-4" />
        </div>

        <div className="vx-container svc-hero-container">
          <div className="svc-breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span>{" "}
            <span>Services</span>
          </div>

          <div className="svc-hero-center">
            <span className="svc-hero-pill">VisionX Capabilities</span>
            <h1>The VisionX All Services Framework</h1>
            <p>
              VisionX helps startups and enterprises unlock digital value at
              scale, uniting full-stack software engineering, cybersecurity
              defense, and autonomous AI agent solutions.
            </p>

            <div className="svc-hero-jump-pills">
              <button
                type="button"
                onClick={() => jumpToCategory("Software")}
              >
                Software Engineering
              </button>
              <button
                type="button"
                onClick={() => jumpToCategory("Cybersecurity")}
              >
                Cybersecurity
              </button>
              <button
                type="button"
                onClick={() => jumpToCategory("AI Agents")}
              >
                AI Agents
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. WHITE SPLIT OVERVIEW + INTERACTIVE HEXAGON WHEEL */}
      <div className="svc-overview-band">
        <div className="vx-container">
          <div className="svc-overview-grid">
            <div className="svc-overview-text">
              <h2>Engineering what comes next</h2>
              <p>
                VisionX empowers businesses to modernize without disrupting
                operations that matter most. By combining software engineering,
                cloud infrastructure, UI/UX design, and proactive security, we
                transform ideas into resilient digital products.
              </p>
              <p>
                Our integrated approach brings together custom applications,
                API architectures, cybersecurity defense, and autonomous AI
                agents into one connected delivery framework—built for speed,
                reliability, and measurable growth.
              </p>
            </div>

            <div className="svc-hex-wrap">
              <svg
                viewBox="0 0 400 400"
                className="svc-hex-svg"
                role="img"
                aria-label="VisionX Six-Pillar Circular Services Framework"
              >
                {HEX_PILLARS.map((pillar, i) => {
                  const cx = 200;
                  const cy = 200;
                  const startDeg = -90 + i * 60;
                  const endDeg = startDeg + 60;
                  const rOuter = 186;
                  const rMid = 108;
                  const rInner = 58;
                  const toRad = (d) => (d * Math.PI) / 180;
                  const midDeg = startDeg + 30;
                  const lx = cx + 148 * Math.cos(toRad(midDeg));
                  const ly = cy + 148 * Math.sin(toRad(midDeg));
                  const ilx = cx + 83 * Math.cos(toRad(midDeg));
                  const ily = cy + 83 * Math.sin(toRad(midDeg));
                  const isSelected = activeHex === i;

                  return (
                    <g
                      key={pillar.lines.join(" ")}
                      className={`hex-wedge ${isSelected ? "is-selected" : ""}`}
                      onMouseEnter={() => setActiveHex(i)}
                      onClick={() => {
                        setActiveHex(i);
                        jumpToCategory(pillar.category);
                      }}
                    >
                      <path
                        d={arcSectorPath(cx, cy, rMid, rOuter, startDeg, endDeg)}
                        fill={isSelected ? "#0a2463" : "#1d6fe8"}
                        stroke="#ffffff"
                        strokeWidth="3"
                      />
                      <path
                        d={arcSectorPath(cx, cy, rInner, rMid, startDeg, endDeg)}
                        fill={isSelected ? "#0d47a1" : "#0a2463"}
                        stroke="#ffffff"
                        strokeWidth="2.5"
                      />
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="hex-outer-label"
                      >
                        {pillar.lines.length === 1 ? (
                          pillar.lines[0]
                        ) : (
                          <>
                            <tspan x={lx} dy="-0.55em">
                              {pillar.lines[0]}
                            </tspan>
                            <tspan x={lx} dy="1.15em">
                              {pillar.lines[1]}
                            </tspan>
                          </>
                        )}
                      </text>
                      <text
                        x={ilx}
                        y={ily}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="hex-inner-label"
                      >
                        {pillar.inner}
                      </text>
                    </g>
                  );
                })}

                <circle
                  cx="200"
                  cy="200"
                  r="58"
                  fill="#0a2463"
                  stroke="#ffffff"
                  strokeWidth="3"
                />
                <text
                  x="200"
                  y="194"
                  textAnchor="middle"
                  className="hex-center-title"
                >
                  VisionX
                </text>
                <text
                  x="200"
                  y="212"
                  textAnchor="middle"
                  className="hex-center-sub"
                >
                  All Services
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* 3. DUAL SPOTLIGHT FEATURE CARDS (Ice-Blue Band) */}
      <div className="svc-dual-band">
        <div className="vx-container">
          <div className="svc-dual-grid">
            <article className="svc-dual-card">
              <div className="svc-dual-body">
                <div>
                  <h3>Software &amp; Cloud Engineering</h3>
                  <p>
                    Build vital web, mobile, SaaS, and cloud capabilities to
                    deliver scalable digital outcomes.
                  </p>
                </div>
                <button
                  type="button"
                  className="svc-dual-link"
                  onClick={() => jumpToCategory("Software")}
                >
                  <span>Explore Software</span>
                  <span className="svc-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>
              <div className="svc-dual-art">
                <Image
                  src={enterpriseSoftwareImg}
                  alt="Software and cloud engineering at VisionX"
                  fill
                  sizes="(max-width: 900px) 100vw, 220px"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </article>

            <article className="svc-dual-card">
              <div className="svc-dual-body">
                <div>
                  <h3>Cybersecurity &amp; AI Agents</h3>
                  <p>
                    Protect critical infrastructure and automate workflows with
                    autonomous enterprise AI agents.
                  </p>
                </div>
                <button
                  type="button"
                  className="svc-dual-link"
                  onClick={() => jumpToCategory("AI Agents")}
                >
                  <span>Explore AI &amp; Security</span>
                  <span className="svc-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>
              <div className="svc-dual-art">
                <Image
                  src={cloudSolutionsImg}
                  alt="Cybersecurity and AI agents at VisionX"
                  fill
                  sizes="(max-width: 900px) 100vw, 220px"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* 4. CORE CAPABILITIES SPLIT LIST (Left Mint Sculpted Art + Right Interactive Cards) */}
      <div className="svc-research-band" id="capabilities-list">
        <div className="vx-container">
          <div className="svc-research-header">
            <h2>Core Capabilities</h2>
            <p>
              Comprehensive engineering, security, and AI agent offerings built
              for modern enterprises.
            </p>
            <div className="svc-filter-tabs" role="tablist" aria-label="Filter capabilities">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`svc-filter-btn ${activeCategory === cat ? "is-active" : ""
                    }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="svc-research-split">
            <div className="svc-mint-visual">
              <Image
                src={aiAnalyticsImg}
                alt="VisionX enterprise intelligence and engineering architecture"
                fill
                sizes="(max-width: 900px) 100vw, 480px"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div className="svc-capability-stack">
              {filteredCapabilities.map((item, idx) => (
                <article
                  key={`${activeCategory}-${item.title}`}
                  className="svc-stack-card"
                  style={{ "--idx": Math.min(idx, 10) }}
                >
                  <div className="svc-stack-main">
                    <h4>{item.title}</h4>
                    <p className="svc-stack-desc">{item.desc}</p>
                    <div className="svc-stack-tags">
                      <span className="svc-stack-cat">{item.category}</span>
                      {item.tags.map((tag) => (
                        <span key={tag} className="svc-stack-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href="https://wa.me/919074450935"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="svc-stack-link"
                  >
                    <span>More Details</span>
                    <span className="svc-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 5. WORKSHOPS & TRAINING CAROUSEL BAND (matching Thought Leadership) */}
      <div className="svc-thought-band">
        <div className="vx-container">
          <div className="svc-thought-header">
            <div>
              <h2>Workshops &amp; Training</h2>
              <p>Hands-on engineering, security, and AI training programs</p>
              <Link href="/workshops" className="svc-show-more">
                <span>Show More</span>
                <span className="svc-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>

            <div className="svc-thought-pager">
              <button
                type="button"
                className="svc-pager-btn"
                disabled={workshopPage === 0}
                onClick={() => setWorkshopPage(0)}
                aria-label="Previous workshops"
              >
                ←
              </button>
              <span className="svc-pager-count">
                <strong>{workshopPage + 1}</strong> / {totalWorkshopPages}
              </span>
              <button
                type="button"
                className="svc-pager-btn"
                disabled={workshopPage === totalWorkshopPages - 1}
                onClick={() => setWorkshopPage(1)}
                aria-label="Next workshops"
              >
                →
              </button>
            </div>
          </div>

          <div className="svc-thought-grid">
            {visibleWorkshops.map((ws, idx) => (
              <article
                key={`${workshopPage}-${ws.title}`}
                className="svc-thought-card"
                style={{ "--idx": idx }}
              >
                <div className="svc-thought-art">
                  <Image
                    src={ws.image}
                    alt={ws.title}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="svc-thought-body">
                  <div>
                    <span className="svc-thought-platform">{ws.platform}</span>
                    <h3>{ws.title}</h3>
                    <p>{ws.desc}</p>
                  </div>
                  <a
                    href="https://wa.me/919074450935"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="svc-dual-link"
                  >
                    <span>More Details</span>
                    <span className="svc-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SoftwarePage;
