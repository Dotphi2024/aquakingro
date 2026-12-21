export interface EnquiryFormData {
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  address?: string;
  subject?: string;
  message?: string;
  source?: string;
}

export interface SubmitEnquiryResult {
  success: boolean;
  message?: string;
  error?: unknown;
}

export const submitEnquiry = async (
  formData: EnquiryFormData
): Promise<SubmitEnquiryResult> => {
  const API_URL_1 = "https://clients.dotphi.com/seo_html/insert1.php";
  const API_URL_2 =
    process.env.NEXT_PUBLIC_CONTACT_API_URL ||
    "https://ilogicx.com/aquakingro_contact_api.php";

  const subject =
    formData.subject || "Enquiry from Aqua King RO Technology Website";
  const messageParts = [formData.message || "NA"];
  if (formData.city) messageParts.push(`City: ${formData.city}`);
  if (formData.address) messageParts.push(`Address: ${formData.address}`);
  const combinedMessage = messageParts.join("\n");

  // Payload for first API (FormData)
  const payload1 = new FormData();
  payload1.append("name", formData.name || "");
  payload1.append("email", formData.email || "");
  payload1.append("phone", formData.phone || "");
  payload1.append("subject", subject);
  payload1.append("message", combinedMessage);
  payload1.append("domain", "https://aquakingro.com/");
  payload1.append(
    "url",
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  payload1.append(
    "project_unique_code",
    process.env.NEXT_PUBLIC_DOTPHI_PROJECT_CODE || "aquakingro"
  );

  // Only the email API returns a readable response.
  try {
    const [, emailResponse] = await Promise.all([
      // API 1: Requires FormData
      fetch(API_URL_1, {
        method: "POST",
        body: payload1,
        mode: "no-cors",
      }),
      // API 2: Requires JSON
      fetch(API_URL_2, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name || "",
          email: formData.email || "",
          phone: formData.phone || "",
          city: formData.city || "",
          address: formData.address || "",
          subject,
          message: formData.message || "NA",
          source: formData.source || "website",
        }),
        mode: "cors",
      }),
    ]);

    const result = await emailResponse.json().catch(() => null);
    if (!emailResponse.ok || result?.success !== true) {
      return {
        success: false,
        message: result?.message,
      };
    }

    return { success: true, message: result?.message };
  } catch (error) {
    console.error("Form submission error:", error);
    return { success: false, error };
  }
};
