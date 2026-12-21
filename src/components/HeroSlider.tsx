"use client";

import { useEffect, useRef } from "react";
import { HERO_SLIDES } from "@/data/navigation";
import { waitForGlobal } from "@/lib/legacy";

export default function HeroSlider() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let instance: { destroy: (d?: boolean, c?: boolean) => void } | null = null;
    const cancel = waitForGlobal(
      (w) => Boolean(w.Swiper && containerRef.current),
      (w) => {
        if (!containerRef.current || !w.Swiper) return;
        instance = new w.Swiper(containerRef.current, {
          slidesPerView: 1,
          speed: 600,
          loop: true,
          spaceBetween: 0,
          autoplay: false,
          navigation: {
            nextEl: containerRef.current.querySelector(".swiper-button-next"),
            prevEl: containerRef.current.querySelector(".swiper-button-prev"),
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
    <section className="hero-slider">
      <div className="swiper-container" ref={containerRef}>
        <div className="swiper-wrapper">
          {HERO_SLIDES.map((bgImg, idx) => (
            <div
              key={bgImg + idx}
              className="swiper-slide"
              style={{ backgroundImage: `url(${bgImg})` }}
            >
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <div className="slider-content"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="swiper-button-prev">
          <i className="icofont-arrow-left"></i>
        </div>
        <div className="swiper-button-next">
          <i className="icofont-arrow-right"></i>
        </div>
      </div>
    </section>
  );
}
