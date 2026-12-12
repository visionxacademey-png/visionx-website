"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "./CyberSecurityPreview.css";

import cyberSocImg from "../assets/real/cyber-soc.jpg";
import webDevImg from "../assets/services/web-dev.jpg";
import cloudSolutionsImg from "../assets/services/cloud-solutions.jpg";
import aiDocsImg from "../assets/real/ai-docs.jpg";
import aiAnalyticsImg from "../assets/real/ai-analytics.jpg";

const CYBER_SERVICES = [
  {
    title: "Network Security",
    tech: "Firewall • IDS • VPN",
    desc: "Protecting infrastructure with advanced threat prevention systems.",
    image: cyberSocImg,
  },
  {
    title: "Penetration Testing",
    tech: "Ethical Hacking • VAPT",
    desc: "Identifying vulnerabilities before attackers exploit them.",
    image: webDevImg,
  },
  {
    title: "Cloud Security",
    tech: "AWS Security • Azure Defender",
    desc: "Securing cloud workloads and enterprise environments.",
    image: cloudSolutionsImg,
  },
  {
    title: "Data Protection",
    tech: "Encryption • Compliance",
    desc: "Ensuring sensitive data remains secure and compliant.",
    image: aiDocsImg,
  },
  {
    title: "SOC Monitoring",
    tech: "24/7 Monitoring • SIEM",
    desc: "Real-time threat detection and incident response.",
    image: aiAnalyticsImg,
  },
];

// Duplicated for seamless Swiper infinite looping
const LOOPED_CYBER_SERVICES = [...CYBER_SERVICES, ...CYBER_SERVICES];

function CyberSecurityPreview() {
  const router = useRouter();
  const swiperRef = useRef(null);

  return (
    <section className="cyber-preview">
      <div className="vx-container">
        <div className="cyber-header">
          <h2 className="cyber-title">Cyber Security Services</h2>
          <p className="cyber-subtitle">
            For all enterprises, VisionX cybersecurity solutions safeguard your
            business by strengthening your network, cloud, and endpoint
            defenses. This leads to resilient operations and proactive threat
            readiness, giving your organization a lasting security edge.
          </p>
          <div className="cyber-header-actions">
            <button
              type="button"
              className="cyber-view-all-btn"
              onClick={() => router.push("/cybersecurity")}
            >
              View All <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <div className="cyber-carousel-controls">
          <button
            type="button"
            className="cyber-circle-btn"
            aria-label="Previous cybersecurity service"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            ‹
          </button>
          <button
            type="button"
            className="cyber-circle-btn"
            aria-label="Next cybersecurity service"
            onClick={() => swiperRef.current?.slideNext()}
          >
            ›
          </button>
        </div>
      </div>

      <div className="cyber-swiper-shell">
        <Swiper
          modules={[Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          loop={true}
          slidesPerView={2.35}
          spaceBetween={20}
          speed={950}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1.12,
              spaceBetween: 14,
            },
            768: {
              slidesPerView: 1.75,
              spaceBetween: 18,
            },
            1024: {
              slidesPerView: 2.35,
              spaceBetween: 22,
            },
          }}
          className="cyber-swiper"
        >
          {LOOPED_CYBER_SERVICES.map((service, i) => (
            <SwiperSlide key={`${service.title}-${i}`} className="cyber-slide">
              <article className="cyber-preview-card">
                <div className="cyber-card-visual">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 90vw, 45vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <div className="cyber-card-body">
                  <div>
                    <span className="cyber-tech-pill">{service.tech}</span>
                    <h3>{service.title}</h3>
                    <p className="desc">{service.desc}</p>
                  </div>

                  <div className="cyber-card-footer">
                    <a
                      href="https://wa.me/919074450935"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cyber-details-link"
                    >
                      <span>More Details</span>
                      <span className="cyber-details-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default CyberSecurityPreview;
