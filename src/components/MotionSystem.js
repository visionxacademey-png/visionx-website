"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import "./MotionSystem.css";

const REVEAL_CONFIG = [
  {
    selector:
      ".software-header, .cyber-header, .internship-header, .new-works-header, .about-eyebrow-row, .about-rec-header, .contact-info-header, .svc-research-header, .svc-thought-header, .footer-top-strip",
    anim: "blur-up",
    staggerStep: 0,
  },
  {
    selector: ".ws-left, .svc-overview-text, .contact-info-stack, .about-who-art, .svc-mint-visual",
    anim: "slide-left",
    staggerStep: 55,
  },
  {
    selector: ".ws-right, .svc-hex-wrap, .contact-form-card, .about-who-body, .svc-capability-stack",
    anim: "slide-right",
    staggerStep: 55,
  },
  {
    selector:
      ".bw-card, .cyber-card, .internship-card, .about-stat-card, .vm-bento-card, .stats-box",
    anim: "flip-up",
    staggerStep: 65,
  },
  {
    selector:
      ".about-who-card, .svc-dual-card, .contact-info-card, .contact-socials-box, .contact-field, .contact-submit-btn, .footer-container > div, .footer-bottom",
    anim: "cascade",
    staggerStep: 50,
  },
  {
    selector:
      ".sanctioned-badge, .svc-hero-jump-pills button, .svc-filter-btn, .ws-work-tag, .new-works-pager, .software-carousel-controls, .cyber-carousel-controls, .svc-thought-pager, .software-header-actions, .cyber-header-actions, .view-more-btn, .ws-actions, .bw-footer, .cyber-page-card-footer, .card-footer, .svc-dual-link, .svc-show-more, .footer-socials a",
    anim: "pop",
    staggerStep: 35,
  },
  {
    selector:
      ".ws-visual-card, .about-stat-visual, .vm-art, .cs-page-visual, .works-card-art, .svc-dual-art, .bw-art",
    anim: "lens",
    staggerStep: 45,
  },
  {
    selector: ".about-rec-slider-wrap, .logo-slider",
    anim: "float-in",
    staggerStep: 0,
  },
  {
    selector:
      ".new-works-eyebrow, .software-title, .software-subtitle, .cyber-title, .cyber-subtitle, .internship-header h2, .internship-subtitle, .ws-pill, .ws-title, .ws-desc, .stats-number, .stats-title, .stats-desc, .bw-pill, .bw-body h3, .bw-desc, .cyber-page-card-content .tech, .cyber-page-card-content h3, .cyber-page-card-content .desc, .works-card-top, .works-card-body h3, .works-card-body .desc, .about-eyebrow, .about-who-body p, .about-stat-body h3, .about-stat-body p, .about-rec-header h2, .about-rec-header p, .vm-pill, .vm-bento-body h3, .vm-bento-body p, .svc-breadcrumb, .svc-overview-text h2, .svc-overview-text p, .svc-dual-body h3, .svc-dual-body p, .svc-research-header h2, .svc-research-header p, .svc-thought-header h2, .svc-thought-header p, .contact-eyebrow, .contact-info-header h2, .contact-info-header p, .contact-info-card h3, .contact-info-card p, .contact-socials-box > span, .contact-form-header h3, .contact-form-header p, .footer-strip-grid > span, .footer-brand h3, .footer-brand p, .footer-mobile-heading, .footer-nav-list li, .footer-item, .footer-bottom p",
    anim: "text-rise",
    staggerStep: 45,
  },
];

const SECTION_DECK_SELECTOR =
  ".new-works-section, .software-preview, .cyber-preview";

const SPOTLIGHT_SELECTOR =
  ".bw-card, .cyber-page-card-content, .internship-card, .about-stat-body, .vm-bento-card, .about-who-card, .svc-dual-card, .svc-stack-card, .svc-thought-card, .contact-info-card, .contact-form-card, .sanctioned-badge, .nw-card, .software-card-body, .cyber-card-body, .ws-visual-card, .stats-box";

const TILT_SELECTOR =
  ".bw-card, .internship-card, .vm-bento-card, .about-who-card, .svc-dual-card, .svc-thought-card, .contact-info-card, .contact-form-card, .ws-visual-card, .svc-mint-visual, .cyber-card, .about-stat-card, .stats-box";

const ORB_RADIUS = 19;
const ORB_CIRCUMFERENCE = 2 * Math.PI * ORB_RADIUS;

export default function MotionSystem() {
  const pathname = usePathname();
  const beamRef = useRef(null);
  const orbProgressRef = useRef(null);
  const pendingRevealRef = useRef(new Set());
  const pendingDeckRef = useRef(new Set());
  const [showOrb, setShowOrb] = useState(false);

  // Zero-rerender 60-120fps scroll progress + direct SVG ring update
  useEffect(() => {
    let rafId = null;
    let lastVisible = false;

    const updateScroll = () => {
      rafId = null;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));

      if (beamRef.current) {
        beamRef.current.style.transform = `scale3d(${progress}, 1, 1)`;
      }

      if (orbProgressRef.current) {
        orbProgressRef.current.style.strokeDashoffset = `${
          ORB_CIRCUMFERENCE * (1 - progress)
        }`;
      }

      const nextVisible = scrollTop > 260;
      if (nextVisible !== lastVisible) {
        lastVisible = nextVisible;
        setShowOrb(nextVisible);
      }

      // Fast O(pending) fallback without querying DOM
      if (
        pendingRevealRef.current.size > 0 ||
        pendingDeckRef.current.size > 0
      ) {
        const vh = window.innerHeight;
        pendingRevealRef.current.forEach((el) => {
          if (el.getBoundingClientRect().top <= vh * 0.99) {
            el.setAttribute("data-vx-state", "visible");
            pendingRevealRef.current.delete(el);
          }
        });
        pendingDeckRef.current.forEach((sec) => {
          if (sec.getBoundingClientRect().top <= vh * 0.99) {
            sec.setAttribute("data-vx-deck", "visible");
            pendingDeckRef.current.delete(sec);
          }
        });
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Per-container choreographed reveals + horizontal deck triggers + stat counters
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const pendingReveals = pendingRevealRef.current;
    const pendingDecks = pendingDeckRef.current;
    pendingReveals.clear();
    pendingDecks.clear();

    let mainObserver = null;

    const setupTimeout = window.setTimeout(() => {
      document.querySelectorAll(SPOTLIGHT_SELECTOR).forEach((el) => {
        el.setAttribute("data-vx-spotlight", "true");
      });

      document.querySelectorAll(TILT_SELECTOR).forEach((el) => {
        el.setAttribute("data-vx-tilt", "true");
      });

      if (prefersReduced) {
        REVEAL_CONFIG.forEach(({ selector, anim }) => {
          document.querySelectorAll(selector).forEach((el) => {
            el.setAttribute("data-vx-anim", anim);
            el.setAttribute("data-vx-state", "visible");
          });
        });
        document.querySelectorAll(SECTION_DECK_SELECTOR).forEach((sec) => {
          sec.setAttribute("data-vx-deck", "visible");
        });
        return;
      }

      const vh = window.innerHeight;

      REVEAL_CONFIG.forEach(({ selector, anim, staggerStep }) => {
        const nodes = document.querySelectorAll(selector);
        nodes.forEach((el, idx) => {
          el.setAttribute("data-vx-anim", anim);
          if (staggerStep > 0) {
            const parent = el.parentElement;
            let siblingIndex = idx;
            if (parent) {
              const siblings = Array.from(parent.children).filter((child) =>
                child.matches(selector)
              );
              const foundIdx = siblings.indexOf(el);
              if (foundIdx !== -1) siblingIndex = foundIdx;
            }
            el.style.setProperty(
              "--vx-delay",
              `${Math.min(siblingIndex, 5) * staggerStep}ms`
            );
          }

          const rect = el.getBoundingClientRect();
          if (rect.top < vh * 0.94 && rect.bottom > 0) {
            el.setAttribute("data-vx-state", "visible");
          } else {
            el.setAttribute("data-vx-state", "pending");
            pendingReveals.add(el);
          }
        });
      });

      document.querySelectorAll(SECTION_DECK_SELECTOR).forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < vh * 0.94 && rect.bottom > 0) {
          sec.setAttribute("data-vx-deck", "visible");
        } else {
          sec.setAttribute("data-vx-deck", "pending");
          pendingDecks.add(sec);
        }
      });

      mainObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = entry.target;
            if (target.hasAttribute("data-vx-deck")) {
              target.setAttribute("data-vx-deck", "visible");
              pendingDecks.delete(target);
            } else {
              target.setAttribute("data-vx-state", "visible");
              pendingReveals.delete(target);
            }
            mainObserver?.unobserve(target);
          });
        },
        {
          threshold: 0.04,
          rootMargin: "0px 0px -24px 0px",
        }
      );

      pendingReveals.forEach((el) => mainObserver.observe(el));
      pendingDecks.forEach((sec) => mainObserver.observe(sec));
    }, 24);

    return () => {
      window.clearTimeout(setupTimeout);
      mainObserver?.disconnect();
      pendingReveals.clear();
      pendingDecks.clear();
    };
  }, [pathname]);

  // Buttery interpolated (lerped) 3D tilt & pointer spotlight (stops RAF when idle)
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = null;
    let activeCard = null;
    let targetRx = 0;
    let targetRy = 0;
    let targetTy = 0;
    let curRx = 0;
    let curRy = 0;
    let curTy = 0;

    const resetTilt = (card) => {
      if (!card) return;
      card.style.setProperty("--vx-rx", "0deg");
      card.style.setProperty("--vx-ry", "0deg");
      card.style.setProperty("--vx-ty", "0px");
    };

    const stepTilt = () => {
      rafId = null;
      if (!activeCard) return;

      curRx += (targetRx - curRx) * 0.16;
      curRy += (targetRy - curRy) * 0.16;
      curTy += (targetTy - curTy) * 0.16;

      activeCard.style.setProperty("--vx-rx", `${curRx.toFixed(2)}deg`);
      activeCard.style.setProperty("--vx-ry", `${curRy.toFixed(2)}deg`);
      activeCard.style.setProperty("--vx-ty", `${curTy.toFixed(2)}px`);

      if (
        Math.abs(targetRx - curRx) > 0.03 ||
        Math.abs(targetRy - curRy) > 0.03 ||
        Math.abs(targetTy - curTy) > 0.05
      ) {
        rafId = window.requestAnimationFrame(stepTilt);
      } else {
        activeCard.style.setProperty("--vx-rx", `${targetRx.toFixed(2)}deg`);
        activeCard.style.setProperty("--vx-ry", `${targetRy.toFixed(2)}deg`);
        activeCard.style.setProperty("--vx-ty", `${targetTy.toFixed(2)}px`);
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(stepTilt);
      }
    };

    const onPointerMove = (e) => {
      if (!(e.target instanceof Element)) return;

      const spotlightCard = e.target.closest('[data-vx-spotlight="true"]');
      if (spotlightCard) {
        const rect = spotlightCard.getBoundingClientRect();
        if (rect.width && rect.height) {
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          spotlightCard.style.setProperty("--vx-mx", `${x.toFixed(1)}%`);
          spotlightCard.style.setProperty("--vx-my", `${y.toFixed(1)}%`);
        }
      }

      const tiltCard = e.target.closest('[data-vx-tilt="true"]');
      if (activeCard && activeCard !== tiltCard) {
        resetTilt(activeCard);
        curRx = 0;
        curRy = 0;
        curTy = 0;
      }

      if (tiltCard) {
        activeCard = tiltCard;
        const rect = tiltCard.getBoundingClientRect();
        if (rect.width && rect.height) {
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          targetRx = -py * 4.2;
          targetRy = px * 4.2;
          targetTy = -5;
          ensureLoop();
        }
      } else {
        activeCard = null;
        targetRx = 0;
        targetRy = 0;
        targetTy = 0;
      }
    };

    const onPointerLeave = () => {
      if (activeCard) {
        resetTilt(activeCard);
        activeCard = null;
      }
      targetRx = 0;
      targetRy = 0;
      targetTy = 0;
      curRx = 0;
      curRy = 0;
      curTy = 0;
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      resetTilt(activeCard);
    };
  }, []);

  return (
    <>
      <div className="vx-scroll-beam-wrap" aria-hidden="true">
        <div className="vx-scroll-beam" ref={beamRef} />
      </div>

      <button
        type="button"
        aria-label="Back to top"
        className={`vx-scroll-orb ${showOrb ? "is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg className="vx-scroll-orb-svg" viewBox="0 0 46 46" aria-hidden="true">
          <circle
            className="vx-scroll-orb-track"
            cx="23"
            cy="23"
            r={ORB_RADIUS}
          />
          <circle
            ref={orbProgressRef}
            className="vx-scroll-orb-progress"
            cx="23"
            cy="23"
            r={ORB_RADIUS}
            strokeDasharray={ORB_CIRCUMFERENCE}
            strokeDashoffset={ORB_CIRCUMFERENCE}
          />
        </svg>
        <span className="vx-scroll-orb-arrow" aria-hidden="true">
          ↑
        </span>
      </button>
    </>
  );
}
