<script lang="ts">
  import { Card } from '$lib/components';
  import dogCatImg from '$lib/assets/dog-cat-classifier.png';
</script>

<h1 class="page-title">Projects</h1>
<div class="projects-grid">
    <Card title="Dog and Cat Classifier" description="A dog and cat classifier hosted on Hugging Face." image={dogCatImg} url="https://huggingface.co/spaces/mahdeenkhan/dog-cat-classifier" />
</div>

<style>
    .projects-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1rem;
        padding: 0 30px;
    }
</style>