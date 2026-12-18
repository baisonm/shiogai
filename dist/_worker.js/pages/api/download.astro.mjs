globalThis.process ??= {}; globalThis.process.env ??= {};
import { g as getEnv, s as sendMail } from '../../chunks/mailer_DsLgWG2x.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
const DOC_FILES = {
  "doc-company": { title: "株式会社シオガイ精機 会社案内・総合カタログ（PDF）", path: "/documents/shiogai-company-catalog.pdf" },
  "doc-equipment": { title: "保有設備一覧・加工能力スペック表（PDF）", path: "/documents/shiogai-equipment-list.pdf" },
  "doc-cases": { title: "部品加工・FA自動化 課題解決事例集（PDF）", path: "/documents/shiogai-solution-cases.pdf" }
};
const POST = async ({ request, locals }) => {
  try {
    const body = await request.json();
    const docIds = Array.isArray(body.docs) ? body.docs : [];
    const company = String(body.company || "").trim();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const purpose = String(body.purpose || "").trim();
    if (docIds.length === 0 || !company || !name || !email || !purpose) {
      return new Response(JSON.stringify({ ok: false, error: "必須項目とご希望の資料を選択してください。" }), { status: 400, headers: { "Content-Type": "application/json" } });
    }
    const selectedDocs = docIds.map((id) => DOC_FILES[id]).filter((item) => Boolean(item));
    const adminEmail = getEnv("ADMIN_NOTIFICATION_EMAIL", locals) || "info@shiogai.co.jp";
    const siteUrl = getEnv("PUBLIC_SITE_URL", locals) || "https://www.shiogai.co.jp";
    const docListText = selectedDocs.map((d) => `・${d.title}
  ${siteUrl}${d.path}`).join("\n");
    await sendMail(
      {
        to: adminEmail,
        replyTo: email,
        subject: `【資料ダウンロード】${company} ${name}様`,
        text: [`貴社名：${company}`, `担当者：${name}`, `メール：${email}`, `目的：${purpose}`, "", docListText].join("\n")
      },
      locals
    );
    const mailResult = await sendMail(
      {
        to: email,
        subject: "【株式会社シオガイ精機】資料ダウンロードURLのご案内（自動返信）",
        text: [`${company} ${name} 様`, "", "株式会社シオガイ精機の資料をダウンロードいただき、誠にありがとうございます。", "ご選択いただいた資料のダウンロードURLをお送りいたします。", "", docListText, "", "株式会社シオガイ精機｜TEL：075-963-6500"].join("\n")
      },
      locals
    );
    return new Response(JSON.stringify({ ok: true, dryRun: mailResult.dryRun, downloads: selectedDocs }), { status: 200, headers: { "Content-Type": "application/json" } });
  } catch (err) {
    console.error("[API /api/download ERROR]", err);
    return new Response(JSON.stringify({ ok: false, error: "送信処理中にエラーが発生しました。" }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
