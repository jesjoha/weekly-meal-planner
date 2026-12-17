<script lang="ts">
    import Menu from './Menu.svelte';
    import { AppBar } from '@skeletonlabs/skeleton-svelte';
    import BotToaster from './BotToaster.svelte';
    
    const title = "Weekly Meal Planner";
    
</script>


<AppBar class="toolbar">
    <AppBar.Toolbar class="grid-cols-[1fr_auto_1fr]">
        <AppBar.Lead>
            <button type="button" class="btn-icon btn-icon-lg hover:preset-tonal">
                <Menu />
            </button>
        </AppBar.Lead>
        <AppBar.Headline class="justify-center">
            <p><a href="/">{title}</a></p>
        </AppBar.Headline>
        <AppBar.Trail class="justify-end">
            <BotToaster />
        </AppBar.Trail>
    </AppBar.Toolbar>
</AppBar>
