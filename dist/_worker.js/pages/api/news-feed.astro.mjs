globalThis.process ??= {}; globalThis.process.env ??= {};
export { renderers } from '../../renderers.mjs';

const prerender = false;
const GET = async ({ locals }) => {
  try {
    const kv = locals?.runtime?.env?.NEWS_KV;
    let posts = [];
    if (kv) {
      const raw = await kv.get("latest_posts");
      if (raw) posts = JSON.parse(raw);
    }
    return new Response(JSON.stringify({ ok: true, posts }), { status: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[API /api/news-feed ERROR]", err);
    return new Response(JSON.stringify({ ok: true, posts: [] }), { status: 200, headers: { "Content-Type": "application/json" } });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
