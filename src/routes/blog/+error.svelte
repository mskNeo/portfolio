<script lang="ts">
  import { page } from '$app/state';
</script>

<svelte:head><title>{page.status} | Blog</title></svelte:head>

{#if page.status === 404}
  <h1>Post not found</h1>
  <p>That post doesn't exist or has been moved.</p>
{:else}
  <h1>Something went wrong</h1>
  <p>{page.error?.message}</p>
{/if}

<a href="/blog">← Back to all posts</a>