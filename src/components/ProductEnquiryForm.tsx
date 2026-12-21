"use client";

import { FormEvent, useState } from "react";

interface ProductEnquiryFormProps {
  productName: string;
}

export default function ProductEnquiryForm({
  productName,
}: ProductEnquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fields, setFields] = useState({
    name: "",
    phone: "",
    email: "",
    interestedIn: "",
    comment: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name,
          phone: fields.phone,
          email: fields.email,
          subject: fields.interestedIn || productName,
          message: fields.comment,
          source: `product:${productName}`,
        }),
      });
      const text = await res.text();
      if (res.ok) {
        setStatus("success");
        setMessage(text || "Thank you! Your enquiry has been submitted.");
        setFields({
          name: "",
          phone: "",
          email: "",
          interestedIn: "",
          comment: "",
        });
      } else {
        setStatus("error");
        setMessage(text || "Oops! An error occurred and your message could not be sent.");
      }
    } catch {
      setStatus("error");
      setMessage("Oops! An error occurred and your message could not be sent.");
    }
  };

  return (
    <div className="comment-form-wrap">
      <form action="#" method="post" onSubmit={handleSubmit}>
        <div className="comment-form-content">
          <div className="row">
            <div className="col-md-6">
              <div className="form-group">
                <input
                  className="form-control"
                  type="text"
                  placeholder="Name *"
                  required
                  value={fields.name}
                  onChange={(e) => setFields({ ...fields, name: e.target.value })}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-group">
                <input
                  className="form-control"
                  type="tel"
                  placeholder="Phone *"
                  required
                  value={fields.phone}
                  onChange={(e) => setFields({ ...fields, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-group">
                <input
                  className="form-control"
                  type="email"
                  placeholder="Emaill Address *"
                  required
                  value={fields.email}
                  onChange={(e) => setFields({ ...fields, email: e.target.value })}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-group">
                <input
                  className="form-control"
                  type="text"
                  placeholder="Interested in *"
                  required
                  value={fields.interestedIn}
                  onChange={(e) =>
                    setFields({ ...fields, interestedIn: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="col-md-12">
              <div className="form-group">
                <textarea
                  className="form-control"
                  name="comment"
                  id="comment"
                  cols={45}
                  rows={7}
                  placeholder="Message"
                  value={fields.comment}
                  onChange={(e) =>
                    setFields({ ...fields, comment: e.target.value })
                  }
                ></textarea>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-12">
              <div className="form-group mb-0">
                <button
                  className="btn btn-theme"
                  type="submit"
                  disabled={status === "submitting"}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>

      {status !== "idle" && message && (
        <div
          className={`form-message mt-3 alert ${
            status === "success" ? "alert-success" : "alert-danger"
          } fade show`}
        >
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
        </div>
      )}
    </div>
  );
}
