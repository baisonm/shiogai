globalThis.process ??= {}; globalThis.process.env ??= {};
const __vite_import_meta_env__ = {"ASSETS_PREFIX": undefined, "BASE_URL": "/", "DEV": false, "MODE": "production", "PROD": true, "PUBLIC_INSTAGRAM_FEED_URL": "", "PUBLIC_SITE_URL": "https://www.shiogai.co.jp", "PUBLIC_YOUTUBE_CHANNEL_ID": "", "SITE": "https://www.shiogai.co.jp", "SSR": true};
function getEnv(key, locals) {
  const runtimeEnv = locals?.runtime?.env;
  if (runtimeEnv && typeof runtimeEnv[key] === "string") {
    return runtimeEnv[key];
  }
  const metaEnv = Object.assign(__vite_import_meta_env__, { RESEND_API_KEY: "", MAIL_FROM: "株式会社シオガイ精機 <noreply@shiogai.co.jp>", _: process.env._ })[key];
  return metaEnv || "";
}
async function sendMail(payload, locals) {
  const apiKey = getEnv("RESEND_API_KEY", locals);
  const fromAddress = getEnv("MAIL_FROM", locals) || "株式会社シオガイ精機 <noreply@shiogai.co.jp>";
  if (!apiKey) {
    console.log("[MAIL DRY-RUN]", {
      from: fromAddress,
      to: payload.to,
      subject: payload.subject,
      preview: payload.text.slice(0, 120)
    });
    return { sent: true, dryRun: true };
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromAddress,
        to: Array.isArray(payload.to) ? payload.to : [payload.to],
        subject: payload.subject,
        text: payload.text,
        reply_to: payload.replyTo
      })
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error("[MAIL ERROR]", res.status, errText);
      return { sent: false, dryRun: false, error: errText };
    }
    return { sent: true, dryRun: false };
  } catch (err) {
    console.error("[MAIL EXCEPTION]", err);
    return {
      sent: false,
      dryRun: false,
      error: err instanceof Error ? err.message : "Unknown error"
    };
  }
}

export { getEnv as g, sendMail as s };
