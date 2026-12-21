import CtaDivider from "@/components/CtaDivider";
import PageBanner from "@/components/PageBanner";

export default function AboutPage() {
  return (
    <main className="main-content site-wrapper-reveal">
      <PageBanner title="About Us" breadcrumbCurrent="About Us" />

      <section className="about-area pt-5-rem">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h2 className="title">
                  <span>Who We </span>Are{" "}
                </h2>
              </div>
              <div className="service-list-content">
                <p className="text-block">
                  AQUA KING RO TECHNOLOGY Water Purifier is an ISO 9001:2015
                  Certified Appliances Company indian Home headquartered in
                  Nashik, india we deliver top notch Products like water
                  Purifiers, water heaters, Solar Panels and various other home
                  and kitchen appliances. AQUA KING is one of the leading home
                  appliances brands in India
                </p>
                <p className="text-block">
                  <strong style={{ color: "var(--primary)" }}>AQUAKING</strong>,
                  We think access to clean and pure drinking water is
                  fundamental right of people. Our unique and leading water
                  purifier systems are testimony to this. Aqua King water
                  purifiers remove excess salts, suspended particles and
                  microbes from water, and retain its essential vitamins and
                  minerals needed for a healthy body. We aspire to shed the
                  notion of water purifiers being luxury and premium household
                  item, knowing that water related diseases are primary cause
                  for 80 percent of all illness in developing countries. Our
                  advanced technology uses combination of UF, UV, RO, TDS
                  controls and Alkaline methodologies to treat and make water
                  pure, clean and safe for consumption.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mt-5 mb-5">
        <div className="section-title">
          <h2 className="title">
            <span>Team</span>
          </h2>
        </div>
        <div className="row">
          <div className="col-md-2"></div>
          <div className="col-md-4">
            <img
              src="/assets/img/director.jpg"
              className="img-fluid"
              alt="Gorakh Sonawane (Director)"
            />
            <p className="director-n">Gorakh Sonawane (Director)</p>
          </div>
          <div className="col-md-4">
            <img
              src="/assets/img/IMG-20201230-WA0051.jpg"
              className="img-fluid"
              alt="Mahesh Mali"
            />
            <p className="director-n">Mahesh Mali</p>
          </div>
          <div className="col-md-2"></div>
        </div>
      </section>

      <section className="about-area ">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <p style={{ color: "var(--primary)" }} className="text-pra">
                We think access to clean and pure drinking water is fundamental
                right of people
              </p>
              <div className="section-title pt-2">
                <h2 className="title">
                  <span>Our </span>Certification
                </h2>
              </div>
              <div className="office-center-content pt-3">
                <div className="row">
                  <div className="col-md-4">
                    <div className="gallery-item mb-30">
                      <div className="thumb">
                        <a
                          className="lightbox-image"
                          data-fancybox="gallery"
                          href="/assets/img/photos/cert1.jpg"
                        >
                          <img src="/assets/img/photos/cert1.jpg" alt="Image" />
                        </a>
                        <div className="overlay">
                          <i className="icofont-plus"></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="gallery-item mb-30">
                      <div className="thumb">
                        <a
                          className="lightbox-image"
                          data-fancybox="gallery"
                          href="/assets/img/photos/cert3.jpg"
                        >
                          <img src="/assets/img/photos/cert3.jpg" alt="Image" />
                        </a>
                        <div className="overlay">
                          <i className="icofont-plus"></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="gallery-item mb-30">
                      <div className="thumb">
                        <a
                          className="lightbox-image"
                          data-fancybox="gallery"
                          href="/assets/img/photos/cert2.jpg"
                        >
                          <img src="/assets/img/photos/cert2.jpg" alt="Image" />
                        </a>
                        <div className="overlay">
                          <i className="icofont-plus"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaDivider />
    </main>
  );
}
