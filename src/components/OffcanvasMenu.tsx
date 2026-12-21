"use client";

import Link from "next/link";
import { useState } from "react";

interface OffcanvasMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OffcanvasMenu({ isOpen, onClose }: OffcanvasMenuProps) {
  const [openSub, setOpenSub] = useState<string | null>(null);

  const toggleSub = (key: string) => {
    setOpenSub((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <div
        className="offcanvas-overlay"
        style={{ display: isOpen ? "block" : "none" }}
        onClick={onClose}
      ></div>

      <div
        id="offcanvas-mobile-menu"
        className={`offcanvas offcanvas-mobile-menu${
          isOpen ? " offcanvas-open" : ""
        }`}
      >
        <div className="inner">
          <div className="border-bottom mb-3 pb-3 text-end">
            <button className="offcanvas-close" onClick={onClose}>
              ×
            </button>
          </div>
          <div className="offcanvas-head mb-3">
            <div className="header-top-offcanvas">
              <p>
                <i className="icofont-google-map"></i> <span>ADDRESS:</span> 568
                Elizaberth Str, London, UK
              </p>
            </div>
          </div>
          <nav className="offcanvas-menu">
            <ul>
              <li className={openSub === "home" ? "active" : undefined}>
                <span
                  className="menu-expand"
                  onClick={() => toggleSub("home")}
                ></span>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleSub("home");
                  }}
                >
                  <span className="menu-text">Home</span>
                </a>
                <ul
                  className="offcanvas-submenu"
                  style={{ display: openSub === "home" ? "block" : "none" }}
                >
                  <li>
                    <Link href="/index.php" onClick={onClose}>
                      Home 1
                    </Link>
                  </li>
                </ul>
              </li>
              <li className={openSub === "services" ? "active" : undefined}>
                <span
                  className="menu-expand"
                  onClick={() => toggleSub("services")}
                ></span>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleSub("services");
                  }}
                >
                  <span className="menu-text">Services</span>
                </a>
                <ul
                  className="offcanvas-submenu"
                  style={{
                    display: openSub === "services" ? "block" : "none",
                  }}
                >
                  <li>
                    <a href="#">Service</a>
                  </li>
                  <li>
                    <a href="#">service details</a>
                  </li>
                </ul>
              </li>

              <li className={openSub === "blog" ? "active" : undefined}>
                <span
                  className="menu-expand"
                  onClick={() => toggleSub("blog")}
                ></span>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleSub("blog");
                  }}
                >
                  <span className="menu-text">blog</span>
                </a>
                <ul
                  className="offcanvas-submenu"
                  style={{ display: openSub === "blog" ? "block" : "none" }}
                >
                  <li>
                    <a href="#">Blog list</a>
                  </li>
                  <li>
                    <a href="#">Blog details</a>
                  </li>
                </ul>
              </li>

              <li>
                <a href="#">about</a>
              </li>

              <li>
                <a href="#">Contact Us</a>
              </li>
            </ul>
          </nav>
          <div className="offcanvas-social my-4">
            <ul>
              <li>
                <a href="#">
                  <i className="icofont-twitter"></i>
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="icofont-facebook"></i>
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="icofont-instagram"></i>
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="icofont-rss-feed"></i>
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="icofont-play-alt-1"></i>
                </a>
              </li>
            </ul>
          </div>

          <ul className="media-wrap">
            {/* media-list start */}
            <li className="media media-list">
              <span className="media-icon">
                <i className="icofont-clock-time"></i>
              </span>
              <div className="media-content">
                <span className="media-sub-heading">working hours</span>
                <span className="media-heading">MON - FRI: 9.00 - 21.00</span>
              </div>
            </li>
            {/* media-list end */}

            {/* media-list start */}
            <li className="media media-list">
              <span className="media-icon">
                <i className="icofont-ui-call"></i>
              </span>
              <div className="media-content">
                <span className="media-sub-heading">hotline 24/7</span>
                <a className="media-heading" href="tel:+0962-58-58-258">
                  +0962-58-58-258
                </a>
              </div>
            </li>
            {/* media-list end */}

            {/* media-list start */}
            <li className="media media-list">
              <span className="media-icon">
                <i className="icofont-envelope"></i>
              </span>
              <div className="media-content">
                <span className="media-sub-heading">email us</span>
                <a className="media-heading" href="mailto:info@aquakingro.com">
                  info@aquakingro.com
                </a>
              </div>
            </li>
            {/* media-list end */}
          </ul>
        </div>
      </div>
    </>
  );
}
