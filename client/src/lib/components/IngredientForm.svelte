<script lang="ts">
    import { useIngredientState } from "#lib/states/ingredientState.svelte.ts";

    let ingredientState = useIngredientState();
    
    const addIngredient = async (e: SubmitEvent & { currentTarget: HTMLFormElement}) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        
        await ingredientState.add({
            name: String(data.get("name")),
            category: String(data.get("category"))
        });
        form.reset();
    };
</script>

<form class="w-full max-w-sm" onsubmit={addIngredient}>
  <div class="md:flex md:items-center mb-6">
    <div class="md:w-1/3">
      <label class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" for="inline-full-name">
        Ingredient Name
      </label>
    </div>
    <div class="md:w-2/3">
      <input name="name" required class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" id="name" type="text">
    </div>
  </div>
  <div class="md:flex md:items-center mb-6">
    <div class="md:w-1/3">
      <label class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" for="inline-password">
        Category
      </label>
    </div>
    <div class="md:w-2/3">
      <input name="category" class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" id="category" >
    </div>
  </div>
  <div class="md:flex md:items-center">
    <div class="md:w-1/3"></div>
    <div class="md:w-2/3">
      <button type="submit" class="shadow bg-primary-900 hover:bg-secondary-900 focus:shadow-outline focus:outline-none text-white font-bold py-2 px-4 rounded">
        Add
      </button>
    </div>
  </div>
</form>