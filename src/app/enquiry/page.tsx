import EnquiryForm from "@/components/EnquiryForm";
import PageBanner from "@/components/PageBanner";

export default function EnquiryPage() {
  return (
    <main className="main-content site-wrapper-reveal">
      <PageBanner title="Get free A qoute" breadcrumbCurrent="Get A qoute" />

      <section className="contact-area pt-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="contact-form">
                <div className="section-title text-center">
                  <p>Get A Free Qoute</p>
                  <h2 className="title">
                    <span> Submit Form </span>to  Get A free Qoute
                  </h2>
                </div>
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
