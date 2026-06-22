import nodemailer from "nodemailer";

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getTransporter() {
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;

  if (!user || !pass || pass === "PASTE_GMAIL_APP_PASSWORD_HERE") {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user,
      pass
    }
  });
}

export async function sendContactEmail({ name, email, message }) {
  const transporter = getTransporter();

  if (!transporter) {
    const error = new Error("MAIL_USER / MAIL_PASS не настроены в backend/.env");
    error.code = "MAIL_NOT_CONFIGURED";
    throw error;
  }

  const ownerEmail = process.env.CONTACT_TO || process.env.MAIL_USER;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  return transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.MAIL_USER}>`,
    to: ownerEmail,
    replyTo: email,
    subject: `Сообщение с портфолио от ${name}`,
    text: [
      "Новое сообщение с портфолио",
      "",
      `Имя: ${name}`,
      `Email: ${email}`,
      "",
      "Сообщение:",
      message
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
        <h2 style="margin: 0 0 16px;">Новое сообщение с портфолио</h2>
        <p><b>Имя:</b> ${safeName}</p>
        <p><b>Email:</b> ${safeEmail}</p>
        <p><b>Сообщение:</b></p>
        <div style="padding: 14px 16px; background: #f3f4f6; border-radius: 12px;">
          ${safeMessage}
        </div>
      </div>
    `
  });
}
