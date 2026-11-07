<script lang="ts">
    type CardProps = {
        title: string;
        description: string;
        image: string;
        url: string | undefined;
    };
    let { title, description, image, url }: CardProps = $props();
</script>

<div class="card">
    <img src={image} alt={title} class="card__image" />
    <div class="card__content">
        {#if url}
            <a href={url} target="_blank" rel="noopener noreferrer">
                <h2 class="card__title">{title}</h2>
            </a> 
        {:else}
            <h2 class="card__title">{title}</h2>
        {/if}
        <p class="card__description">{description}</p>
    </div>
</div>

<style>
    .card {
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 0 12px rgba(0, 0, 0, 0.2);
        transition: transform 0.2s;
        display: flex;
        flex-flow: column nowrap;
        align-items: flex-start;
        justify-content: center;
        width: max-content;
    }
    .card__content {
        padding: 0 1rem;
    }
</style>