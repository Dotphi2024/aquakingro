export default function ContactPage() {
  return (
    <main className="main-content site-wrapper-reveal">
      {/* Start Map Area Wrapper */}
      <div className="contact-map-area">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.455477368755!2d73.71542161491554!3d19.989389486570417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddedec14f99d2d%3A0x1e44b51b88d665b9!2sAqua%20king%20Ro%20Technology!5e0!3m2!1sen!2sin!4v1675023169027!5m2!1sen!2sin"
          width="600"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Aqua king Ro Technology location map"
        ></iframe>
      </div>
      {/* End Map Area Wrapper */}

      {/* Start Contact Area */}
      <section className="contact-area pb-0">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="contact-info-content">
                <div className="info-address">
                  <h2 className="title">
                    Satpur Colony<span>, Nashik</span>
                  </h2>
                  <p>
                    Shop no 2, 1st bus stop, Balwant Nagar, Ashoknagar, Satpur
                    Colony, Nashik, Maharashtra 422012
                  </p>
                  <a href="mailto:info@aquakingro.com">
                    <span>Email:</span> info@aquakingro.com
                  </a>
                </div>
                <div className="brand-office">
                  <div className="info-tem style-two">
                    <h6>Call directly:</h6>
                    <p>+91 917-558-6162</p>
                  </div>
                  <div className="info-tem">
                    <h6>Factory Address:</h6>
                    <p>
                      Room no 5 plot no 15/28 ideal sankul near swami samarth
                      kendra sharmik nagar satpur nashik 422012
                    </p>
                  </div>
                  <div className="info-tem mb-0">
                    <h6>Work Hours:</h6>
                    <p>Mon - Sat: 8.00 - 17.00, Sunday closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Contact Area */}
    </main>
  );
}
