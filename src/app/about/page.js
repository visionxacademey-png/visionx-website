"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import "./About.css";

import techHqImg from "../../assets/real/tech-hq.jpg";
import teamWorkImg from "../../assets/real/team-work.jpg";
import aiSalesImg from "../../assets/real/ai-sales.jpg";

function AboutPage() {
  const [startCount, setStartCount] = useState(false);
  const sectionRef = useRef(null);

  const [years, setYears] = useState(0);
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);

  useEffect(() => {
    const checkInView = () => {
      if (!sectionRef.current) return false;
      const rect = sectionRef.current.getBoundingClientRect();
      return rect.top <= window.innerHeight * 0.92 && rect.bottom >= 0;
    };

    if (checkInView()) {
      const id = window.requestAnimationFrame(() => setStartCount(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const onScroll = () => {
      if (checkInView()) {
        setStartCount(true);
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!startCount) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const id = window.requestAnimationFrame(() => {
        setYears(3);
        setProjects(2000);
        setClients(260);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const duration = 1450;
    const startTime = performance.now();
    let rafId = null;

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);

      setYears(Math.round(3 * eased));
      setProjects(Math.round(2000 * eased));
      setClients(Math.round(260 * eased));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setYears(3);
        setProjects(2000);
        setClients(260);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [startCount]);

  return (
    <section className="about-page">
      {/* FULL-BLEED BLUE & WHITE HERO */}
      <div className="about-hero-stage">
        <div className="about-hero-top" aria-hidden="true" />
        <div
          className="about-hero-circle about-hero-circle-1"
          aria-hidden="true"
        />
        <div
          className="about-hero-circle about-hero-circle-2"
          aria-hidden="true"
        />
        <div className="about-hero-content">
          <span className="about-hero-pill">VisionX</span>
          <h1>About VisionX</h1>
          <p>Empowering Innovation. Securing the Future.</p>
          <a href="#who-we-are" className="about-hero-cta">
            <span>Who We Are</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      {/* WHO WE ARE */}
      <div className="about-who-band" id="who-we-are">
        <div className="vx-container">
          <div className="about-eyebrow-row">
            <h2 className="about-eyebrow">WHO WE ARE</h2>
          </div>

          <article className="about-who-card">
            <div className="about-who-art">
              <Image
                src={techHqImg}
                alt="VisionX technology headquarters"
                fill
                sizes="(max-width: 960px) 92vw, 480px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="about-who-body">
              <p>
                VisionX is a next-generation technology company specializing in
                <strong> Software Development</strong>,{" "}
                <strong>Cybersecurity</strong>, and innovative digital
                products.
              </p>

              <p>
                With over <strong>3 years of industry excellence</strong>, we
                help startups, enterprises, and institutions transform ideas
                into scalable, secure, and high-performance digital solutions.
              </p>

              <p>
                Our team blends technical expertise with strategic thinking to
                deliver impactful technology that drives real business growth.
              </p>
            </div>
          </article>
        </div>
      </div>

      {/* COUNTERS */}
      <div className="about-stats-band" ref={sectionRef}>
        <div className="vx-container">
          <div className="about-stats-grid">
            <article className="about-stat-card">
              <div className="about-stat-visual">
                <Image
                  src={teamWorkImg}
                  alt="Years of Experience"
                  fill
                  sizes="(max-width: 960px) 92vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="about-stat-body">
                <h3>{years}+</h3>
                <p>Years of Experience</p>
              </div>
            </article>

            <article className="about-stat-card is-elevated">
              <div className="about-stat-visual">
                <Image
                  src={techHqImg}
                  alt="Projects Delivered"
                  fill
                  sizes="(max-width: 960px) 92vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="about-stat-body">
                <h3>{projects}+</h3>
                <p>Projects Delivered</p>
              </div>
            </article>

            <article className="about-stat-card">
              <div className="about-stat-visual">
                <Image
                  src={aiSalesImg}
                  alt="Happy Clients"
                  fill
                  sizes="(max-width: 960px) 92vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="about-stat-body">
                <h3>{clients}+</h3>
                <p>Happy Clients</p>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* RECOGNITION & CERTIFICATIONS */}
      <div className="about-recognition-dark">
        <div className="vx-container">
          <div className="about-rec-header">
            <h2>Recognition &amp; Certifications</h2>
            <p>
              VisionX is officially recognized and certified by prestigious
              government and startup initiatives, validating our commitment to
              quality, innovation, and compliance.
            </p>
          </div>

          <div className="logo-slider">
            <div className="logo-track">
              <div className="logo-item">Kerala Startup Mission</div>
              <div className="logo-item">MSME - Govt of India</div>
              <div className="logo-item">ISO Certified</div>
              <div className="logo-item">Startup India</div>
              <div className="logo-item">Make in India</div>

              <div className="logo-item">Kerala Startup Mission</div>
              <div className="logo-item">MSME - Govt of India</div>
              <div className="logo-item">ISO Certified</div>
              <div className="logo-item">Startup India</div>
              <div className="logo-item">Make in India</div>
            </div>
          </div>
        </div>
      </div>

      {/* VISION & MISSION */}
      <div className="about-vm-band">
        <div className="vx-container">
          <div className="vision-mission">
            <article className="vm-bento-card">
              <div className="vm-art">
                <Image
                  src={techHqImg}
                  alt="Our Vision"
                  fill
                  sizes="(max-width: 640px) 92vw, 240px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="vm-bento-body">
                <span className="vm-pill">VisionX</span>
                <h3>Our Vision</h3>
                <p>
                  To become a globally recognized technology company delivering
                  secure, scalable, and innovative digital solutions that
                  empower businesses and individuals worldwide.
                </p>
              </div>
            </article>

            <article className="vm-bento-card">
              <div className="vm-art">
                <Image
                  src={teamWorkImg}
                  alt="Our Mission"
                  fill
                  sizes="(max-width: 640px) 92vw, 240px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="vm-bento-body">
                <span className="vm-pill">VisionX</span>
                <h3>Our Mission</h3>
                <p>
                  To provide cutting-edge software development, advanced
                  cybersecurity solutions in accordance with real-world demands.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
