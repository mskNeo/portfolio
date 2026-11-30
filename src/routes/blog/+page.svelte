<!-- src/routes/blog/+page.svelte -->
<script lang="ts">
    import type { PageData } from './$types';
    let { data }: { data: PageData } = $props();
</script>

<svelte:head><title>Blog</title></svelte:head>

<h1 class="page-title">Blog</h1>
{#each data.posts as { slug, meta }}
  <article>
    <h2><a href="/blog/{slug}">{meta.title}</a></h2>
    <time datetime={meta.date}>{new Date(meta.date).toLocaleDateString('en-US', { dateStyle: 'long' })}</time>
    <p>{meta.description}</p>
  </article>
{:else}
  <p>No posts yet.</p>
{/each}