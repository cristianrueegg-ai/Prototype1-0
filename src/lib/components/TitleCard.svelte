<script lang="ts">
	import Cover from './Cover.svelte';
	import { formatScore, type TitleSummary } from '#lib/media.ts';

	// Cover card for grids and the "Top 20" row. `rank` adds "1." in front of the name.
	let { title, rank }: { title: TitleSummary; rank?: number } = $props();
</script>

<a class="card" href="/titel/{title.id}">
	<Cover type={title.type} />
	<span class="name">{rank ? `${rank}. ` : ''}{title.name}</span>
	<span class="score">★ {formatScore(title.avg)}</span>
</a>

<style>
	.card {
		display: flex;
		flex-direction: column;
		gap: 4px;
		color: inherit;
		text-decoration: none;
	}
	.card :global(.cover) {
		margin-bottom: 6px;
		transition: transform 0.15s;
	}
	.card:hover :global(.cover) {
		transform: translateY(-3px);
	}
	.card:hover .name {
		text-decoration: underline;
	}
	.name {
		font-weight: 700;
	}
	.score {
		color: var(--color-muted);
		font-size: 0.9rem;
	}
</style>
