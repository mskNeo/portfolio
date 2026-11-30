// src/routes/blog/+page.ts
import type { PageLoad } from './$types';
import { getPosts } from '$lib/posts';
export const load: PageLoad = () => ({ posts: getPosts() });

