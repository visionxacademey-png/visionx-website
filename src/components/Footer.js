import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import "./Footer.css";

import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";
import logo4 from "../assets/logo4.png";
import logo5 from "../assets/logo5.png";

function Footer() {
  return (
    <footer className="footer">
      {/* Top Category Strip */}
      <div className="footer-top-strip">
        <div className="vx-container">
          <div className="footer-strip-grid">
            <span className="footer-col-title">VisionX</span>
            <span className="footer-col-title">Company</span>
            <span className="footer-col-title">Sanctioned By</span>
            <span className="footer-col-title">Contact</span>
          </div>
        </div>
      </div>

      {/* Main Directory Row */}
      <div className="vx-container">
        <div className="footer-container">
          {/* Brand */}
          <div className="footer-brand">
            <h3>
              VISION<span>X</span>
            </h3>
            <p>
              Empowering innovation through Software Development, Cybersecurity
              solutions and Professional Deployment.
            </p>
          </div>

          {/* Company Links */}
          <div className="footer-links-col">
            <h4 className="footer-mobile-heading">Company</h4>
            <ul className="footer-nav-list">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/software">Services</Link>
              </li>
              <li>
                <Link href="/cybersecurity">Cybersecurity</Link>
              </li>
              <li>
                <Link href="/internship">Our Works</Link>
              </li>
              <li>
                <Link href="/workshops">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* SANCTIONED BY SECTION */}
          <div className="footer-sanctioned">
            <h4 className="footer-mobile-heading">Sanctioned By</h4>
            <div className="sanctioned-logos">
              {[logo1, logo2, logo3, logo4, logo5].map((logo, idx) => (
                <div className="sanctioned-badge" key={idx}>
                  <Image
                    src={logo}
                    alt={`Logo ${idx + 1}`}
                    height={32}
                    style={{ width: "auto" }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h4 className="footer-mobile-heading">Contact</h4>
            <div className="footer-item">
              <MdEmail className="footer-icon" />
              <a href="mailto:hrvisionx@gmail.com" className="footer-email-link">
                hrvisionx@gmail.com
              </a>
            </div>

            <div className="footer-item">
              <MdLocationOn className="footer-icon" />
              <span>
                Neeloth Plaza, Wayanad Rd, East Nadakkave, Kozhikode, Kerala
                673001
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Social Bar */}
      <div className="footer-bottom-wrap">
        <div className="vx-container">
          <div className="footer-bottom">
            <div className="footer-location-pill">
              <MdLocationOn aria-hidden="true" />
              <span>Kozhikode, India</span>
            </div>

            <div className="social-icons" aria-label="Follow Us">
              <a
                href="https://www.instagram.com/_vision_.x?igsh=MXR1bDA5bmthcGd4eA%3D%3D"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.linkedin.com/company/visionx-digital-solutions/"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://wa.me/919074450935"
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
              </a>
            </div>

            <span className="footer-copyright">
              © 2026 VisionX. All Rights Reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
