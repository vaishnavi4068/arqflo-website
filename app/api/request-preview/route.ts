import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, company, role, email, projectType, message, site } = body;

  if (!name || !company || !email) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const ZEPTO_TOKEN = process.env.ZEPTOMAIL_TOKEN;

  if (!ZEPTO_TOKEN) {
    // Log to console so we can see submissions without email configured yet
    console.log("[RequestPreview]", { name, company, role, email, projectType, message, site });
    return NextResponse.json({ ok: true });
  }

  // form values go into an HTML email, so escape them
  const esc = (v: unknown) =>
    String(v || "—").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

  const htmlBody = `
    <h2>New Preview Request</h2>
    <table cellpadding="6" style="font-family:sans-serif;font-size:14px">
      <tr><td><strong>Site address</strong></td><td>${esc(site)}</td></tr>
      <tr><td><strong>Name</strong></td><td>${esc(name)}</td></tr>
      <tr><td><strong>Company</strong></td><td>${esc(company)}</td></tr>
      <tr><td><strong>Role</strong></td><td>${esc(role)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${esc(email)}</td></tr>
      <tr><td><strong>Project type</strong></td><td>${esc(projectType)}</td></tr>
      <tr><td><strong>Message</strong></td><td>${esc(message)}</td></tr>
    </table>
  `;

  const res = await fetch("https://api.zeptomail.in/v1.1/email", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: ZEPTO_TOKEN,
    },
    body: JSON.stringify({
      from: { address: "noreply@arqflo.ai", name: "ArqFlo Website" },
      to: ["eric@arqflo.ai", "mark@arqflo.ai"].map((address) => ({ email_address: { address } })),
      reply_to: [{ address: email }],
      subject: `Preview request from ${name} — ${company}`,
      htmlbody: htmlBody,
    }),
  });

  if (!res.ok) {
    console.error("[RequestPreview] ZeptoMail error", await res.text());
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
