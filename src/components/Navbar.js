"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import "./Navbar.css";

const NAV_ITEMS = [
  { href: "/", label: "Home", index: "01", subtitle: "Overview & Featured Work" },
  { href: "/about", label: "About", index: "02", subtitle: "Story, Mission & Impact" },
  { href: "/software", label: "Services", index: "03", subtitle: "Software, AI & Security" },
  { href: "/workshops", label: "Contact Us", index: "04", subtitle: "Start a Conversation" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onDarkBg, setOnDarkBg] = useState(true);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let rafId = null;
    const darkSelectors =
      ".hero-stage, .cyber-preview, .workshop-preview, .vx-page-hero, .cyber-page, .about-hero-top, .about-recognition-dark, .sw-hero-stage, .cs-hero-stage, .works-hero-stage, .services-hero-stage, .all-services-hero-top, .contact-hero-top";
    const darkSections = Array.from(document.querySelectorAll(darkSelectors));

    const updateNavState = () => {
      rafId = null;
      const currentY = Math.max(0, window.scrollY);
      setScrolled(currentY > 12);

      if (currentY <= 24) {
        setHidden(false);
      } else if (Math.abs(currentY - lastY) > 8) {
        if (currentY < lastY) {
          setHidden(true);
        } else {
          setHidden(false);
        }
      }
      lastY = currentY;

      const probeY = 38;
      let overDark = false;

      for (let i = 0; i < darkSections.length; i += 1) {
        const rect = darkSections[i].getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overDark = true;
          break;
        }
      }

      setOnDarkBg(overDark);
    };

    const scheduleNavUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener("scroll", scheduleNavUpdate, { passive: true });
    window.addEventListener("resize", scheduleNavUpdate, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleNavUpdate);
      window.removeEventListener("resize", scheduleNavUpdate);
    };
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/" || pathname === "/home";
    }
    if (href === "/software") {
      return pathname === "/software" || pathname === "/services";
    }
    if (href === "/workshops") {
      return pathname === "/workshops" || pathname === "/contact";
    }
    return pathname === href;
  };

  return (
    <>
      <nav
        className={`navbar ${scrolled ? "scrolled" : ""} ${
          onDarkBg ? "on-dark" : "on-light"
        } ${menuOpen ? "menu-open" : ""} ${hidden && !menuOpen ? "nav-hidden" : ""}`}
      >
        <div className="nav-left">
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="vx-mobile-menu"
            className={`menu-icon ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-lines" aria-hidden="true">
              <span className="menu-line menu-line-1" />
              <span className="menu-line menu-line-2" />
              <span className="menu-line menu-line-3" />
            </span>
          </button>

          <Link href="/" className="logo" onClick={closeMenu}>
            VISION<span>X</span>
          </Link>
        </div>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={isActive(item.href) ? "active" : ""}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-right" aria-hidden="true" />
      </nav>

      {/* REDESIGNED MOBILE FULL-VIEWPORT EDITORIAL CURTAIN */}
      <aside
        id="vx-mobile-menu"
        className={`vx-mobile-drawer ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="vx-mobile-orbit vx-mobile-orbit-1" aria-hidden="true" />
        <div className="vx-mobile-orbit vx-mobile-orbit-2" aria-hidden="true" />

        <div className="vx-mobile-drawer-inner">
          <div className="vx-mobile-eyebrow">NAVIGATION</div>

          <ul className="vx-mobile-list">
            {NAV_ITEMS.map((item, idx) => {
              const active = isActive(item.href);
              return (
                <li key={item.href} style={{ "--nav-i": idx }}>
                  <Link
                    href={item.href}
                    className={`vx-mobile-link ${active ? "is-active" : ""}`}
                    onClick={closeMenu}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <div className="vx-mobile-link-left">
                      <span className="vx-mobile-num">{item.index}</span>
                      <div>
                        <span className="vx-mobile-label">{item.label}</span>
                        <span className="vx-mobile-sub">{item.subtitle}</span>
                      </div>
                    </div>
                    <span className="vx-mobile-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="vx-mobile-footer">
            <a
              href="https://wa.me/919074450935"
              target="_blank"
              rel="noopener noreferrer"
              className="vx-mobile-cta"
              tabIndex={menuOpen ? 0 : -1}
            >
              <FaWhatsapp aria-hidden="true" />
              <span>Chat on WhatsApp</span>
              <span aria-hidden="true">↗</span>
            </a>

            <div className="vx-mobile-meta">
              <a
                href="mailto:hrvisionx@gmail.com"
                tabIndex={menuOpen ? 0 : -1}
              >
                <MdEmail aria-hidden="true" />
                <span>hrvisionx@gmail.com</span>
              </a>
              <span>
                <MdLocationOn aria-hidden="true" />
                <span>Kozhikode, Kerala</span>
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
