<script lang="ts">
    import { useRecipeState } from '#lib/states/recipeState.svelte.ts';
    import RecipeForm from '#lib/components/RecipeForm.svelte';
    import RecipeList from '#lib/components/RecipeList.svelte';

    const recipeState = useRecipeState();
</script>

<h2>Welcome to the Recipes Page</h2>

<h2>Add new recipe:</h2>
<RecipeForm submitLabel="Add Recipe" onSubmit={async (values) => {
    await recipeState.add(values);
}} />
<RecipeList />