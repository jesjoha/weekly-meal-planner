<script lang="ts">
    let { ingredient } = $props();

</script>
<div class="ingredient-card">
    <h3><a href="/ingredients/{ingredient.id}">{ingredient.name}</a></h3>
    <p>Category: {ingredient.category}</p>
</div>