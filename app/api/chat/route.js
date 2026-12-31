import { SYSTEM_PROMPT } from "../../../components/knowledge";

export const runtime = "nodejs";
export const maxDuration = 30;

const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const BASE = process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta";

// Simple per-IP limit. On serverless it is best effort, which is fine for a portfolio.
const hits = new Map();
function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000, max = 25;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}

const tools = [
  {
    functionDeclarations: [
      {
        name: "save_lead",
        description: "Save a visitor's project enquiry so Shabbir can follow up. Call once you have name, requirement and contact.",
        parameters: {
          type: "OBJECT",
          properties: {
            name: { type: "STRING", description: "Visitor's name" },
            requirement: { type: "STRING", description: "What they want built" },
            budget: { type: "STRING", description: "Budget, or 'not shared'" },
            meeting: { type: "STRING", description: "Preferred meeting time, or 'not shared'" },
            contact: { type: "STRING", description: "Email or phone/WhatsApp" },
          },
          required: ["name", "requirement", "contact"],
        },
      },
    ],
  },
];

const clean = (v, n = 300) => {
  let t = String(v ?? "").replace(/[\u0000-\u001f]+/g, " ").trim().slice(0, n);
  if (/^[=+\-@]/.test(t)) t = "'" + t; // stop spreadsheet formulas
  return t;
};

async function saveLead(args) {
  const url = process.env.SHEET_WEBHOOK_URL;
  if (!url) return { saved: false, error: "not configured" };
  const lead = {
    secret: process.env.SHEET_SECRET || "",
    name: clean(args?.name, 100),
    requirement: clean(args?.requirement, 600),
    budget: clean(args?.budget || "not shared", 100),
    meeting: clean(args?.meeting || "not shared", 100),
    contact: clean(args?.contact, 120),
  };
  if (!lead.name || !lead.requirement || !lead.contact) return { saved: false, error: "missing fields" };
  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10000),
    });
    const j = await r.json().catch(() => ({}));
    return j.ok ? { saved: true } : { saved: false, error: j.error || "sheet error" };
  } catch {
    return { saved: false, error: "network" };
  }
}

async function gemini(contents) {
  const r = await fetch(`${BASE}/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      tools,
      generationConfig: { temperature: 0.4, maxOutputTokens: 700 },
    }),
    signal: AbortSignal.timeout(25000),
  });
  if (!r.ok) { const t = await r.text().catch(() => ""); throw new Error("gemini " + r.status + " " + t.slice(0, 250)); }
  const j = await r.json();
  return j?.candidates?.[0]?.content?.parts || [];
}

export async function POST(req) {
  if (!process.env.GEMINI_API_KEY) {
    return Response.json({ reply: "The assistant is not set up yet. Please email shabbir12012003@gmail.com." }, { status: 503 });
  }
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (limited(ip)) {
    return Response.json({ reply: "You have sent many messages. Please try again in a few minutes, or email shabbir12012003@gmail.com." }, { status: 429 });
  }
  let body;
  try { body = await req.json(); } catch { return Response.json({ reply: "Bad request." }, { status: 400 }); }

  let msgs = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.text === "string")
    .slice(-14)
    .map((m) => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text.slice(0, 700) }] }));
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return Response.json({ reply: "Please type a message." }, { status: 400 });

  try {
    const contents = [...msgs];
    let parts = await gemini(contents);
    let leadSaved = false;
    for (let i = 0; i < 2; i++) {
      const fc = parts.find((p) => p.functionCall);
      if (!fc) break;
      const result = fc.functionCall.name === "save_lead" ? await saveLead(fc.functionCall.args) : { error: "unknown function" };
      if (result.saved) leadSaved = true;
      contents.push({ role: "model", parts });
      contents.push({ role: "user", parts: [{ functionResponse: { name: fc.functionCall.name, response: result } }] });
      parts = await gemini(contents);
    }
    const reply = parts.filter((p) => p.text && !p.thought).map((p) => p.text).join("").trim();
    return Response.json({ reply: reply || "Sorry, I could not answer that. Please email shabbir12012003@gmail.com.", leadSaved });
  } catch (e) {
    console.error("chat error:", e && e.message);
    // TEMP DEBUG: remove the next line's [..] part once the chat works
    return Response.json({ reply: "Something went wrong on my side. [" + String(e && e.message).slice(0, 300) + "]" }, { status: 502 });
  }
}