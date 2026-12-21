import Link from "next/link";
import { FOOTER_QUICK_LINKS } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="footer-area">
      <div className="container">
        <div className="row">
          <div className="col-sm-6 col-md-5 col-lg-4 col-xl-4">
            <div className="widget-item">
              <div className="about-widget">
                <Link className="footer-logo" href="/index.php">
                  <img src="/assets/img/logo.svg" alt="Logo" />
                </Link>
                <p className="mb-0">
                  We think access to clean and pure drinking water is
                  fundamental right of people
                </p>
                <ul className="widget-contact-info">
                  <li className="info-address">
                    <i className="icofont-location-pin"></i>Shop no 2, 1st bus
                    stop, Balwant Nagar, Ashoknagar, Satpur Colony, Nashik,
                    Maharashtra 422012
                  </li>
                  <li className="info-mail">
                    <i className="icofont-email"></i>
                    <a href="mailto://info@aquakingro.com">
                      info@aquakingro.com
                    </a>
                  </li>
                  <li className="info-phone">
                    <i className="icofont-ui-call"></i>
                    <a href="tel:091755 86162">91755 86162</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-md-6 offset-md-1 col-lg-3 offset-lg-0 col-xl-4 d-lg-none d-xl-block">
            <div className="widget-item d-inline-block">
              <h4 className="widget-title line-bottom">Quick Links</h4>
              <div className="widget-tags">
                <ul>
                  {FOOTER_QUICK_LINKS.map((item, idx) => (
                    <li key={`${item.href}-${idx}`}>
                      <Link href={item.href}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-md-5 col-lg-4 col-xl-4">
            <div className="widget-item">
              <h4 className="widget-title line-bottom">location</h4>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.455477368755!2d73.71542161491554!3d19.989389486570417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddedec14f99d2d%3A0x1e44b51b88d665b9!2sAqua%20king%20Ro%20Technology!5e0!3m2!1sen!2sin!4v1674993765285!5m2!1sen!2sin"
                width="100%"
                height="280px"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aqua king Ro Technology location map"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="row text-center">
            <div className="col-sm-12">
              <div className="widget-copyright">
                <div>
                  <strong style={{ color: "var(--primary)" }}>
                    © Aqua king Ro Technology 2023. All right Reserved. Made
                    with ❤️ Crafted by{" "}
                  </strong>
                  <a style={{ color: "#555555" }} href="https://www.dotphi.com/">
                    <img
                      src="/assets/img/dotphi.png"
                      width={100}
                      alt="Dotphi"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
