<script lang="ts">
    let { ingredient } = $props();

</script>
<div class="ingredient-card">
    <h3>{ingredient.name}</h3>
    <p>Category: {ingredient.category}</p>
</div>