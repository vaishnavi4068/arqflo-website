import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { BANNER, LOGO } from "./email-art";

const RECIPIENTS = ["eric@arqflo.ai", "manoj@arqflo.ai", "mark@arqflo.ai"];

// form values go into an HTML email, so escape them
const esc = (v: unknown) =>
  String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

// Styled like the website. Tables and inline styles, because mail apps ignore most other CSS.
function emailHtml(heading: string, title: string, rows: [string, unknown][], email: string) {
  const font = "font-family:'DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif";
  const details = rows
    .map(
      ([label, value]) => `
            <tr>
              <td width="120" valign="top" style="padding:13px 16px 13px 0;border-top:1px solid #e5e2db;font-size:13px;line-height:22px;color:#6d675e">${label}</td>
              <td valign="top" style="padding:13px 0;border-top:1px solid #e5e2db;font-size:15px;line-height:22px;font-weight:600;color:#26231f;white-space:pre-wrap;word-break:break-word">${esc(value)}</td>
            </tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#eceae4;${font}">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eceae4;padding:32px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#f8f7f4;border-radius:20px;overflow:hidden;${font}">
        <tr><td bgcolor="#0d1216" style="background:#0d1216;padding:22px 32px">
          <img src="cid:logo" width="150" height="40" alt="ARQFLO" style="display:block;border:0;color:#f3f1ec">
        </td></tr>
        <tr><td style="line-height:0">
          <img src="cid:banner" width="600" alt="" style="display:block;width:100%;height:auto;border:0">
        </td></tr>
        <tr><td style="padding:32px 32px 8px">
          <div style="font-size:13px;font-weight:600;color:#3f5e4a">${heading}</div>
          <div style="margin-top:8px;font-size:30px;line-height:36px;font-weight:700;letter-spacing:-0.02em;color:#26231f;word-break:break-word">${esc(title)}</div>
        </td></tr>
        <tr><td style="padding:16px 32px 0">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${details}
          </table>
        </td></tr>
        <tr><td style="padding:22px 32px 34px">
          <a href="mailto:${esc(encodeURI(email))}" style="display:inline-block;padding:14px 28px;border-radius:999px;background:#3f5e4a;color:#ffffff;font-size:15px;font-weight:600;text-decoration:none">Reply by email</a>
        </td></tr>
        <tr><td bgcolor="#0d1216" style="background:#0d1216;padding:24px 32px">
          <div style="font-size:18px;line-height:24px;font-weight:700;color:#f3f1ec">What can you build here?</div>
          <div style="margin-top:6px;font-size:13px;line-height:20px;color:#a9a49a">Architecture, structure and MEP together, from the first sketch to the last construction drawing.</div>
          <div style="margin-top:14px;font-size:12px"><a href="https://arqflo.ai" style="color:#8fae99;text-decoration:none">arqflo.ai</a></div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, company, role, email, projectType, message, site, city, heard, want, other } = body;
  // the demo form's checkboxes, with the visitor's own words after "Something else"
  const why = (Array.isArray(body.why) ? body.why : [])
    .map((v: unknown) => (v === "Something else" && other ? `${v}: ${other}` : String(v)))
    .join("\n");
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
    console.log("[RequestPreview] SMTP not configured", { type, name, company, role, email, projectType, message, site, city, heard, why, want });
    // on the live site, never tell a visitor their request arrived when nothing was sent
    return process.env.NODE_ENV === "production"
      ? NextResponse.json({ error: "Email not configured" }, { status: 500 })
      : NextResponse.json({ ok: true });
  }

  const kind = type as "demo" | "news" | "city";
  const subject = {
    demo: `Demo request from ${name} — ${company}`,
    news: `Updates sign-up: ${email}`,
    city: `City suggestion: ${city}`,
  }[kind];
  const heading = { demo: "New demo request", news: "New updates sign-up", city: "New city suggestion" }[kind];

  const title = String({ demo: company, news: email, city }[kind]);

  // only the fields the visitor filled in
  const rows = (
    [
      ["Name", name],
      ["Company", company],
      ["Email", email],
      ["Role", role],
      ["City", city],
      ["Site address", site],
      ["Project type", projectType],
      ["Message", message],
      ["What brings them here", why],
      ["Looking for", want],
      ["Heard about us", heard],
    ] as [string, unknown][]
  ).filter(([, value]) => value);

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
      html: emailHtml(heading, title, rows, String(email)),
      attachments: [
        { filename: "arqflo.png", content: LOGO, encoding: "base64", cid: "logo" },
        { filename: "building.jpg", content: BANNER, encoding: "base64", cid: "banner" },
      ],
      text: [heading, "", ...rows.map(([label, value]) => `${label}: ${value}`)].join("\n"),
    });
  } catch (err) {
    // the submission is logged so it is not lost
    console.error("[RequestPreview] SMTP error", err, { type, name, company, email, site, city, heard, why, want });
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
