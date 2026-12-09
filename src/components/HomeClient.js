"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import "./Home.css";
import TopInternships from "./TopInternships";
import SoftwarePreview from "./SoftwarePreview";
import CyberSecurityPreview from "./CyberSecurityPreview";
import InternshipPreview from "./InternshipPreview";
import WorkshopPreview from "./WorkshopPreview";

import d1 from "../assets/desktop1.png";
import d2 from "../assets/desktop2.png";
import d3 from "../assets/desktop3.png";

import m1 from "../assets/mobile1.jpg";
import m2 from "../assets/mobile2.jpg";
import m3 from "../assets/mobile3.jpg";

function HomeClient() {
  const desktopSlides = [d1, d2, d3];
  const mobileSlides = [m1, m2, m3];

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

  const slides = isMobile ? mobileSlides : desktopSlides;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="home" id="home">
      <div className="hero-stage">
        <div className="hero-inner">
          <div className="carousel-container hero-carousel">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`fade-slide fade-slide-${index} ${
                  current === index ? "active" : ""
                }`}
              >
                <Image
                  src={slide}
                  alt="poster"
                  fill
                  sizes="100vw"
                  priority={index === 0}
                />
              </div>
            ))}

            <div className="hero-controls">
              <div className="dots">
                {slides.map((_, index) => (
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
                  {current + 1} / {slides.length}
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
