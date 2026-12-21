"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  COMMERCIAL_SERIES_LINKS,
  DIAMOND_SERIES_LINKS,
  GOLD_SERIES_LINKS,
} from "@/data/navigation";
import OffcanvasMenu from "./OffcanvasMenu";

function MegaMenu() {
  return (
    <ul className="sub-menu mega">
      <div className="row">
        <div className="col-lg-4">
          <h4 style={{ color: "var(--primary)" }}>Gold Series</h4>
          <hr style={{ color: "var(--primary)" }} />
          {GOLD_SERIES_LINKS.map((item) => (
            <li key={item.href}>
              <Link className="sub-menu-link" href={item.href}>
                <i className="bi bi-caret-right-fill"></i> {item.label}
              </Link>
            </li>
          ))}
        </div>

        <div className="col-lg-4">
          <h4 style={{ color: "var(--primary)" }}>Diamond Series</h4>
          <hr style={{ color: "var(--primary)" }} />
          {DIAMOND_SERIES_LINKS.map((item) => (
            <li key={item.href}>
              <Link className="sub-menu-link" href={item.href}>
                <i className="bi bi-caret-right-fill"></i> {item.label}
              </Link>
            </li>
          ))}
        </div>

        <div className="col-lg-4">
          <h4 style={{ color: "var(--primary)" }}>Comercial Series</h4>
          <hr style={{ color: "var(--primary)" }} />
          {COMMERCIAL_SERIES_LINKS.map((item) => (
            <li key={item.href}>
              <Link className="sub-menu-link" href={item.href}>
                <i className="bi bi-caret-right-fill"></i> {item.label}
              </Link>
            </li>
          ))}
        </div>
      </div>
    </ul>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [isSticky, setIsSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsSticky(window.scrollY >= 150);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("offcanvas-open");
    } else {
      document.body.classList.remove("offcanvas-open");
    }
    return () => {
      document.body.classList.remove("offcanvas-open");
    };
  }, [menuOpen]);

  const isHome = pathname === "/" || pathname === "/index.php";
  const isGallery = pathname === "/gallery" || pathname === "/gallery.php";
  const isAbout = pathname === "/about" || pathname === "/about.php";
  const isContact = pathname === "/contact" || pathname === "/contact.php";
  const isProduct = !isHome && !isGallery && !isAbout && !isContact && pathname !== "/enquiry" && pathname !== "/enquiry.php";

  const renderMenuItems = () => (
    <ul className="main-menu">
      <li className={isHome ? "active" : undefined}>
        <Link className="main-menu-link" href="/index.php">
          Home
        </Link>
      </li>

      <li className={isProduct ? "active" : undefined}>
        <a
          className="main-menu-link"
          href="#"
          onClick={(e) => e.preventDefault()}
        >
          Products
        </a>
        <MegaMenu />
      </li>

      <li className={isGallery ? "active" : undefined}>
        <Link className="main-menu-link" href="/gallery.php">
          Gallery
        </Link>
      </li>

      <li className={isAbout ? "active" : undefined}>
        <Link className="main-menu-link" href="/about.php">
          About Us
        </Link>
      </li>

      <li className={isContact ? "active" : undefined}>
        <Link className="main-menu-link" href="/contact.php">
          Contact
        </Link>
      </li>
    </ul>
  );

  return (
    <>
      <header className="header">
        {/* header-top start */}
        <div className="header-top d-none d-lg-block">
          <div className="container">
            <div className="row row-cols-2">
              <div className="col">
                <p>
                  <i className="icofont-google-map"></i>{" "}
                  <span>ADDRESS:</span> Satpur Colony, Nashik - 422012,
                  Maharashtra
                </p>
              </div>
              <div className="col">
                <ul className="social-links text-end">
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
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* header-top end */}

        {/* header-middle start */}
        <div className={`header-middle mobile-sticky${isSticky ? " sticky" : ""}`}>
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="header-middle-content">
                  <Link href="/">
                    <div className="header-logo">
                      <img
                        className="sticky-img"
                        src={
                          isSticky
                            ? "/assets/img/logo-dark.svg"
                            : "/assets/img/logo.svg"
                        }
                        alt="Logo"
                      />
                    </div>
                  </Link>
                  <ul className="media-wrap d-none d-lg-flex">
                    {/* media-list start */}
                    <li className="media media-list">
                      <span className="media-icon">
                        <i className="icofont-clock-time"></i>
                      </span>
                      <div className="media-content">
                        <span className="media-sub-heading">working hours</span>
                        <span className="media-heading">
                          MON - FRI: 9.00 - 21.00
                        </span>
                      </div>
                    </li>
                    {/* media-list end */}

                    {/* media-list start */}
                    <li className="media media-list">
                      <span className="media-icon">
                        <i className="icofont-ui-call"></i>
                      </span>
                      <div className="media-content">
                        <span className="media-sub-heading">call US</span>
                        <a className="media-heading" href="tel:+091755 86162">
                          +91 917-558-6162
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
                        <a
                          style={{ textTransform: "inherit" }}
                          className="media-heading"
                          href="mailto:info@aquakingro.com"
                        >
                          info@aquakingro.com
                        </a>
                      </div>
                    </li>
                    {/* media-list end */}
                  </ul>
                  <a
                    href="#"
                    className="book-now-btn d-none d-sm-inline-block d-lg-none"
                  >
                    book an appointment
                  </a>
                  <div className="mobile-menu-toggle d-lg-none">
                    <a
                      href="#offcanvas-mobile-menu"
                      className={`offcanvas-toggle${menuOpen ? " close" : ""}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setMenuOpen((prev) => !prev);
                      }}
                    >
                      <svg viewBox="0 0 800 600">
                        <path
                          d="M300,220 C300,220 520,220 540,220 C740,220 640,540 520,420 C440,340 300,200 300,200"
                          id="top"
                        ></path>
                        <path d="M300,320 L540,320" id="middle"></path>
                        <path
                          d="M300,210 C300,210 520,210 540,210 C740,210 640,530 520,410 C440,330 300,190 300,190"
                          id="bottom"
                          transform="translate(480, 320) scale(1, -1) translate(-480, -318)"
                        ></path>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* header-middle end */}

        {/* header-bottom start */}
        <div className="header-bottom d-none d-lg-block">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="d-flex flex-wrap align-items-center justify-content-between">
                  {renderMenuItems()}
                  <Link href="/enquiry.php" className="book-now-btn">
                    Get A Free Qoute
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* header-bottom end */}

        {/* header-bottom sticky start */}
        <div
          className={`header-bottom sticky-header d-none d-lg-block${
            isSticky ? " sticky" : ""
          }`}
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="d-flex flex-wrap align-items-center justify-content-between">
                  {renderMenuItems()}
                  <Link href="/enquiry.php" className="book-now-btn">
                    Get A Free Qoute
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* header-bottom end */}
      </header>

      <OffcanvasMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
