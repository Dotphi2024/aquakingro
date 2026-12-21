"use client";

import { useEffect, useRef } from "react";
import type { ProductImage } from "@/data/products";
import { waitForGlobal } from "@/lib/legacy";

interface ProductGallerySliderProps {
  images: ProductImage[];
}

export default function ProductGallerySlider({
  images,
}: ProductGallerySliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let instance: { destroy: (d?: boolean, c?: boolean) => void } | null = null;
    const cancel = waitForGlobal(
      (w) => Boolean(w.Swiper && containerRef.current),
      (w) => {
        if (!containerRef.current || !w.Swiper) return;
        instance = new w.Swiper(containerRef.current, {
          slidesPerView: 1,
          speed: 1000,
          loop: true,
          spaceBetween: 10,
          autoplay: {
            delay: 2500,
            disableOnInteraction: true,
          },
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
  }, [images]);

  return (
    <div className="swiper-container department-gallery" ref={containerRef}>
      <div className="swiper-wrapper gallery-slider">
        {images.map((img, idx) => (
          <div className="swiper-slide" key={img.src + idx}>
            <img src={img.src} alt={img.alt} />
          </div>
        ))}
      </div>
      <div className="swiper-button-prev">
        <i className="icofont-rounded-left"></i>
      </div>
      <div className="swiper-button-next">
        <i className="icofont-rounded-right"></i>
      </div>
    </div>
  );
}
