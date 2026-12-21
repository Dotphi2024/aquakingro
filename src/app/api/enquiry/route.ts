import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    let data: Record<string, string> = {};

    if (contentType.includes("application/json")) {
      data = await request.json();
    } else {
      const formData = await request.formData();
      formData.forEach((value, key) => {
        data[key] = String(value);
      });
    }

    const name = (data.name ?? data.con_name ?? "").trim();
    const phone = (data.phone ?? data.con_phone ?? "").trim();
    const email = (data.email ?? data.con_email ?? "").trim();

    if (!name && !phone && !email) {
      return new NextResponse(
        "Please provide your name, phone number, or email address.",
        { status: 400 }
      );
    }

    // NOTE: The original live website submitted forms to action="#" with no backend handler.
    // Connect your preferred email/CRM service here (e.g., Nodemailer, Resend, or webhook)
    // using environment variables.
    console.info("[Enquiry received]", {
      source: data.source ?? "website",
      name,
      phone,
      email,
      city: data.city ?? "",
      address: data.address ?? "",
      subject: data.subject ?? data.con_subject ?? "",
      message: data.message ?? data.con_message ?? "",
      receivedAt: new Date().toISOString(),
    });

    return new NextResponse(
      "Thank you! Your enquiry has been received. Our team will contact you shortly.",
      { status: 200 }
    );
  } catch {
    return new NextResponse(
      "Oops! An error occurred and your message could not be sent.",
      { status: 500 }
    );
  }
}
