// Cloudflare Pages Function: POST /api/enquiry
// Receives enquiry and trip-planner submissions and delivers them by:
//   1. email through Resend, when RESEND_API_KEY and ENQUIRY_TO are set, and/or
//   2. storage in the ENQUIRIES KV namespace, when that binding exists.
// If neither is configured, it answers 503 so the visitor is shown the email/WhatsApp fallback
// rather than a false "sent" message.

interface Env {
  RESEND_API_KEY?: string;
  ENQUIRY_TO?: string; // where enquiries are sent, e.g. bookings@yourdomain.com
  ENQUIRY_FROM?: string; // verified sender, e.g. "Arusha Vista Tours <web@yourdomain.com>"
  ENQUIRIES?: KVNamespace;
}

const FIELDS: [string, string][] = [
  ["type", "Form"], ["name", "Name"], ["email", "Email"], ["phone", "Phone / WhatsApp"], ["country", "Country"],
  ["tour", "Trip"], ["interests", "Interests"], ["places", "Places"], ["date", "Start date"], ["length", "Trip length"],
  ["adults", "Adults"], ["children", "Children"], ["tier", "Accommodation level"], ["occasion", "Occasion"],
  ["message", "Message"], ["source", "Sent from page"],
];

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request" }, 400);
  }
  // Honeypot: bots fill the hidden "company" field. Pretend success.
  if (typeof data.company === "string" && data.company.trim()) return json({ ok: true });

  const clean: Record<string, string> = {};
  for (const [k] of FIELDS) {
    const v = data[k];
    if (v !== undefined && v !== null && String(v).trim()) clean[k] = String(v).trim().slice(0, k === "message" ? 5000 : 300);
  }
  if (!clean.name || !clean.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
    return json({ ok: false, error: "Name and a valid email are required" }, 422);
  }

  const ref = "AT-" + Date.now().toString(36).toUpperCase().slice(-6);
  const record = { ref, received: new Date().toISOString(), ip: request.headers.get("CF-Connecting-IP") ?? "", ...clean };
  let delivered = false;

  if (env.ENQUIRIES) {
    try {
      await env.ENQUIRIES.put(`enquiry:${record.received}:${ref}`, JSON.stringify(record));
      delivered = true;
    } catch (e) {
      console.error("KV write failed", e);
    }
  }

  if (env.RESEND_API_KEY && env.ENQUIRY_TO) {
    const rows = FIELDS.filter(([k]) => clean[k])
      .map(([k, label]) => `<tr><td style="padding:6px 12px 6px 0;color:#57534A;vertical-align:top"><b>${label}</b></td><td style="padding:6px 0">${esc(clean[k]).replace(/\n/g, "<br>")}</td></tr>`)
      .join("");
    const subject = `New ${clean.type ? "trip plan" : "enquiry"} ${ref}: ${clean.name}${clean.tour ? " — " + clean.tour : ""}`;
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: env.ENQUIRY_FROM || "Arusha Vista Tours Website <onboarding@resend.dev>",
          to: env.ENQUIRY_TO.split(",").map((s) => s.trim()),
          reply_to: clean.email,
          subject,
          html: `<h2 style="font-family:Arial">${esc(subject)}</h2><table style="font-family:Arial;font-size:14px">${rows}</table>`,
        }),
      });
      if (res.ok) delivered = true;
      else console.error("Resend error", res.status, await res.text());
    } catch (e) {
      console.error("Resend request failed", e);
    }
  }

  if (!delivered) return json({ ok: false, error: "Enquiry delivery is not configured" }, 503);
  return json({ ok: true, ref });
};

export const onRequest: PagesFunction = async () => json({ ok: false, error: "Method not allowed" }, 405);
