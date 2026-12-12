import React from "react";
import Image from "next/image";
import "./CyberSecurity.css";

import webDevImg from "../../assets/services/web-dev.jpg";
import cyberSocImg from "../../assets/real/cyber-soc.jpg";
import cloudSolutionsImg from "../../assets/services/cloud-solutions.jpg";
import aiDocsImg from "../../assets/real/ai-docs.jpg";
import aiAnalyticsImg from "../../assets/real/ai-analytics.jpg";

function CyberSecurityPage() {
  const services = [
    {
      title: "Penetration Testing",
      tech: "OWASP • Kali Linux • Burp Suite",
      desc: "Identify vulnerabilities before attackers do.",
      image: webDevImg,
    },
    {
      title: "Network Security",
      tech: "Firewalls • IDS/IPS • SIEM",
      desc: "Protect infrastructure from internal and external threats.",
      image: cyberSocImg,
    },
    {
      title: "Cloud Security",
      tech: "AWS Shield • Azure Security • IAM",
      desc: "Secure cloud workloads and prevent breaches.",
      image: cloudSolutionsImg,
    },
    {
      title: "Security Auditing",
      tech: "Compliance • Risk Analysis • ISO",
      desc: "Comprehensive security assessments and compliance audits.",
      image: aiDocsImg,
    },
    {
      title: "Endpoint Protection",
      tech: "EDR • Antivirus • Monitoring",
      desc: "Advanced endpoint monitoring and threat response.",
      image: aiAnalyticsImg,
    },
    {
      title: "SOC Monitoring",
      tech: "24/7 Monitoring • SIEM",
      desc: "Real-time threat detection and incident response.",
      image: cyberSocImg,
    },
  ];

  return (
    <section className="cyber-page">
      {/* FULL-BLEED DARK EDITORIAL HERO */}
      <div className="cs-hero-stage">
        <div className="cs-hero-glow" aria-hidden="true" />
        <div className="cs-hero-content">
          <span className="cs-hero-pill">VisionX</span>
          <h1>Cybersecurity Services</h1>
          <p>
            For all enterprises, VisionX cybersecurity solutions safeguard your
            business by strengthening your network, cloud, and endpoint
            defenses.
          </p>
          <a href="#cyber-catalog" className="cs-hero-cta">
            <span>Explore Solutions</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      {/* DEEP BLACK OVERLAPPING WHITE CARD GRID */}
      <div className="cyber-page-body" id="cyber-catalog">
        <div className="vx-container">
          <div className="cyber-list">
            {services.map((service, index) => (
              <article className="cyber-card" key={index}>
                <div className="cs-page-visual">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 992px) 46vw, 31vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="cyber-page-card-content">
                  <div>
                    <span className="tech">{service.tech}</span>
                    <h3>{service.title}</h3>
                    <p className="desc">{service.desc}</p>
                  </div>

                  <div className="cyber-page-card-footer">
                    <a
                      href="https://wa.me/919074450935"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cs-details-link"
                    >
                      <span>More Details</span>
                      <span className="cs-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CyberSecurityPage;
