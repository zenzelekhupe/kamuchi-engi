import "server-only";
import nodemailer from "nodemailer";
import { email as companyEmail } from "@/content/site";

export type Attachment = { filename: string; content: Buffer; contentType: string };

function config() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!SMTP_HOST) return null;
  const port = Number(SMTP_PORT || 587);
  return {
    transport: {
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    },
    to: ENQUIRY_TO || companyEmail,
    from: ENQUIRY_FROM || SMTP_USER || companyEmail,
  };
}

export const mailIsConfigured = () => config() !== null;

export async function sendEnquiryMail(mail: {
  subject: string;
  text: string;
  replyTo: { name: string; address: string };
  attachments: Attachment[];
}) {
  const c = config();
  if (!c) throw new Error("SMTP is not configured");
  await nodemailer.createTransport(c.transport).sendMail({
    ...mail,
    from: { name: "Kamuchi website", address: c.from },
    to: c.to,
  });
}
