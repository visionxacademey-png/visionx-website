"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import "./InternshipPreview.css";

import webDevImg from "../assets/services/web-dev.jpg";
import mobileAppImg from "../assets/real/mobile-app.jpg";
import aiAnalyticsImg from "../assets/real/ai-analytics.jpg";
import uiuxDesignImg from "../assets/services/uiux-design.jpg";
import cloudSolutionsImg from "../assets/services/cloud-solutions.jpg";

const BEST_WORKS = [
  {
    id: "01",
    title: "Full Stack Development",
    tech: ["React", "Node.js", "MongoDB"],
    desc: "Scalable web applications using modern full-stack technologies.",
    image: webDevImg,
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
    image: aiAnalyticsImg,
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
    image: cloudSolutionsImg,
  },
  {
    id: "06",
    title: "Data Science & AI",
    tech: ["Python", "TensorFlow", "ML"],
    desc: "Intelligent systems and real-world AI models.",
  },
];

function InternshipPreview() {
  const router = useRouter();
  const [first, second, third, fourth, fifth, sixth] = BEST_WORKS;

  return (
    <section className="internship-preview">
      <div className="vx-container">
        <div className="internship-header">
          <h2>Best Works</h2>
          <p className="internship-subtitle">
            Connecting ideas to impact — delivering scalable software,
            cybersecurity, cloud, and AI engineering solutions.
          </p>
          <button
            type="button"
            className="view-more-btn"
            onClick={() => router.push("/internship")}
          >
            View More <span aria-hidden="true">↗</span>
          </button>
        </div>

        <div className="bw-bento">
          {/* ROW 1: Wide Horizontal Split Card + Vertical Card */}
          <div className="bw-row bw-row-1">
            <article className="bw-card bw-card-split">
              <div className="bw-art">
                <Image
                  src={first.image}
                  alt={first.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 280px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="bw-body">
                <div>
                  <span className="bw-pill">{first.tech.join(" • ")}</span>
                  <h3>{first.title}</h3>
                  <p className="bw-desc">{first.desc}</p>
                </div>
                <div className="bw-footer">
                  <a
                    href="https://wa.me/919074450935"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bw-link"
                  >
                    <span>More Details</span>
                    <span className="bw-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </article>

            <article className="bw-card bw-card-vertical">
              <div className="bw-art">
                <Image
                  src={second.image}
                  alt={second.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 540px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="bw-body">
                <div>
                  <span className="bw-pill">{second.tech.join(" • ")}</span>
                  <h3>{second.title}</h3>
                  <p className="bw-desc">{second.desc}</p>
                </div>
                <div className="bw-footer">
                  <a
                    href="https://wa.me/919074450935"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bw-link"
                  >
                    <span>More Details</span>
                    <span className="bw-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </article>
          </div>

          {/* ROW 2: Narrow Vertical Card + Wide Horizontal Split Card */}
          <div className="bw-row bw-row-2">
            <article className="bw-card bw-card-vertical">
              <div className="bw-art">
                <Image
                  src={third.image}
                  alt={third.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 460px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="bw-body">
                <div>
                  <span className="bw-pill">{third.tech.join(" • ")}</span>
                  <h3>{third.title}</h3>
                  <p className="bw-desc">{third.desc}</p>
                </div>
                <div className="bw-footer">
                  <a
                    href="https://wa.me/919074450935"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bw-link"
                  >
                    <span>More Details</span>
                    <span className="bw-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </article>

            <article className="bw-card bw-card-split">
              <div className="bw-art">
                <Image
                  src={fourth.image}
                  alt={fourth.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 280px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="bw-body">
                <div>
                  <span className="bw-pill">{fourth.tech.join(" • ")}</span>
                  <h3>{fourth.title}</h3>
                  <p className="bw-desc">{fourth.desc}</p>
                </div>
                <div className="bw-footer">
                  <a
                    href="https://wa.me/919074450935"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bw-link"
                  >
                    <span>More Details</span>
                    <span className="bw-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </article>
          </div>

          {/* ROW 3: Full-width Combined Dual-Panel Strip */}
          <div className="bw-card bw-bottom-strip">
            <article className="bw-strip-left">
              <div className="bw-art">
                <Image
                  src={fifth.image}
                  alt={fifth.title}
                  fill
                  sizes="190px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="bw-body">
                <div>
                  <span className="bw-pill">{fifth.tech.join(" • ")}</span>
                  <h3>{fifth.title}</h3>
                  <p className="bw-desc">{fifth.desc}</p>
                </div>
                <div className="bw-footer">
                  <a
                    href="https://wa.me/919074450935"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bw-link"
                  >
                    <span>More Details</span>
                    <span className="bw-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </article>

            <article className="bw-strip-right">
              <div className="bw-body">
                <div>
                  <span className="bw-pill">{sixth.tech.join(" • ")}</span>
                  <h3>{sixth.title}</h3>
                  <p className="bw-desc">{sixth.desc}</p>
                </div>
                <div className="bw-footer">
                  <a
                    href="https://wa.me/919074450935"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bw-link"
                  >
                    <span>More Details</span>
                    <span className="bw-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InternshipPreview;
