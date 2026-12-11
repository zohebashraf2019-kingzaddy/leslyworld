import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_FILE = 4 * 1024 * 1024;
const ALLOWED = ["application/pdf", "image/jpeg", "image/png", "image/webp"];

// Best-effort in-memory rate limit (per serverless instance). Pair with Vercel's firewall for stronger limits.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const str = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  // Spam checks: honeypot filled, or submitted faster than a person could type.
  const elapsed = Number(form.get("elapsed") || 0);
  if (str(form.get("fax"), 100) || elapsed < 3000) {
    return NextResponse.json({ ok: true }); // pretend success so bots learn nothing
  }

  const d = {
    name: str(form.get("name"), 120),
    company: str(form.get("company"), 160),
    email: str(form.get("email"), 200),
    website: str(form.get("website"), 300),
    types: str(form.get("collaborationTypes"), 600),
    budget: str(form.get("budget"), 60),
    timeline: str(form.get("timeline"), 60),
    details: str(form.get("details"), 5000),
    consent: form.get("consent") === "on",
  };

  if (!d.name || !d.company || !d.details || !d.types) return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return NextResponse.json({ error: "Please enter a valid business email." }, { status: 400 });
  if (!d.consent) return NextResponse.json({ error: "Please accept the privacy notice." }, { status: 400 });

  const attachments: { filename: string; content: string }[] = [];
  const file = form.get("attachment");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_FILE) return NextResponse.json({ error: "Attachment must be under 4 MB." }, { status: 400 });
    if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: "Attachments must be PDF, JPG, PNG or WEBP." }, { status: 400 });
    attachments.push({ filename: file.name.replace(/[^\w.\- ]/g, "_").slice(0, 120), content: Buffer.from(await file.arrayBuffer()).toString("base64") });
  }

  const rows: [string, string][] = [
    ["Name", d.name], ["Company / brand", d.company], ["Business email", d.email], ["Website", d.website || "—"],
    ["Collaboration type", d.types], ["Budget", d.budget || "—"], ["Timeline", d.timeline || "—"],
  ];
  const html = `<div style="font-family:Georgia,serif;max-width:620px;color:#101010">
    <p style="letter-spacing:.3em;font-size:11px;color:#9c7f4e;text-transform:uppercase">New collaboration inquiry</p>
    <h1 style="font-weight:400;font-size:30px;margin:6px 0 22px">${esc(d.company)}</h1>
    <table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
      ${rows.map(([k, v]) => `<tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#777;width:170px">${k}</td><td style="padding:8px 0;border-bottom:1px solid #eee">${esc(v)}</td></tr>`).join("")}
    </table>
    <h3 style="font-weight:400;margin-top:24px">Campaign details</h3>
    <p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;white-space:pre-wrap">${esc(d.details)}</p>
  </div>`;

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.log("[inquiry] email not configured; inquiry received:", JSON.stringify({ ...d, attachment: attachments[0]?.filename }));
    return NextResponse.json({ ok: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Lesley Website <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      reply_to: d.email,
      subject: `Collaboration inquiry: ${d.company} (${d.types.split(",")[0]})`,
      html,
      attachments,
    }),
  });
  if (!res.ok) {
    console.error("[inquiry] resend error", res.status, await res.text());
    return NextResponse.json({ error: "We couldn't send your inquiry right now. Please try again shortly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
