<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import TopNav from '#lib/components/TopNav.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>FriendLibrary</title>
</svelte:head>

<TopNav userName={data.user.name} />

<main class="container">
	{@render children()}
</main>

<style>
	main {
		padding-bottom: 64px;
	}
</style>
