<script lang="ts">
    import { useIngredientState } from "#lib/states/ingredientState.svelte.ts";
    import type { Ingredient } from "#lib/types.ts";
    import IngredientItem from "#lib/components/IngredientItem.svelte";
    import IngredientForm from "#lib/components/IngredientForm.svelte";
    import { updated } from "$app/state";

    const ingredientState = useIngredientState();
    let { data } = $props();

    let ingredient = $state<Ingredient | undefined>();

    const getIngredient = async () => {
        if (isNaN(Number(data.id))) {
            return;
        }
        ingredient = await ingredientState.getOne(Number(data.id));
    }

    $effect(() => {
        getIngredient();
    });
</script>

{#if ingredient}
  <h1>Ingredient:</h1>
  <IngredientItem {ingredient} />
  
  <h2>Edit ingredient:</h2>
  <IngredientForm initial={ingredient} submitLabel="Update" onSubmit={(values) => ingredientState.update(Number(data.id), values)}/>
  
{:else}
  <h3>No ingredient with that id..</h3>
{/if}