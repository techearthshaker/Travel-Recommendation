// Contact form endpoint, deployed by Vercel as a serverless function at /api/contact.
// It sends each message to the site owner's inbox through Brevo's transactional email API.
//
// Environment variables (set in Vercel → Project → Settings → Environment Variables):
//   BREVO_API_KEY       Brevo API key (secret; never commit it)
//   CONTACT_TO_EMAIL    where messages are delivered, e.g. your own inbox
//   CONTACT_FROM_EMAIL  a sender address verified in Brevo, e.g. hello@<your domain>
//   ALLOWED_ORIGINS     optional, comma-separated, e.g. https://example.com,https://www.example.com
// See docs/setup/vercel.md and docs/setup/brevo.md.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BREVO_URL = "https://api.brevo.com/v3/smtp/email";
const LIMITS = { name: 100, email: 254, message: 5000 };

export function validateMessage(body) {
  if (!body || typeof body !== "object") return { error: "Invalid request." };
  const data = {
    name: String(body.name ?? "").trim(),
    email: String(body.email ?? "").trim(),
    message: String(body.message ?? "").trim(),
  };
  if (!data.name || data.name.length > LIMITS.name) return { error: "Please enter your name." };
  if (!EMAIL.test(data.email) || data.email.length > LIMITS.email) {
    return { error: "Please enter a valid email address." };
  }
  if (data.message.length < 10 || data.message.length > LIMITS.message) {
    return { error: "Please write a message between 10 and 5,000 characters." };
  }
  return { data };
}

// Pure request handling, so it can be tested without Vercel or the network.
export async function handleContact({ method, origin, body, env, fetchImpl = fetch }) {
  if (method !== "POST") return { status: 405, body: { error: "Method not allowed." } };

  const allowed = (env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
  if (allowed.length && origin && !allowed.includes(origin)) {
    return { status: 403, body: { error: "Forbidden." } };
  }

  if (!env.BREVO_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL) {
    return { status: 503, body: { error: "The contact form is not set up yet." } };
  }

  // Bots fill in the hidden "website" field; pretend it worked and send nothing.
  if (body && body.website) return { status: 200, body: { ok: true } };

  const { data, error } = validateMessage(body);
  if (error) return { status: 400, body: { error } };

  const response = await fetchImpl(BREVO_URL, {
    method: "POST",
    headers: {
      "api-key": env.BREVO_API_KEY,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { email: env.CONTACT_FROM_EMAIL, name: "Website contact form" },
      to: [{ email: env.CONTACT_TO_EMAIL }],
      replyTo: { email: data.email, name: data.name },
      subject: `Contact form: ${data.name}`,
      textContent: `From: ${data.name} <${data.email}>\n\n${data.message}`,
    }),
  });
  if (!response.ok) {
    console.error("Brevo send failed", response.status);
    return { status: 502, body: { error: "Sorry, your message could not be sent." } };
  }
  return { status: 200, body: { ok: true } };
}

// Vercel Node.js function entry point.
export default async function handler(req, res) {
  const result = await handleContact({
    method: req.method,
    origin: req.headers.origin,
    body: req.body,
    env: process.env,
  });
  res.status(result.status).json(result.body);
}
