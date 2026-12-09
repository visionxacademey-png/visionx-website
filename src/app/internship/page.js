import React from "react";
import Image from "next/image";
import "./Internship.css";

import teamWorkImg from "../../assets/real/team-work.jpg";
import mobileAppImg from "../../assets/real/mobile-app.jpg";
import cyberPentestImg from "../../assets/real/cyber-pentest.jpg";
import uiuxDesignImg from "../../assets/real/uiux-design.jpg";
import aiAnalyticsImg from "../../assets/real/ai-analytics.jpg";
import aiSupportImg from "../../assets/real/ai-support.jpg";
import techHqImg from "../../assets/real/tech-hq.jpg";
import aiDocsImg from "../../assets/real/ai-docs.jpg";
import cyberSocImg from "../../assets/real/cyber-soc.jpg";

function InternshipPage() {
  const internships = [
    {
      id: "01",
      title: "Full Stack Development",
      tech: ["React", "Node.js", "MongoDB"],
      desc: "Scalable web applications using modern full-stack technologies.",
      image: teamWorkImg,
    },
    {
      id: "02",
      title: "Mobile App Development",
      tech: ["Flutter", "React Native"],
      desc: "High-performance cross-platform mobile applications.",
      image: mobileAppImg,
    },
    {
      id: "03",
      title: "Cybersecurity",
      tech: ["Ethical Hacking", "VAPT", "SIEM"],
      desc: "Vulnerability assessment and penetration testing.",
      image: cyberPentestImg,
    },
    {
      id: "04",
      title: "UI/UX Design",
      tech: ["Figma", "Adobe XD"],
      desc: "Intuitive user experiences and modern interfaces.",
      image: uiuxDesignImg,
    },
    {
      id: "05",
      title: "Cloud Computing",
      tech: ["AWS", "Azure", "Docker"],
      desc: "Deploying and managing scalable cloud infrastructure.",
      image: aiAnalyticsImg,
    },
    {
      id: "06",
      title: "Data Science & AI",
      tech: ["Python", "TensorFlow", "ML"],
      desc: "Intelligent systems and real-world AI models.",
      image: aiSupportImg,
    },
    {
      id: "07",
      title: "DevOps Engineering",
      tech: ["Docker", "Kubernetes", "CI/CD"],
      desc: "Automate deployment pipelines and manage infrastructure.",
      image: techHqImg,
    },
    {
      id: "08",
      title: "Blockchain Development",
      tech: ["Solidity", "Web3", "Ethereum"],
      desc: "Decentralized applications and smart contracts.",
      image: aiDocsImg,
    },
    {
      id: "09",
      title: "Embedded Systems",
      tech: ["Arduino", "Raspberry Pi", "IoT"],
      desc: "Designing and developing smart hardware-based systems.",
      image: cyberSocImg,
    },
  ];

  return (
    <section className="internship-page">
      {/* FULL-BLEED DARK EDITORIAL HERO */}
      <div className="works-hero-stage">
        <div className="works-hero-glow" aria-hidden="true" />
        <div className="works-hero-content">
          <span className="works-hero-pill">VisionX</span>
          <h1>Our Works</h1>
          <p>
            Connecting ideas to impact — delivering scalable software,
            cybersecurity, cloud, and AI engineering solutions.
          </p>
          <a href="#works-catalog" className="works-hero-cta">
            <span>Explore Works</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      {/* SOFT LAVENDER BENTO GRID */}
      <div className="internship-page-body" id="works-catalog">
        <div className="vx-container">
          <div className="internship-list">
            {internships.map((item, index) => (
              <article className="internship-card" key={index}>
                <div className="works-card-art">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 992px) 46vw, 31vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="works-card-body">
                  <div>
                    <div className="works-card-top">
                      <span className="works-pill">
                        {item.tech.join(" • ")}
                      </span>
                      <span className="card-number">{item.id}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="desc">{item.desc}</p>
                  </div>

                  <div className="card-footer">
                    <a
                      href="https://wa.me/919074450935"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="works-details-link"
                    >
                      <span>More Details</span>
                      <span className="works-arrow" aria-hidden="true">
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

export default InternshipPage;
