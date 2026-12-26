<script lang="ts">
    import type { NewRecipe } from "#lib/types.ts";

    let {
      initial,
      submitLabel = "Save",
      onSubmit
    } : {
      initial?: NewRecipe;
      submitLabel?: string;
      onSubmit: (values: NewRecipe) => Promise<void> | void;
    } = $props();

    const isEdit = $derived(initial !== undefined);

    
    let recipeName = $state("");
    let recipeInstructions = $state("");
    let recipeServings = $state(4);
    let recipePrepTime = $state(30);
    
    $effect(() => {
        if (initial) {
            recipeName = initial.name;
            recipeInstructions = initial.instructions;
            recipeServings = initial.defaultServings;
            recipePrepTime = initial.prepMinutes;
        }
    });

    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();

        await onSubmit({
            name: recipeName,
            instructions: recipeInstructions,
            defaultServings: recipeServings,
            prepMinutes: recipePrepTime
        });
        if (!isEdit) {
            recipeName = "";
            recipeInstructions = "";
            recipeServings = 4;
            recipePrepTime = 30;
        }
    }
</script>

<form class="w-full max-w-sm" onsubmit={handleSubmit}>
  <div class="md:flex md:items-center mb-6">
    <div class="md:w-1/3">
      <label class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" for="recipe-name">
        Recipe Name
      </label>
    </div>
    <div class="md:w-2/3">
      <input name="recipe-name" bind:value={recipeName} required class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" id="recipe-name" type="text">
    </div>
  </div>
  <div class="md:flex md:items-center mb-6">
    <div class="md:w-1/3">
      <label class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" for="recipe-instructions">
        Instructions
      </label>
    </div>
    <div class="md:w-2/3">
      <input name="recipe-instructions" bind:value={recipeInstructions} class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" id="recipe-instructions" >
    </div>
  </div>
  <div class="md:flex md:items-center mb-6">
    <div class="md:w-1/3">
      <label class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" for="recipe-servings">
        Nr of servings
      </label>
    </div>
    <div class="md:w-2/3">
      <input name="recipe-servings" bind:value={recipeServings} class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" id="recipe-servings" >
    </div>
  </div>
  <div class="md:flex md:items-center mb-6">
    <div class="md:w-1/3">
      <label class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" for="recipe-preptime">
        Prep-time
      </label>
    </div>
    <div class="md:w-2/3">
      <input name="recipe-preptime" bind:value={recipePrepTime} class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" id="recipe-preptime" >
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