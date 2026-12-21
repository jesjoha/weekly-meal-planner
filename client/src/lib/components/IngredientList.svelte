<script lang="ts">
import { useIngredientState } from '#lib/states/ingredientState.svelte.ts';
import IngredientItem from '#lib/components/IngredientItem.svelte';

const ingredientState = useIngredientState();

const getIngredients = async () => {
    await ingredientState.getAll();
};

$effect(() => {
    getIngredients();
});
</script>

{#if ingredientState.ingredients.length > 0}
    <ul>
        {#each ingredientState.ingredients as ingredient}
            <li>
                <a href="/ingredients/{ingredient.id}"><IngredientItem {ingredient} /></a>
            </li>
        {/each}
    </ul>
{:else}
    <p>No ingredients found.</p>
{/if}