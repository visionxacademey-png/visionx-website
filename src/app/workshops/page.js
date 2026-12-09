"use client";

import React, { useState } from "react";
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
import "./Workshops.css";

function ContactUsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Software Engineering");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const text = encodeURIComponent(
      `Hello VisionX,\nName: ${name}\nEmail: ${email}\nInterest: ${topic}\nMessage: ${message}`
    );
    window.open(`https://wa.me/919074450935?text=${text}`, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section className="contact-page">
      {/* FULL-BLEED BLUE & WHITE HERO */}
      <div className="contact-hero-stage">
        <div className="contact-hero-top" aria-hidden="true" />
        <div className="contact-hero-circle contact-hero-circle-1" aria-hidden="true" />
        <div className="contact-hero-circle contact-hero-circle-2" aria-hidden="true" />

        <div className="contact-hero-content">
          <span className="contact-hero-pill">VisionX</span>
          <h1>Contact Us</h1>
          <p>
            Connect with our software engineering, cybersecurity, and AI
            solutions team to discuss your next project or collaboration.
          </p>
          <a href="#contact-workspace" className="contact-hero-cta">
            <span>Send a Message</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      {/* CONTACT DETAILS + INTERACTIVE FORM */}
      <div className="contact-body-section" id="contact-workspace">
        <div className="vx-container">
          <div className="contact-grid">
            {/* LEFT DIRECT CHANNELS */}
            <div className="contact-info-stack">
              <div className="contact-info-header">
                <span className="contact-eyebrow">GET IN TOUCH</span>
                <h2>Let&apos;s build something impactful together</h2>
                <p>
                  Reach out directly via email, WhatsApp, or visit our Kozhikode
                  office.
                </p>
              </div>

              <div className="contact-cards">
                <a
                  href="mailto:hrvisionx@gmail.com"
                  className="contact-info-card"
                >
                  <div className="contact-icon-wrap">
                    <MdEmail />
                  </div>
                  <div>
                    <h3>Email</h3>
                    <p>hrvisionx@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/919074450935"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-card"
                >
                  <div className="contact-icon-wrap">
                    <MdPhone />
                  </div>
                  <div>
                    <h3>Phone / WhatsApp</h3>
                    <p>+91 90744 50935</p>
                  </div>
                </a>

                <div className="contact-info-card">
                  <div className="contact-icon-wrap">
                    <MdLocationOn />
                  </div>
                  <div>
                    <h3>Office Address</h3>
                    <p>
                      Neeloth Plaza, Wayanad Rd, East Nadakkave, Kozhikode,
                      Kerala 673001
                    </p>
                  </div>
                </div>
              </div>

              <div className="contact-socials-box">
                <span>Follow Us</span>
                <div className="contact-social-row">
                  <a
                    href="https://www.instagram.com/_vision_.x?igsh=MXR1bDA5bmthcGd4eA%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/visionx-digital-solutions/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn />
                  </a>
                  <a
                    href="https://wa.me/919074450935"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                  >
                    <FaWhatsapp />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT INTERACTIVE MESSAGE FORM */}
            <div className="contact-form-card">
              <h3>Send us a message</h3>
              <p className="contact-form-sub">
                Fill out your project details and our team will get right back
                to you.
              </p>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-row">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-row">
                  <label htmlFor="contact-topic">Service Interest</label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    <option value="Software Engineering">
                      Software Engineering
                    </option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="AI Agents">AI Agents</option>
                    <option value="Workshops & Careers">
                      Workshops &amp; Careers
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div className="form-row">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell us about your project or inquiry..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="contact-submit-btn">
                  <span>Send via WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </button>

                {submitted && (
                  <div className="contact-success-note" role="status">
                    WhatsApp chat opened with your inquiry. You can also email{" "}
                    <a href="mailto:hrvisionx@gmail.com">hrvisionx@gmail.com</a>
                    .
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactUsPage;
