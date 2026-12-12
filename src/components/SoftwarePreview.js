"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "./SoftwarePreview.css";

import webDevImg from "../assets/services/web-dev.jpg";
import mobileAppImg from "../assets/real/mobile-app.jpg";
import enterpriseSoftwareImg from "../assets/services/enterprise-software.jpg";
import uiuxDesignImg from "../assets/services/uiux-design.jpg";
import cloudSolutionsImg from "../assets/services/cloud-solutions.jpg";

const SERVICES = [
  {
    title: "Web Development",
    tech: "React • Node.js • MongoDB",
    desc: "Modern, scalable and responsive web applications.",
    image: webDevImg,
  },
  {
    title: "App Development",
    tech: "Flutter • React Native • Android",
    desc: "Cross-platform and native mobile applications.",
    image: mobileAppImg,
  },
  {
    title: "Enterprise Software",
    tech: "Java • Spring Boot • .NET",
    desc: "Secure and high-performance business systems.",
    image: enterpriseSoftwareImg,
  },
  {
    title: "UI/UX Design",
    tech: "Figma • Adobe XD",
    desc: "User-centered interface design solutions.",
    image: uiuxDesignImg,
  },
  {
    title: "Cloud Solutions",
    tech: "AWS • Azure • Docker",
    desc: "Reliable and scalable cloud infrastructure.",
    image: cloudSolutionsImg,
  },
];

// Duplicated for seamless Swiper looping with 3 visible slides
const LOOPED_SERVICES = [...SERVICES, ...SERVICES];

function SoftwarePreview() {
  const router = useRouter();
  const swiperRef = useRef(null);

  return (
    <section className="software-preview">
      <div className="vx-container">
        <div className="software-header">
          <h2 className="software-title">
            Software <span>Services</span>
          </h2>
          <p className="software-subtitle">
            Whether you&apos;re building scalable web platforms, launching mobile
            applications, or modernizing enterprise systems, engineering
            excellence powers every digital solution.
          </p>
          <div className="software-header-actions">
            <button
              type="button"
              className="view-all-btn"
              onClick={() => router.push("/software")}
            >
              View All <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <div className="software-carousel-controls">
          <button
            type="button"
            className="carousel-circle-btn"
            aria-label="Previous software service"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            ‹
          </button>
          <button
            type="button"
            className="carousel-circle-btn"
            aria-label="Next software service"
            onClick={() => swiperRef.current?.slideNext()}
          >
            ›
          </button>
        </div>

        <Swiper
          modules={[Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          loop={true}
          centeredSlides={true}
          slidesPerView={3}
          spaceBetween={20}
          speed={950}
          autoplay={{
            delay: 5500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 14,
            },
            769: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
          className="software-swiper"
        >
          {LOOPED_SERVICES.map((service, i) => (
            <SwiperSlide key={`${service.title}-${i}`} className="software-slide">
              <div className="software-card">
                <div className="sw-card-visual">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <div className="software-card-body">
                  <div>
                    <h3>{service.title}</h3>
                    <p className="tech">{service.tech}</p>
                    <p className="desc">{service.desc}</p>
                  </div>

                  <div className="software-card-footer">
                    <a
                      href="https://wa.me/919074450935"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="details-link-underline"
                    >
                      <span>More Details</span>
                      <span className="details-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default SoftwarePreview;
