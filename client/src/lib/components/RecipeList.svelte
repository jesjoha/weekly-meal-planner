<script lang="ts">
    import { useRecipeState } from '#lib/states/recipeState.svelte.ts';
    import RecipeItem from '#lib/components/RecipeItem.svelte';

    const recipeState = useRecipeState();

    $effect(() => {
        recipeState.getAll();
    });
</script>

{#if recipeState.recipes.length > 0}
    <ul>
        {#each recipeState.recipes as recipe}
            <li>
                <a href="/recipes/{recipe.id}">
                    <RecipeItem {recipe} />
                </a>
            </li>
        {/each}
    </ul>
{:else}
    <p>No recipes found.</p>
{/if}