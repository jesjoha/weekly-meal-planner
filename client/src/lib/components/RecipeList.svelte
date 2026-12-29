<script lang="ts">
    import { useRecipeState } from '#lib/states/recipeState.svelte.ts';
    import RecipeItem from '#lib/components/RecipeItem.svelte';

    const EMPTY_DELAY_MS = 4000;
    const recipeState = useRecipeState();

    // Pending until the effect runs, so "No recipes found." never flashes first
    let loading = $state<Promise<void>>(new Promise(() => {}));

    const load = async () => {
        const minimumWait = new Promise((resolve) => setTimeout(resolve, EMPTY_DELAY_MS));
        const recipes = await recipeState.getAll();
        if (recipes.length === 0) await minimumWait;
    };

    $effect(() => {
        loading = load();
    });
</script>

{#if recipeState.recipes.length > 0}
    <ul>
        {#each recipeState.recipes as recipe (recipe.id)}
            <li>
                <a href="/recipes/{recipe.id}">
                    <RecipeItem {recipe} />
                </a>
            </li>
        {/each}
    </ul>
{:else}
    {#await loading}
        <div class="space-y-4" role="status" aria-label="Loading recipes">
            <div class="placeholder animate-pulse"></div>
            <div class="grid grid-cols-4 gap-4">
                <div class="placeholder animate-pulse"></div>
                <div class="placeholder animate-pulse"></div>
                <div class="placeholder animate-pulse"></div>
                <div class="placeholder animate-pulse"></div>
            </div>
            <div class="placeholder animate-pulse"></div>
            <div class="placeholder animate-pulse"></div>
        </div>
    {:then}
        <p>No recipes found.</p>
    {:catch}
        <p>Could not load recipes.</p>
    {/await}
{/if}
