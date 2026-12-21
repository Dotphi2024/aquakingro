import CtaDivider from "@/components/CtaDivider";
import ElfsightReviews from "@/components/ElfsightReviews";
import HeroSlider from "@/components/HeroSlider";
import ProductsCarousel from "@/components/ProductsCarousel";

export default function HomePage() {
  return (
    <main className="main-content site-wrapper-reveal">
      {/* Start Hero Area Wrapper */}
      <HeroSlider />
      {/* End Hero Area Wrapper */}

      <section className="about-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title ">
                <p>Why Choose AquaKing</p>
                <h2 className="title">
                  <span>Aqua King</span> RO TECHNOLOGY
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

      <section className="static-media">
        <div className="container">
          <div className="row mb-n4">
            <div className="col-lg-4 col-sm-6 mb-4">
              <div className="media">
                <div className="media-body">
                  <h4 className="title">Water Filteration</h4>
                  <p>Water Filteration system</p>
                </div>
                <span className="icon icofont-water-drop"></span>
              </div>
            </div>
            <div className="col-lg-4 col-sm-6 mb-4">
              <div className="media">
                <div className="media-body">
                  <h4 className="title">Pure As Necter</h4>
                  <p>in the form of water</p>
                </div>
                <span className="icon icofont-spinner"></span>
              </div>
            </div>
            <div className="col-lg-4 col-sm-6 mb-4">
              <div className="media">
                <div className="media-body">
                  <h4 className="title">Mineral Water</h4>
                  <p>With double protection</p>
                </div>
                <span className="icon icofont-water-bottle"></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Start Feature Area Wrapper */}
      <section
        className="feature-section"
        style={{ backgroundColor: "#fff" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div
                className="section-title"
                data-aos="fade-up"
                data-aos-duration="1100"
              >
                <p>Benifits of Aquaking</p>
                <h2 className="title">
                  <span>Advantages Of Aquaking</span> RO Technology
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12 col-xl-8">
              <div
                className="row icon-box-style"
                data-aos="fade-up"
                data-aos-duration="1100"
              >
                <div className="col-md-6">
                  <div className="icon-box-item">
                    <div className="icon">
                      <i className="icofont-prescription"></i>
                    </div>
                    <div className="content">
                      <h5 className="title">
                        enhance taste <br /> of water
                      </h5>
                      <p>
                        Infuse your water with fresh fruits like berries or
                        cucumber slices to add a natural sweetness.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="icon-box-item">
                    <div className="icon">
                      <i className="icofont-doctor-alt"></i>
                    </div>
                    <div className="content">
                      <h5 className="title">
                        Remove hardness <br /> of water
                      </h5>
                      <p>
                        Boil the water and let it cool before using it. The
                        minerals will settle at the bottom of the container, and
                        you can pour off the softened water.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="icon-box-item">
                    <div className="icon">
                      <i className="icofont-microscope"></i>
                    </div>
                    <div className="content">
                      <h5 className="title">control water borne diseases</h5>
                      <p>
                        Water filtration can remove impurities and harmful
                        microorganisms from water. There are different types of
                        water filters available, such as activated carbon
                        filters, reverse osmosis filters, and ceramic filters.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="icon-box-item">
                    <div className="icon">
                      <i className="icofont-ambulance-cross"></i>
                    </div>
                    <div className="content">
                      <h5 className="title">
                        Tds control <br /> system
                      </h5>
                      <p>
                        Regularly monitoring TDS levels in water can help
                        identify problems early and prevent damage to plumbing
                        fixtures and appliances. TDS meters can be used to
                        measure TDS levels in water.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="icon-box-item">
                    <div className="icon">
                      <i className="icofont-blood"></i>
                    </div>
                    <div className="content">
                      <h5 className="title">hard water can be processed</h5>
                      <p>
                        Lime softening involves adding lime to hard water to
                        create a chemical reaction that causes the hard minerals
                        to precipitate out of the water. The water is then
                        filtered to remove the precipitated minerals.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="icon-box-item">
                    <div className="icon">
                      <i className="icofont-paralysis-disability"></i>
                    </div>
                    <div className="content">
                      <h5 className="title">Provide hygenic drinking water</h5>
                      <p>
                        Regular testing of drinking water is essential to ensure
                        that it is safe for consumption. Testing should be done
                        at the source, during treatment, and at the point of use
                        to identify any potential issues.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="thumb" data-aos="fade-left" data-aos-duration="1500">
          <img src="/assets/img/photos/about2.png" alt="hope-Image" />
        </div>
      </section>
      {/* End Feature Area Wrapper */}

      <section className="service-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title text-center">
                <p>Our services</p>
                <h2 className="title">
                  <span>Features </span>We Provide
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <div className="row service-style2">
                <div className="col-sm-6 col-md-6 col-lg-3 service-item">
                  <div className="icon">
                    <i className="icofont-brain"></i>
                  </div>
                  <div className="content">
                    <h5 className="service-name">
                      Multiple Purification Process
                    </h5>
                  </div>
                </div>
                <div className="col-sm-6 col-md-6 col-lg-3 service-item">
                  <div className="icon">
                    <i className="icofont-eye"></i>
                  </div>
                  <div className="content">
                    <h5 className="service-name">
                      Purifies Water From any source
                    </h5>
                  </div>
                </div>
                <div className="col-sm-6 col-md-6 col-lg-3 service-item">
                  <div className="icon">
                    <i className="icofont-heart-beat"></i>
                  </div>
                  <div className="content">
                    <h5 className="service-name">Water Saving Technology</h5>
                  </div>
                </div>
                <div className="col-sm-6 col-md-6 col-lg-3 service-item">
                  <div className="icon">
                    <i className="icofont-microscope-alt"></i>
                  </div>
                  <div className="content">
                    <h5 className="service-name">Most Trusted & Awarded</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductsCarousel />

      <section className="team-area team-default-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div
                className="section-title"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <p>Client Say About Us</p>
                <h2 className="title mb-4">
                  <span>What Our</span> Say Customer
                </h2>
                <ElfsightReviews />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Start Divider Area Wrapper */}
      <CtaDivider />
      {/* End Divider Area Wrapper */}
    </main>
  );
}
