<script lang="ts">
    type CardProps = {
        title: string;
        description?: string;
        datetime?: string;
        image?: string;
        url?: string;
    };
    let { title, description, image, url, datetime }: CardProps = $props();
</script>

{#if url}
    <a href={url} target="_blank" rel="noopener noreferrer">
        <div class="card">
            {#if image != null}
                <img src={image} alt={title} class="card__image" /> 
            {/if}
            <div class="card__content">
                <h2 class="card__title">{title}</h2>
                {#if datetime != null}
                    <time datetime={datetime}>{new Date(datetime).toLocaleDateString('en-US', { dateStyle: 'long' })}</time>
                {/if}
                <p class="card__description">{description}</p>
            </div>
        </div>
    </a> 
{:else}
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
{/if}

<style>
    a {
        text-decoration: none;
        color: inherit;
    }
    .card {
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 0 12px rgba(0, 0, 0, 0.25);
        transition: transform 0.2s;
        display: flex;
        flex-flow: column nowrap;
        align-items: flex-start;
        justify-content: center;
        width: 100%;
        max-width: 500px;
    }
    .card__image {
        width: 100%;
        height: auto;
        display: block;
    }
    .card__content {
        padding: 0 1rem;
    }
</style>