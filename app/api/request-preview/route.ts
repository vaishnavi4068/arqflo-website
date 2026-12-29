import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RECIPIENTS = ["eric@arqflo.ai", "manoj@arqflo.ai", "mark@arqflo.ai"];

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, company, role, email, projectType, message, site, city } = body;
  // the page has three forms: demo request, updates sign-up and city suggestion
  const type = body.type === "news" || body.type === "city" ? body.type : "demo";
  const missing =
    type === "news" ? !email : type === "city" ? !city || !email : !name || !company || !email;

  if (missing) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Google SMTP, with the same variable names as arqflo-backend. The password is a Google App Password.
  const { SMTP_HOST, SMTP_PORT, SMTP_USERNAME, SMTP_PASSWORD, SMTP_FROM_EMAIL } = process.env;

  if (!SMTP_USERNAME || !SMTP_PASSWORD) {
    console.log("[RequestPreview] SMTP not configured", { type, name, company, role, email, projectType, message, site, city });
    // on the live site, never tell a visitor their request arrived when nothing was sent
    return process.env.NODE_ENV === "production"
      ? NextResponse.json({ error: "Email not configured" }, { status: 500 })
      : NextResponse.json({ ok: true });
  }

  // form values go into an HTML email, so escape them
  const esc = (v: unknown) =>
    String(v || "—").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

  const subject = {
    demo: `Demo request from ${name} — ${company}`,
    news: `Updates sign-up: ${email}`,
    city: `City suggestion: ${city}`,
  }[type as "demo" | "news" | "city"];

  const htmlBody = `
    <h2>${esc(subject)}</h2>
    <table cellpadding="6" style="font-family:sans-serif;font-size:14px">
      <tr><td><strong>City</strong></td><td>${esc(city)}</td></tr>
      <tr><td><strong>Site address</strong></td><td>${esc(site)}</td></tr>
      <tr><td><strong>Name</strong></td><td>${esc(name)}</td></tr>
      <tr><td><strong>Company</strong></td><td>${esc(company)}</td></tr>
      <tr><td><strong>Role</strong></td><td>${esc(role)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${esc(email)}</td></tr>
      <tr><td><strong>Project type</strong></td><td>${esc(projectType)}</td></tr>
      <tr><td><strong>Message</strong></td><td>${esc(message)}</td></tr>
    </table>
  `;

  const port = Number(SMTP_PORT) || 587;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: SMTP_USERNAME, pass: SMTP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transport.sendMail({
      from: { name: "ArqFlo Website", address: SMTP_FROM_EMAIL || SMTP_USERNAME },
      to: RECIPIENTS,
      replyTo: { name: "", address: String(email) },
      subject,
      html: htmlBody,
    });
  } catch (err) {
    // the submission is logged so it is not lost
    console.error("[RequestPreview] SMTP error", err, { type, name, company, email, site, city });
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
