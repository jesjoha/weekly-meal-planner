# One form component for adding and updating ingredients

Yes, one form component can handle both adding and updating. The simplest way is to make the form "dumb": it doesn't import `ingredientState` or know whether it's adding or updating. It collects the values and passes them to an `onSubmit` prop. Each page decides what that function does.

`IngredientForm.svelte`:

```svelte
<script lang="ts">
    import type { NewIngredient } from "#lib/types.ts";

    let {
        initial = { name: "", category: "" },
        submitLabel = "Save",
        onSubmit
    }: {
        initial?: NewIngredient;
        submitLabel?: string;
        onSubmit: (values: NewIngredient) => Promise<void> | void;
    } = $props();

    let inputName = $state("");
    let inputCategory = $state("");

    $effect(() => {
        inputName = initial.name;
        inputCategory = initial.category;
    });

    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        await onSubmit({ name: inputName, category: inputCategory });
    };
</script>

<form onsubmit={handleSubmit}>
    <!-- your inputs with bind:value={inputName} / bind:value={inputCategory} -->
    <button type="submit" class="planner-button">{submitLabel}</button>
</form>
```

**Update page:**

```svelte
<IngredientForm
    initial={ingredient}
    submitLabel="Update"
    onSubmit={async (values) => {
        ingredient = await ingredientState.update(ingredient.id, values);
    }}
/>
```

**Add page / list:**

```svelte
<IngredientForm
    submitLabel="Add"
    onSubmit={(values) => ingredientState.add(values)}
/>
```

## Things to watch for

- **Clearing the form after adding:** after a successful add you probably want the fields emptied, but not after an update. One way: have the form clear its fields when `onSubmit` succeeds, but only if no `initial` was passed in.
- **Errors:** if `onSubmit` throws (for example, the server rejects the request), the `await` in the form lets you catch it in one place and show a message.
- **Category:** your add and update calls both take `NewIngredient`, so the same form shape works for both. If they ever need different fields, that's when to split the form back into two components.

The same pattern would work for `RecipeForm` too.
