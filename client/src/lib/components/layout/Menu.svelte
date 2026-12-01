<script lang="ts">
	import { Menu, Portal } from "@skeletonlabs/skeleton-svelte";
    import MenuIcon from '@lucide/svelte/icons/menu';
</script>

<Menu>
	<Menu.Trigger><MenuIcon class="hover:preset-tonal" /></Menu.Trigger>
	<Portal>
		<Menu.Positioner>
			<Menu.Content>
				<Menu.Item value="ingredients">
					<Menu.ItemText><a href="/ingredients">Ingredients</a></Menu.ItemText>
				</Menu.Item>
				<Menu.Item value="recipes">
					<Menu.ItemText><a href="/recipes">Recipes</a></Menu.ItemText>
				</Menu.Item>
				<Menu.Item value="meal-plans">
					<Menu.ItemText><a href="/meal-plans">Meal Plans</a></Menu.ItemText>
				</Menu.Item>
                <Menu.Separator />
				<Menu.Item value="export">
					<Menu.ItemText>Export</Menu.ItemText>
				</Menu.Item>
			</Menu.Content>
		</Menu.Positioner>
	</Portal>
</Menu>