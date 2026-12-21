import CtaDivider from "@/components/CtaDivider";
import PageBanner from "@/components/PageBanner";

const OPENING_IMAGES = [
  "/assets/img/gallery/1.jpg",
  "/assets/img/gallery/2.jpg",
  "/assets/img/gallery/3.jpg",
];

const BOOSTER_IMAGES = [
  "/assets/img/gallery/6.jpg",
  "/assets/img/gallery/7.jpg",
  "/assets/img/gallery/8.jpg",
];

const SERIES_IMAGES = [
  "/assets/img/gallery/4.jpg",
  "/assets/img/gallery/5.jpg",
];

export default function GalleryPage() {
  return (
    <main className="main-content site-wrapper-reveal">
      <PageBanner title=" Gallery" breadcrumbCurrent="Gallery" />

      <section className="about-area ">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title pt-2">
                <h2 className="title">
                  <span>AquaKing </span>Opening Celebration
                </h2>
              </div>
              <div className="office-center-content pt-3">
                <div className="row">
                  {OPENING_IMAGES.map((src) => (
                    <div className="col-md-4" key={src}>
                      <div className="gallery-item mb-30">
                        <div className="thumb">
                          <a
                            className="lightbox-image"
                            data-fancybox="gallery"
                            href={src}
                          >
                            <img src={src} alt="Image" />
                          </a>
                          <div className="overlay">
                            <i className="icofont-plus"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section-title pt-2">
                <h2 className="title">
                  <span>AquaKing </span>Opening News
                </h2>
              </div>
              <div className="office-center-content pt-3">
                <div className="row">
                  <div className="col-md-12 text-center">
                    <div className="gallery-item mb-30">
                      <video controls>
                        <source
                          src="/assets/img/gallery/News-Aquaking.mp4"
                          type="video/mp4"
                        />
                        AquaKing
                      </video>
                    </div>
                  </div>
                </div>
              </div>

              <div className="section-title pt-2">
                <h2 className="title">
                  <span>Booster </span>Pump
                </h2>
              </div>
              <div className="office-center-content pt-3">
                <div className="row">
                  {BOOSTER_IMAGES.map((src) => (
                    <div className="col-md-4" key={src}>
                      <div className="gallery-item mb-30">
                        <div className="thumb">
                          <a
                            className="lightbox-image"
                            data-fancybox="gallery"
                            href={src}
                          >
                            <img src={src} alt="Image" />
                          </a>
                          <div className="overlay">
                            <i className="icofont-plus"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section-title pt-2">
                <h2 className="title">
                  <span>Gold & Diamond</span> Series
                </h2>
              </div>

              <div className="office-center-content pt-3">
                <div className="row">
                  {SERIES_IMAGES.map((src) => (
                    <div className="col-md-6" key={src}>
                      <div className="gallery-item mb-30">
                        <div className="thumb">
                          <a
                            className="lightbox-image"
                            data-fancybox="gallery"
                            href={src}
                          >
                            <img src={src} alt="Image" />
                          </a>
                          <div className="overlay">
                            <i className="icofont-plus"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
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
