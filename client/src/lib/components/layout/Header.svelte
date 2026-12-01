<script lang="ts">
    import Menu from './Menu.svelte';
    import { AppBar } from '@skeletonlabs/skeleton-svelte';
    import BotOff from '@lucide/svelte/icons/bot-off';
    const title = "Weekly Meal Planner";
    
</script>


<AppBar>
    <AppBar.Toolbar class="toolbar">
        <AppBar.Lead>
            <button type="button" class="btn-icon btn-icon-lg hover:preset-tonal">
                <Menu />
            </button>
        </AppBar.Lead>
        <AppBar.Headline class="justify-center">
            <p><a href="/">{title}</a></p>
        </AppBar.Headline>
        <AppBar.Trail class="justify-end">
            <button type="button" class="btn-icon">
                <BotOff class="size-6" />
            </button>
        </AppBar.Trail>
    </AppBar.Toolbar>
</AppBar>
