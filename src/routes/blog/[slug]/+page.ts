// src/routes/blog/[slug]/+page.ts
import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';
import { getPost, getPosts } from '$lib/posts';

export const load: PageLoad = async ({ params }) => {
  const post = await getPost(params.slug);
  if (!post) error(404, 'Post not found');
  return post;
};

// Only needed if you prerender (e.g. adapter-static / GitHub Pages)
export const prerender = true;
export const entries: EntryGenerator = () =>
  getPosts().map((p) => ({ slug: p.slug }));