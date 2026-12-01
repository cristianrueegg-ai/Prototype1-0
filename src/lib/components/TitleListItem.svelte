<script lang="ts">
	import Cover from './Cover.svelte';
	import { formatScore, type TitleSummary } from '#lib/media.ts';

	// Row with a small cover: "Frieren / Anime · Fantasy · ★ 4.4"
	let { title }: { title: TitleSummary } = $props();
</script>

<a class="item" href="/titel/{title.id}">
	<Cover type={title.type} size="sm" />
	<span class="text">
		<span class="name">{title.name}</span>
		<span class="muted">{title.type} · {title.genre} · ★ {formatScore(title.avg)}</span>
	</span>
</a>

<style>
	.item {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 12px 0;
		border-bottom: 1px solid var(--color-border-light);
		color: inherit;
		text-decoration: none;
	}
	.item:hover .name {
		text-decoration: underline;
	}
	.text {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.name {
		font-weight: 700;
	}
	.muted {
		font-size: 0.9rem;
	}
</style>
