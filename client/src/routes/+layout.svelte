<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	import Header from '#lib/components/layout/Header.svelte';

	let { children }: LayoutProps = $props();
</script>


<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<main class="flex flex-col min-h-screen">
	<Header />
	<div class="grow container mx-auto p-4">
		{@render children()}
	</div>
</main>

