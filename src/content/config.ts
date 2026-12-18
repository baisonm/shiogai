import { defineCollection, z } from 'astro:content';

const newsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    date: z.string(),
    category: z.enum([
      '最新情報',
      '展示会情報',
      '現場レポート',
      '設備導入',
      '自社製品',
      'お知らせ',
    ]),
    source: z.string().default('サイト更新'),
    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),
  }),
});

const solutionsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    id: z.string(),
    order: z.number().default(10),
    client: z.string(),
    tag: z.string(),
    title: z.string(),
    summary: z.string(),
    before: z.string(),
    approach: z.string(),
    after: z.string(),
  }),
});

export const collections = {
  news: newsCollection,
  solutions: solutionsCollection,
};
