<!-- src/routes/blog/+page.svelte -->
<script lang="ts">
  import Card from '$lib/components/Card.svelte';
    import type { PageData } from './$types'
    let { data }: { data: PageData } = $props();
</script>

<svelte:head><title>Blog</title></svelte:head>

<h1 class="page-title">Blog</h1>
{#each data.posts as { slug, meta }}
    <Card 
        title={meta.title} 
        datetime={meta.date}
        url={`/blog/${slug}`} />
{:else}
  <p>No posts yet.</p>
{/each}