globalThis.process ??= {}; globalThis.process.env ??= {};
import { g as getEnv, s as sendMail } from '../../chunks/mailer_DsLgWG2x.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
const INQUIRY_LABELS = {
  machining: "部品加工のお見積り（図面あり）",
  fa: "FA装置・自動機・課題解決のご相談（図面なし）",
  original: "自社製品（Shuman・洗浄機）について",
  recruit: "採用へのご応募・工場見学",
  other: "その他のお問い合わせ"
};
const POST = async ({ request, locals }) => {
  try {
    const formData = await request.formData();
    const inquiryType = String(formData.get("inquiryType") || "other");
    const company = String(formData.get("company") || "").trim();
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const file = formData.get("drawingFile");
    if (!name || !email || !phone || !message) {
      return new Response(JSON.stringify({ ok: false, error: "必須項目をすべてご入力ください。" }), { status: 400, headers: { "Content-Type": "application/json" } });
    }
    let attachmentInfo = "なし";
    if (file && file instanceof File && file.size > 0) {
      if (file.size > 10 * 1024 * 1024) {
        return new Response(JSON.stringify({ ok: false, error: "添付ファイルは10MB以内にしてください。" }), { status: 400, headers: { "Content-Type": "application/json" } });
      }
      attachmentInfo = `${file.name} (${Math.round(file.size / 1024)} KB)`;
    }
    const typeLabel = INQUIRY_LABELS[inquiryType] || inquiryType;
    const adminEmail = getEnv("ADMIN_NOTIFICATION_EMAIL", locals) || "info@shiogai.co.jp";
    await sendMail(
      {
        to: adminEmail,
        replyTo: email,
        subject: `【Webお問い合わせ】${typeLabel}｜${company || name}様`,
        text: ["Webサイトのお問い合わせフォームより新規のお問い合わせがありました。", "", `【お問い合わせ種別】 ${typeLabel}`, `【貴社名】 ${company || "（未記入）"}`, `【ご担当者名】 ${name}`, `【メールアドレス】 ${email}`, `【電話番号】 ${phone}`, `【添付ファイル】 ${attachmentInfo}`, "【ご相談内容】", message].join("\n")
      },
      locals
    );
    const mailResult = await sendMail(
      {
        to: email,
        subject: "【株式会社シオガイ精機】お問い合わせを受け付けました（自動返信）",
        text: [`${company ? company + "\n" : ""}${name} 様`, "", "この度は株式会社シオガイ精機へお問い合わせいただき、誠にありがとうございます。", "以下の内容でお問い合わせを受け付けいたしました。通常1〜2営業日以内に担当者よりご連絡いたします。", "", `【お問い合わせ種別】 ${typeLabel}`, `【貴社名】 ${company || "（未記入）"}`, `【ご担当者名】 ${name}`, `【メールアドレス】 ${email}`, `【電話番号】 ${phone}`, `【添付ファイル】 ${attachmentInfo}`, "【ご相談内容】", message, "", "株式会社シオガイ精機｜TEL：075-963-6500"].join("\n")
      },
      locals
    );
    return new Response(JSON.stringify({ ok: true, dryRun: mailResult.dryRun, message: "お問い合わせを受け付けました。" }), { status: 200, headers: { "Content-Type": "application/json" } });
  } catch (err) {
    console.error("[API /api/contact ERROR]", err);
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
