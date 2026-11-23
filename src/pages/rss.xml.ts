import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticles } from '../lib/articles';

export async function GET(context: APIContext) {
  const articles = await getArticles();
  return rss({
    title: 'L1NE articles',
    description: 'Research notes, design documents and retrospectives from L1NE, an independent research lab.',
    site: context.site!,
    items: articles.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      author: data.author,
      categories: [data.program],
      link: `/articles/${id}/`,
    })),
  });
}
