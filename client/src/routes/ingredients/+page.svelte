<script lang="ts">
    import IngredientList from '#lib/components/IngredientList.svelte';
    import IngredientForm from '#lib/components/IngredientForm.svelte';
    import { useIngredientState } from '#lib/states/ingredientState.svelte.ts';

    const ingredientState = useIngredientState();

</script>

<h2>Welcome to the Ingredients Page</h2>

<h2>Add new ingredient:</h2>
<IngredientForm submitLabel="Add" onSubmit={(values) => ingredientState.add(values)}/>
<h2>Ingredients</h2>
<IngredientList />