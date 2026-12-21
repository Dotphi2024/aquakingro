import Link from "next/link";

interface PageBannerProps {
  title: string;
  breadcrumbCurrent: string;
  showProductsCrumb?: boolean;
}

export default function PageBanner({
  title,
  breadcrumbCurrent,
  showProductsCrumb = false,
}: PageBannerProps) {
  return (
    <>
      <section
        className="page-title-area bg-img bg-img-top"
        style={{ backgroundImage: "url(/assets/img/photos/about-bg.jpg)" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12 m-auto">
              <div className="page-title-content content-style5 text-left">
                <h4 className="title">
                  <span>{title}</span>
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="breadcrumb-bottom">
        <div className="container">
          <ul>
            <li>
              <Link href="/index.php">Home</Link>
              {showProductsCrumb && (
                <>
                  {" "}
                  <span>
                    <i className="icofont-rounded-right"></i>
                    <a href="#">Products</a>
                  </span>
                </>
              )}
              <span>
                <i className="icofont-rounded-right"></i>
                {breadcrumbCurrent}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
