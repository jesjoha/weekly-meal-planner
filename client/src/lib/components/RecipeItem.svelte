<script lang="ts">

    const { recipe } = $props();

</script>

<div class="recipe-card">
    <h3>{recipe.name}</h3>
    <p>Instructions: {recipe.instructions}</p>
    <p>Servings: {recipe.defaultServings}</p>
    <p>Prep Time: {recipe.prepMinutes} minutes</p>
</div>