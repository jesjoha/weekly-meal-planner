<script lang="ts">
    import { useIngredientState } from "#lib/states/ingredientState.svelte.ts";
    import type { Ingredient, NewIngredient } from "#lib/types.ts";

    let { 
      initial,
      submitLabel = "Save",
      onSubmit
    } : {
      initial?: NewIngredient;
      submitLabel?: string;
      onSubmit: (values: NewIngredient) => Promise<void> | void;
    } = $props();

    const isEdit = $derived(initial !== undefined);

    let inputName = $state("");
    let inputCategory = $state("");
    
    $effect(() => {
      inputName = initial?.name ?? "";
      inputCategory = initial?.category ?? "";
    });

    const handleSubmit = async (e: SubmitEvent) => {
      e.preventDefault();
      const response = await onSubmit({
        name: inputName,
        category: inputCategory
      });
      if (!isEdit) {
        inputName = "";
        inputCategory = "";
      }
    }

</script>

<form class="w-full max-w-sm" onsubmit={handleSubmit}>
  <div class="md:flex md:items-center mb-6">
    <div class="md:w-1/3">
      <label class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" for="ingredient-name">
        Ingredient Name
      </label>
    </div>
    <div class="md:w-2/3">
      <input name="ingredient-name" bind:value={inputName} required class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" id="ingredient-name" type="text">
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
        {submitLabel}
      </button>
    </div>
  </div>
</form>