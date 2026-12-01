<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		title,
		back,
		subtitle,
		children
	}: { title: string; back?: string; subtitle?: string; children?: Snippet } = $props();
</script>

<div class="page-header">
	<div class="title-row">
		{#if back}
			<a class="back" href={back} aria-label="Zurück">‹</a>
		{/if}
		<h1>{title}</h1>
		{#if children}
			<div class="actions">{@render children()}</div>
		{/if}
	</div>
	{#if subtitle}
		<p class="muted subtitle">{subtitle}</p>
	{/if}
</div>

<style>
	.page-header {
		padding: 32px 0 20px;
	}
	.title-row {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	.back {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		border-radius: 50%;
		color: var(--color-text);
		font-size: 1.8rem;
		line-height: 1;
		text-decoration: none;
	}
	.back:hover {
		background: var(--color-surface);
	}
	.actions {
		margin-left: auto;
		display: flex;
		gap: 8px;
	}
	.subtitle {
		margin: 6px 0 0;
	}
</style>
