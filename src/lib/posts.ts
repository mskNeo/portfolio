// src/lib/posts.ts
import type { Component } from 'svelte';

export interface PostMeta {
  title: string;
  date: string;
  description: string;
  published?: boolean;
}

export interface PostSummary {
  slug: string;
  meta: PostMeta;
}

// Eager + metadata only: the list page doesn't bundle every post's content
const metas = import.meta.glob<PostMeta>('/src/posts/*.md', {
  eager: true,
  import: 'metadata'
});
console.log("meta", metas);
const mods = import.meta.glob('/src/posts/*.md', { eager: true });
console.log(Object.keys(mods['/src/posts/hello-world.md'] as object));
// Lazy: full post components load only when requested
const loaders = import.meta.glob<{ default: Component; metadata: PostMeta }>(
  '/src/posts/*.md'
);

const slugFromPath = (path: string) =>
  path.split('/').pop()!.replace(/\.md$/, '');

export function getPosts(): PostSummary[] {
  return Object.entries(metas)
    .map(([path, meta]) => ({ slug: slugFromPath(path), meta }))
    .filter((p) => p.meta.published)
    .sort((a, b) => +new Date(b.meta.date) - +new Date(a.meta.date));
}

export async function getPost(slug: string) {
  const loader = loaders[`/src/posts/${slug}.md`];
  if (!loader) return null;

  const mod = await loader();
  if (!mod.metadata.published) return null;

  return { content: mod.default, meta: mod.metadata };
}