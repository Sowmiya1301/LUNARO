import nodemailer from "nodemailer";

let transporter;

const smtpReady = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

function getTransporter() {
  transporter ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transporter;
}

export async function sendResetEmail(email, code) {
  const isProd = process.env.NODE_ENV === "production";

  // development: the terminal is a backup inbox
  if (!isProd)
    console.log(`\n[LUNARO] Password reset code for ${email}: ${code}\n`);

  if (!smtpReady()) {
    if (isProd) throw new Error("Email is not configured");
    return;
  }

  try {
    await getTransporter().sendMail({
      from: process.env.MAIL_FROM || `LUNARO <${process.env.SMTP_USER}>`,
      to: email,
      subject: `${code} is your LUNARO reset code`,
      text: `Your LUNARO password reset code is ${code}. It expires in 10 minutes. If you did not ask for it, you can ignore this email.`,
      html: `<div style="font-family:Arial,sans-serif;max-width:420px;margin:0 auto;padding:24px">
        <h2 style="margin:0 0 8px">Reset your password</h2>
        <p style="color:#667085;margin:0 0 20px">Enter this code in LUNARO to choose a new password. It expires in 10 minutes.</p>
        <p style="font-size:34px;letter-spacing:8px;font-weight:700;margin:0 0 20px">${code}</p>
        <p style="color:#667085;font-size:13px">If you did not request this, you can ignore this email.</p>
      </div>`,
    });
  } catch (err) {
    if (isProd) throw err;
    console.warn(
      `[LUNARO] The email could not be sent (${err.message}). Use the code printed above.`,
    );
  }
}
