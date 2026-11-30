<!-- src/routes/blog/[slug]/+page.svelte -->
<script lang="ts">
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<svelte:head>
  <title>{data.meta.title}</title>
  <meta name="description" content={data.meta.description} />
</svelte:head>

<article>
  <h1>{data.meta.title}</h1>
  <time datetime={data.meta.date}>{new Date(data.meta.date).toLocaleDateString('en-US', { dateStyle: 'long' })}</time>
  <data.content />
</article>