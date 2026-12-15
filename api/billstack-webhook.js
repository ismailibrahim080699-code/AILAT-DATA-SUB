// Vercel serverless proxy for BillStack webhook.
// The Supabase Edge Function performs HMAC verification and payment processing.
export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ status: false, message: "Method not allowed" });
  }

  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    const rawBody = Buffer.concat(chunks);

    const upstream = await fetch(
      "https://bdogulpsybiggpgipdbt.supabase.co/functions/v1/billstack-webhook",
      {
        method: "POST",
        headers: {
          "content-type": req.headers["content-type"] || "application/json",
          "x-wiaxy-timestamp": req.headers["x-wiaxy-timestamp"] || "",
          "x-wiaxy-signature-256": req.headers["x-wiaxy-signature-256"] || ""
        },
        body: rawBody
      }
    );

    const body = await upstream.text();
    res.status(upstream.status);
    res.setHeader("content-type", upstream.headers.get("content-type") || "application/json");
    res.setHeader("cache-control", "no-store");
    return res.send(body);
  } catch (error) {
    console.error("BillStack webhook proxy error:", error);
    return res.status(502).json({ status: false, message: "Webhook forwarding failed" });
  }
}
