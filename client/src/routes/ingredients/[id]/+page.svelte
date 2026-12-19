<script lang="ts">
    import { useIngredientState } from "#lib/states/ingredientState.svelte.ts";
    import type { Ingredient } from "#lib/types.ts";

    const ingredientState = useIngredientState();
    let { data } = $props();

    let ingredient = $state<Ingredient | undefined>();
    let inputName = $state("");
    let inputCategory = $state("");


    const getIngredient = async () => {
        if (isNaN(Number(data.id))) {
            return;
        }
        ingredient = await ingredientState.getOne(Number(data.id));
        inputName = ingredient?.name ?? "";
        inputCategory = ingredient?.category ?? "";
    }

    const updateIngredient = async (e: SubmitEvent & { currentTarget: HTMLFormElement }) => {
        e.preventDefault();
        if (isNaN(Number(data.id))) {
            return;
        }
        ingredient = await ingredientState.update(Number(data.id), {
            name: inputName,
            category: inputCategory
        });
    };

    $effect(() => {
        getIngredient();
    });
</script>

{#if ingredient}
  <h1>Ingredient:</h1>
  <div class="ingredient-card">
    <h3>Name: {ingredient.name}</h3>
    <p>Category: {ingredient.category}</p>
  </div>
  <h2>Edit ingredient:</h2>
  <form class="w-full max-w-sm" onsubmit={updateIngredient}>
    <div class="md:flex md:items-center mb-6">
      <div class="md:w-1/3">
        <label class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" for="ingredient-name">
          Ingredient Name
        </label>
      </div>
      <div class="md:w-2/3">
        <input name="ingredient-name" required bind:value={inputName} class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" id="ingredient-name" type="text">
      </div>
    </div>
    <div class="md:flex md:items-center mb-6">
      <div class="md:w-1/3">
        <label class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" for="ingredient-category">
          Category
        </label>
      </div>
      <div class="md:w-2/3">
        <input name="ingredient-category" bind:value={inputCategory} class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" id="ingredient-category" >
      </div>
    </div>
    <div class="md:flex md:items-center">
      <div class="md:w-1/3"></div>
      <div class="md:w-2/3">
        <button type="submit" class="planner-button">
          Update
        </button>
      </div>
    </div>
  </form>
{:else}
  <h3>No ingredient with that id..</h3>
{/if}