<script lang="ts">
    import { useIngredientState } from "#lib/states/ingredientState.svelte.ts";
    import type { Ingredient } from "#lib/types.ts";

    const ingredientState = useIngredientState();
    let { data } = $props();

    let ingredient = $state<Ingredient | undefined>();

    const getIngredient = async () => {
        ingredient = await ingredientState.getOne(Number(data.id));
    }

    const updateIngredient = async (e: SubmitEvent & { currentTarget: HTMLFormElement }) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);

        await ingredientState.update(Number(data.id), {
            name: String(formData.get("name")),
            category: String(formData.get("category"))
        });
        form.reset();
    };

    $effect(() => {
        getIngredient();
    });
</script>

<h1>{ingredient?.name ?? "No such ingredient.."}</h1>