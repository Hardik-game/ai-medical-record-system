const sendQrEmail = async ({ to, qrDataUrl, expiresAt }) => {
  if (!process.env.SMTP_HOST) {
    console.log(`Email skipped. QR for ${to || "patient"} expires at ${expiresAt}.`);
    return;
  }

  const nodemailer = require("nodemailer");
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  await transporter.sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to,
    subject: "Temporary medical record access QR",
    html: `<p>Your doctor access QR expires at ${expiresAt}.</p><img src="${qrDataUrl}" alt="QR code" />`,
  });
};

module.exports = { sendQrEmail };
