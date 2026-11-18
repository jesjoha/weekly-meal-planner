<script lang="ts">
    import Navigation from './Navigation.svelte';
    import { AppBar } from '@skeletonlabs/skeleton-svelte';
    import MenuIcon from '@lucide/svelte/icons/menu';
    import BotOff from '@lucide/svelte/icons/bot-off';
    const title = "Weekly Meal Planner";
    
</script>

<header>
    <AppBar>
        <AppBar.Toolbar class="toolbar">
            <AppBar.Lead>
                <button type="button" class="btn-icon btn-icon-lg hover:preset-tonal">
                    <MenuIcon />
                </button>
            </AppBar.Lead>
            <AppBar.Headline class="justify-center">
                <p><a href="/">{title}</a></p>
            </AppBar.Headline>
            <AppBar.Trail class="justify-end">
                <button type="button" class="btn-icon hover:preset-tonal">
                    <BotOff class="size-6" />
                </button>
            </AppBar.Trail>
        </AppBar.Toolbar>
    </AppBar>
    <div class="header-content">
        <p class="text-3xl font-bold justify-end"><a href="/"> {title} </a></p>
        <Navigation />
    </div>
</header>