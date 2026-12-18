import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = async ({ locals }) => {
  try {
    const kv = (locals as Record<string, any> | undefined)?.runtime?.env?.NEWS_KV;
    let posts: unknown[] = [];
    if (kv) {
      const raw = await kv.get('latest_posts');
      if (raw) posts = JSON.parse(raw);
    }
    return new Response(JSON.stringify({ ok: true, posts }), { status: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('[API /api/news-feed ERROR]', err);
    return new Response(JSON.stringify({ ok: true, posts: [] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }
};
