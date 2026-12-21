"use client";

import { FormEvent, useState } from "react";
import { submitEnquiry } from "@/lib/submitEnquiry";

export default function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fields, setFields] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    address: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");
    try {
      const result = await submitEnquiry({
        ...fields,
        source: "enquiry-page",
      });
      if (result.success) {
        setStatus("success");
        setMessage(
          "Thank you! Your enquiry has been submitted. Our team will contact you shortly."
        );
        setFields({
          name: "",
          phone: "",
          email: "",
          city: "",
          address: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus("error");
        setMessage(
          result.message ||
            "Oops! An error occurred and your message could not be sent."
        );
      }
    } catch {
      setStatus("error");
      setMessage("Oops! An error occurred and your message could not be sent.");
    }
  };

  return (
    <>
      <form
        className="contact-form-wrapper"
        id="contact-form"
        action="#"
        method="post"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="row">
          <div className="col-md-4">
            <div className="form-group">
              <input
                className="form-control"
                type="text"
                name="con_name"
                placeholder="Name"
                value={fields.name}
                onChange={(e) => setFields({ ...fields, name: e.target.value })}
              />
            </div>
          </div>

          <div className="col-md-4">
            <div className="form-group">
              <input
                className="form-control"
                type="text"
                name="con_phone"
                placeholder="Phone"
                value={fields.phone}
                onChange={(e) => setFields({ ...fields, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="col-md-4">
            <div className="form-group">
              <input
                className="form-control"
                type="email"
                name="con_email_input"
                placeholder="Email"
                value={fields.email}
                onChange={(e) => setFields({ ...fields, email: e.target.value })}
              />
            </div>
          </div>

          <div className="col-md-4">
            <div className="form-group">
              <input
                className="form-control"
                type="text"
                name="con_city"
                placeholder="City"
                value={fields.city}
                onChange={(e) => setFields({ ...fields, city: e.target.value })}
              />
            </div>
          </div>

          <div className="col-md-4">
            <div className="form-group">
              <input
                className="form-control"
                type="text"
                name="con_address"
                placeholder="Address"
                value={fields.address}
                onChange={(e) => setFields({ ...fields, address: e.target.value })}
              />
            </div>
          </div>

          <div className="col-md-4">
            <div className="form-group">
              <input
                className="form-control"
                type="text"
                name="con_subject"
                placeholder="Subject (optional)"
                value={fields.subject}
                onChange={(e) => setFields({ ...fields, subject: e.target.value })}
              />
            </div>
          </div>

          <div className="col-md-12">
            <div className="form-group mb-0">
              <textarea
                name="con_message"
                rows={5}
                placeholder="Tell us about your requirement for a customized quote. Provide details like Product Name , Quantity , Budget Range"
                value={fields.message}
                onChange={(e) => setFields({ ...fields, message: e.target.value })}
              ></textarea>
            </div>
          </div>

          <div className="col-md-12 text-center">
            <div className="form-group mb-0">
              <button
                className="btn btn-theme btn-block"
                type="submit"
                disabled={status === "submitting"}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </form>

      <div
        className={`form-message${
          status === "success"
            ? " alert alert-success fade show"
            : status === "error"
              ? " alert alert-danger fade show"
              : ""
        }`}
      >
        {status !== "idle" && message && (
          <>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={() => {
                setStatus("idle");
                setMessage("");
              }}
            >
              ×
            </button>
            {message}
          </>
        )}
      </div>
    </>
  );
}
