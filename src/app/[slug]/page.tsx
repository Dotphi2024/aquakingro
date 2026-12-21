import Link from "next/link";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import ProductEnquiryForm from "@/components/ProductEnquiryForm";
import ProductGallerySlider from "@/components/ProductGallerySlider";
import {
  getProductBySlug,
  PRODUCTS,
  SIDEBAR_PRODUCTS,
} from "@/data/products";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="main-content site-wrapper-reveal">
      <PageBanner
        title={product.pageTitle}
        breadcrumbCurrent={product.breadcrumbLabel}
        showProductsCrumb
      />

      {/* Start Departments Area */}
      <section className="department-area pb-0">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="department-wrpp">
                <div className="department-content">
                  <ProductGallerySlider images={product.galleryImages} />
                  <h2 className="title text-center d-block pmc">
                    {product.heading}
                  </h2>

                  <div className="content">
                    <p>{product.description}</p>
                    <h5 style={{ color: "var(--primary)" }} className="mb-2">
                      Specifications:
                    </h5>
                    <ul className="list-style1">
                      {product.specs.map((spec, idx) => (
                        <li key={idx}>{spec}</li>
                      ))}
                      {product.specNote && <p>{product.specNote}</p>}
                    </ul>
                  </div>
                </div>

                <div className="sidebar-wrapper">
                  <div className="widget-item">
                    <h4 className="widget-title">Our Products</h4>
                    <div className="widget-side-nav">
                      <ul>
                        {SIDEBAR_PRODUCTS.map((item) => (
                          <li key={item.slug}>
                            <Link
                              href={item.href}
                              className={
                                item.slug === product.slug ? "active" : undefined
                              }
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-md-12">
                      <div className="form-group mb-0">
                        <Link
                          href="/enquiry.php"
                          className="w-100 btn btn-theme d-block text-center"
                        >
                          Enquire Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="comment-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-xl-8">
              <div className="section-title">
                <h2 className="title">
                  <span>Interested ?</span> Enquire Now!
                </h2>
                <p className="comment-note">
                  Your email address will not be published
                </p>
              </div>
              <ProductEnquiryForm productName={product.heading} />
            </div>
            <div className="col-lg-4 align-items-center">
              <img
                className="p-5 mt-4"
                src={product.sideImage.src}
                alt={product.sideImage.alt}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
