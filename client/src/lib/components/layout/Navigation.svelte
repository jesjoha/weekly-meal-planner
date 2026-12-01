<script lang="ts">
    const links = [
        { href: "/", text: "Home" },
        { href: "/recipes", text: "Recipes" },
        { href: "/meal-plans", text: "Meal Plans" }
    ];
</script>

<nav class=" bg-gray-800 text-white p-4 container mx-auto flex justify-center items-center">
    <div>
        <ul class="flex space-x-4">
            {#each links as link}
                <li><a href={link.href} class="hover:underline">{link.text}</a></li>
            {/each}
        </ul>
    </div>
</nav>