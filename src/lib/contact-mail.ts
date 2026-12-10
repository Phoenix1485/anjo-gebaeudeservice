import nodemailer from "nodemailer";

function settings() {
  const host = process.env.SMTP_HOST?.trim();
  const from = process.env.SMTP_FROM?.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;

  if (!host || !from || !Number.isInteger(port) || port < 1 || port > 65535 || Boolean(user) !== Boolean(pass)) {
    return null;
  }

  return { host, from, port, auth: user && pass ? { user, pass } : undefined };
}

export function contactMailAvailable() {
  return settings() !== null;
}

export async function sendContactMail(message: { to: string; replyTo: string; subject: string; text: string }) {
  const smtp = settings();
  if (!smtp) return false;

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    auth: smtp.auth,
    secure: smtp.port === 465,
    requireTLS: smtp.port !== 465,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });

  const delivery = await transporter.sendMail({ from: smtp.from, ...message });
  return delivery.accepted.length > 0;
}
