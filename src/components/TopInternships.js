"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import "./TopInternships.css";

import aiSupportImg from "../assets/real/ai-support.jpg";
import mobileAppImg from "../assets/real/mobile-app.jpg";
import cloudSolutionsImg from "../assets/services/cloud-solutions.jpg";
import webDevImg from "../assets/services/web-dev.jpg";
import aiAnalyticsImg from "../assets/real/ai-analytics.jpg";
import enterpriseSoftwareImg from "../assets/services/enterprise-software.jpg";

const AI_AGENT_PRODUCTS = [
  {
    title: "SupportX AI Agent",
    desc: "Autonomous customer support & omnichannel ticket resolution",
    image: aiSupportImg,
  },
  {
    title: "SalesFlow AI Agent",
    desc: "Intelligent lead qualification, outreach & CRM automation",
    image: mobileAppImg,
  },
  {
    title: "SecurOps AI Agent",
    desc: "24/7 threat triage, log correlation & incident response",
    image: cloudSolutionsImg,
  },
  {
    title: "CodePilot AI Agent",
    desc: "Automated code review, testing & DevOps pipeline assistant",
    image: webDevImg,
  },
  {
    title: "DataPulse AI Agent",
    desc: "Real-time enterprise analytics, forecasting & executive insights",
    image: aiAnalyticsImg,
  },
  {
    title: "DocuMind AI Agent",
    desc: "Smart document extraction, compliance checks & workflow routing",
    image: enterpriseSoftwareImg,
  },
];

function TopInternships() {
  const [activeIndex, setActiveIndex] = useState(0);
  const startX = useRef(0);
  const isDragging = useRef(false);

  const total = AI_AGENT_PRODUCTS.length;

  const goPrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => Math.min(total - 1, prev + 1));
  };

  const handleStart = (e) => {
    isDragging.current = true;
    startX.current =
      e.type === "touchstart" ? e.touches[0].clientX : e.clientX;
  };

  const handleEnd = (e) => {
    if (!isDragging.current) return;
    const endX =
      e.type === "touchend" ? e.changedTouches[0].clientX : e.clientX;
    const diff = startX.current - endX;

    if (diff > 45) goNext();
    else if (diff < -45) goPrev();

    isDragging.current = false;
  };

  return (
    <section className="new-works-section" aria-label="New Works">
      <div className="new-works-inner">
        <div className="new-works-header">
          <h2 className="new-works-eyebrow">NEW WORKS</h2>

          <div className="new-works-pager">
            <button
              type="button"
              className="nw-arrow-btn"
              onClick={goPrev}
              disabled={activeIndex === 0}
              aria-label="Previous AI agent product"
            >
              ←
            </button>
            <span className="nw-counter">
              <strong>{activeIndex + 1}</strong> / {total}
            </span>
            <button
              type="button"
              className="nw-arrow-btn"
              onClick={goNext}
              disabled={activeIndex === total - 1}
              aria-label="Next AI agent product"
            >
              →
            </button>
          </div>
        </div>

        <div
          className="new-works-viewport"
          onMouseDown={handleStart}
          onMouseUp={handleEnd}
          onTouchStart={handleStart}
          onTouchEnd={handleEnd}
        >
          <div
            className="new-works-track"
            style={{
              transform: `translateX(calc(-${activeIndex} * (var(--nw-card-width) + var(--nw-gap))))`,
            }}
          >
            {AI_AGENT_PRODUCTS.map((product, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={product.title}
                  className={`nw-card ${isActive ? "is-active" : "is-peek"}`}
                  onClick={() => {
                    if (!isActive) setActiveIndex(index);
                  }}
                >
                  <div className="nw-card-art">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 768px) 86vw, 380px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>

                  <div className="nw-card-content">
                    <div>
                      <h3>{product.title}</h3>
                      <p>{product.desc}</p>
                    </div>

                    <a
                      href="https://wa.me/919074450935"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nw-read-more"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>More Details</span>
                      <span className="nw-read-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TopInternships;
