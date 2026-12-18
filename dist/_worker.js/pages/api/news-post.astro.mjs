globalThis.process ??= {}; globalThis.process.env ??= {};
import { g as getEnv, s as sendMail } from '../../chunks/mailer_DsLgWG2x.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
const POST = async ({ request, locals }) => {
  try {
    const data = await request.json();
    const passcode = String(data.passcode || "").trim();
    const authorName = String(data.authorName || "").trim();
    const authorEmail = String(data.authorEmail || "").trim();
    const title = String(data.title || "").trim();
    const bodyText = String(data.body || "").trim();
    const dateInput = String(data.date || "").trim();
    const expectedPasscode = getEnv("NEWS_POST_PASSCODE", locals) || "shiogai2026";
    if (passcode !== expectedPasscode) {
      return new Response(JSON.stringify({ ok: false, error: "投稿パスコードが正しくありません。" }), { status: 401, headers: { "Content-Type": "application/json" } });
    }
    if (!authorName || !authorEmail || !title || !bodyText) {
      return new Response(JSON.stringify({ ok: false, error: "必須項目をすべてご入力ください。" }), { status: 400, headers: { "Content-Type": "application/json" } });
    }
    const now = /* @__PURE__ */ new Date();
    const isoDate = dateInput || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const displayDate = isoDate.replace(/-/g, ".");
    const postId = `latest-${Date.now()}`;
    const newPost = { id: postId, date: displayDate, category: "最新情報", source: "メールフォーム投稿", author: authorName, title, body: bodyText };
    const kv = locals?.runtime?.env?.NEWS_KV;
    if (kv) {
      try {
        const existingRaw = await kv.get("latest_posts");
        const existing = existingRaw ? JSON.parse(existingRaw) : [];
        await kv.put("latest_posts", JSON.stringify([newPost, ...existing].slice(0, 30)));
      } catch (kvErr) {
        console.warn("[NEWS_KV WRITE WARN]", kvErr);
      }
    }
    const ghToken = getEnv("GITHUB_TOKEN", locals);
    const ghRepo = getEnv("GITHUB_REPO", locals);
    const ghBranch = getEnv("GITHUB_BRANCH", locals) || "main";
    let githubCommitted = false;
    if (ghToken && ghRepo) {
      const slug = `${isoDate}-${postId}`;
      const mdPath = `src/content/news/${slug}.md`;
      const excerpt = bodyText.replace(/\r?\n/g, " ").slice(0, 90);
      const mdContent = ["---", `date: "${displayDate}"`, 'category: "最新情報"', 'source: "メールフォーム投稿"', `title: "${title.replace(/"/g, '\\"')}"`, `excerpt: "${excerpt.replace(/"/g, '\\"')}"`, "---", "", bodyText, ""].join("\n");
      const encoded = btoa(unescape(encodeURIComponent(mdContent)));
      const ghRes = await fetch(`https://api.github.com/repos/${ghRepo}/contents/${mdPath}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${ghToken}`, Accept: "application/vnd.github+json", "Content-Type": "application/json", "User-Agent": "shiogai-seiki-news-poster" },
        body: JSON.stringify({ message: `news: メールフォームより最新情報記事を追加 (${title})`, content: encoded, branch: ghBranch })
      });
      githubCommitted = ghRes.ok;
    }
    const adminEmail = getEnv("ADMIN_NOTIFICATION_EMAIL", locals) || "info@shiogai.co.jp";
    const recipients = Array.from(/* @__PURE__ */ new Set([adminEmail, authorEmail]));
    const mailResult = await sendMail(
      {
        to: recipients,
        subject: `【最新情報 投稿完了】${title}`,
        text: ["スタッフ専用投稿フォームより「最新情報」記事が投稿されました。", "", `【公開日】 ${displayDate}`, "【カテゴリ】 最新情報", `【投稿者】 ${authorName} (${authorEmail})`, `【タイトル】 ${title}`, "【本文】", bodyText].join("\n")
      },
      locals
    );
    return new Response(JSON.stringify({ ok: true, post: newPost, githubCommitted, dryRun: mailResult.dryRun }), { status: 200, headers: { "Content-Type": "application/json" } });
  } catch (err) {
    console.error("[API /api/news-post ERROR]", err);
    return new Response(JSON.stringify({ ok: false, error: "記事投稿処理中にエラーが発生しました。" }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
