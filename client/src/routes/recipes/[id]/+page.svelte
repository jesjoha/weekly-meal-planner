<script lang="ts">
    import RecipeItem from "#lib/components/RecipeItem.svelte";
    import { useRecipeState } from "#lib/states/recipeState.svelte.ts";
    import type { Recipe } from "#lib/types.ts";

    const recipeState = useRecipeState();

    let { data } = $props();
    let recipe = $state<Recipe | undefined>();
    let errormsg = $state("");

    const getRecipe = async () => {
        if (isNaN(Number(data.id))) {
            errormsg = `Unable to load recipe with id ${data.id}.`;
            return;
        }
        try {
            recipe = await recipeState.getOne(Number(data.id));
        } catch (e: any) {
            errormsg = e.message;            
        }
    };

    $effect(() => {
        errormsg = "";
        getRecipe();
    });
</script>

<h1>Recipe</h1>
{#if recipe}
    <RecipeItem {recipe} />
{:else}
    <p>{errormsg}</p>
{/if}