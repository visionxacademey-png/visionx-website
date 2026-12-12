"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import "./Home.css";
import TopInternships from "./TopInternships";
import SoftwarePreview from "./SoftwarePreview";
import CyberSecurityPreview from "./CyberSecurityPreview";
import InternshipPreview from "./InternshipPreview";
import WorkshopPreview from "./WorkshopPreview";

import webDevImg from "../assets/services/web-dev.jpg";
import cloudSolutionsImg from "../assets/services/cloud-solutions.jpg";
import aiAnalyticsImg from "../assets/real/ai-analytics.jpg";

const HERO_SLIDES = [
  {
    desktop: webDevImg,
    mobile: webDevImg,
    alt: "Software engineering workstation with code editor",
    eyebrow: "Cutting-Edge",
    line1: "Software",
    line2: "Solutions",
  },
  {
    desktop: cloudSolutionsImg,
    mobile: cloudSolutionsImg,
    alt: "Enterprise server infrastructure and network security racks",
    eyebrow: "Best",
    line1: "Cybersecurity",
    line2: "Expertise",
  },
  {
    desktop: aiAnalyticsImg,
    mobile: aiAnalyticsImg,
    alt: "Dual-monitor digital analytics and performance dashboard workstation",
    eyebrow: "SEO &",
    line1: "Digital",
    line2: "Marketing",
  },
];

function HomeClient() {
  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="home" id="home">
      <div className="hero-stage">
        <div className="hero-inner">
          <div className="carousel-container hero-carousel">
            {HERO_SLIDES.map((slide, index) => {
              const HeadingTag = index === 0 ? "h1" : "h2";
              const imageSrc = isMobile ? slide.mobile : slide.desktop;

              return (
                <div
                  key={index}
                  className={`fade-slide fade-slide-${index} ${
                    current === index ? "active" : ""
                  }`}
                >
                  <Image
                    src={imageSrc}
                    alt={slide.alt}
                    fill
                    sizes="100vw"
                    priority={index === 0}
                  />
                  <div className="hero-scrim" aria-hidden="true" />
                  <div className="hero-headline">
                    <span className="hero-eyebrow">{slide.eyebrow}</span>
                    <HeadingTag className="hero-title">
                      <span className="hero-title-line">{slide.line1}</span>
                      <span className="hero-title-line hero-title-accent">
                        {slide.line2}
                      </span>
                    </HeadingTag>
                  </div>
                </div>
              );
            })}

            <div className="hero-controls">
              <div className="dots">
                {HERO_SLIDES.map((_, index) => (
                  <span
                    key={index}
                    className={current === index ? "dot active" : "dot"}
                    onClick={() => setCurrent(index)}
                  >
                    {current === index ? (
                      <span key={current} className="dot-fill" />
                    ) : null}
                  </span>
                ))}
              </div>

              <div className="hero-pager">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={prevSlide}
                >
                  ‹
                </button>
                <span>
                  {current + 1} / {HERO_SLIDES.length}
                </span>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={nextSlide}
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TopInternships />

      <SoftwarePreview />
      <CyberSecurityPreview />
      <InternshipPreview />
      <WorkshopPreview />
    </section>
  );
}

export default HomeClient;
