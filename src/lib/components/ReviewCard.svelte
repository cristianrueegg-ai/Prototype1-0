<script lang="ts">
	import Stars from './Stars.svelte';
	import type { Review } from '#lib/media.ts';

	let { review, isOwn = false }: { review: Review; isOwn?: boolean } = $props();
</script>

<article class="review" class:own={isOwn}>
	<header>
		<strong>{review.user}{isOwn ? ' (du)' : ''}</strong>
		<Stars value={review.stars} />
	</header>
	{#if review.comment}
		<p>{review.comment}</p>
	{:else}
		<p class="muted">Ohne Kommentar</p>
	{/if}
</article>

<style>
	.review {
		padding: 12px 14px;
		border: 1.5px solid var(--color-border-light);
		border-radius: var(--radius);
	}
	.own {
		border-color: var(--color-border);
		background: var(--color-surface);
	}
	header {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	p {
		margin: 4px 0 0;
	}
</style>
