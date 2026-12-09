"use client";

import React from "react";
import Image from "next/image";
import "./WorkshopPreview.css";
import teamWorkImg from "../assets/real/team-work.jpg";

function WorkshopPreview() {
  return (
    <section className="workshop-preview">
      <div className="vx-container">
        <div className="ws-split">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="ws-left">
            <span className="ws-pill">Careers</span>
            <h2 className="ws-title">Work With Us</h2>
            <p className="ws-desc">
              The next-generation software, cybersecurity, and AI-first partner,
              we stand at the forefront of digital innovation. Join our team to
              build scalable, secure solutions that shape the future.
            </p>

            <div className="ws-actions">
              <a
                href="https://wa.me/919074450935"
                target="_blank"
                rel="noopener noreferrer"
                className="ws-cta-btn"
              >
                <span>Join Our Team</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* RIGHT ROUNDED FEATURE PHOTO */}
          <div className="ws-right">
            <div className="ws-visual-card">
              <Image
                src={teamWorkImg}
                alt="VisionX engineering team collaborating"
                fill
                sizes="(max-width: 960px) 92vw, 48vw"
                style={{ objectFit: "cover" }}
              />
              <div className="ws-visual-overlay" />
              <div className="ws-work-badge-row">
                <span className="ws-work-tag">Software Engineering</span>
                <span className="ws-work-tag">Cybersecurity</span>
                <span className="ws-work-tag">AI &amp; Cloud</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkshopPreview;
