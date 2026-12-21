"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { HOME_PRODUCT_SLIDES } from "@/data/navigation";
import { waitForGlobal } from "@/lib/legacy";

export default function ProductsCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let instance: { destroy: (d?: boolean, c?: boolean) => void } | null = null;
    const cancel = waitForGlobal(
      (w) => Boolean(w.Swiper && containerRef.current),
      (w) => {
        if (!containerRef.current || !w.Swiper) return;
        instance = new w.Swiper(containerRef.current, {
          slidesPerView: 3,
          speed: 1000,
          loop: true,
          spaceBetween: 30,
          autoplay: false,
          pagination: {
            el: containerRef.current.querySelector(".swiper-pagination"),
            clickable: true,
          },
          breakpoints: {
            1200: { slidesPerView: 3 },
            991: { slidesPerView: 2 },
            767: { slidesPerView: 2 },
            560: { slidesPerView: 2 },
            0: { slidesPerView: 1 },
          },
        });
      }
    );
    return () => {
      cancel();
      instance?.destroy(true, true);
    };
  }, []);

  return (
    <section
      className="team-area team-default-area"
      style={{ backgroundColor: "#f3f3f3" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div
              className="section-title text-center"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <p>CHECK OUR PRODUCTS</p>
              <h2 className="title">
                <span>Our</span> Products
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div
              className="swiper-container team-slider-container"
              data-aos="fade-up"
              data-aos-duration="1300"
              ref={containerRef}
            >
              <div className="swiper-wrapper team-slider">
                {HOME_PRODUCT_SLIDES.map((slide, idx) => (
                  <div className="swiper-slide team-member" key={idx}>
                    <div className="thumb">
                      <img src={slide.image} alt={slide.alt} />
                    </div>
                    <div className="content">
                      <div className="member-info">
                        {slide.href === "#" ? (
                          <a href="#" className="w-100 book-now-btn">
                            {slide.label}
                          </a>
                        ) : (
                          <Link
                            href={slide.href}
                            className="w-100 book-now-btn"
                          >
                            {slide.label}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="swiper-pagination"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
