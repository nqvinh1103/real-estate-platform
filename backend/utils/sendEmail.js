const sendEmail = async (options) => {
  try {
    const BREVO_API_KEY = process.env.BREVO_API_KEY;
    if (!BREVO_API_KEY) {
      console.error("Missing BREVO_API_KEY");
      throw new Error("Missing Email Api Key");
    }

    const data = {
      sender: {
        name: "Real Estate Platform",
        email: process.env.EMAIL_USER,
      },
      to: [{ email: options.email }],
      subject: options.subject,
      htmlContent: options.message,
    };

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": BREVO_API_KEY,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.ok) {
      console.log("Email sent successfully", result.messageId);
    } else {
      console.error("Brevo API Key error:", result);
      throw new Error(result.message || "Could not send email via Brevo");
    }
  } catch (error) {
    console.error("Brevo Email error:", result);
    throw new Error("Could not send email via Brevo");
  }
};

export default sendEmail;
