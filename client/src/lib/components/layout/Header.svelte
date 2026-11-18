<script lang="ts">
    import Navigation from './Navigation.svelte';
    import { AppBar } from '@skeletonlabs/skeleton-svelte';
    import MenuIcon from '@lucide/svelte/icons/menu';
    const title = "Weekly Meal Planner";
    
</script>

<header>
    <AppBar>
        <AppBar.Toolbar>
            <AppBar.Lead>

            </AppBar.Lead>
        </AppBar.Toolbar>
    </AppBar>
    <div class="header-content">
        <p class="text-3xl font-bold justify-end"><a href="/"> {title} </a></p>
        <Navigation />
    </div>
</header>