<script lang="ts">
	import type { MediaType } from '#lib/media.ts';

	// Grey placeholder cover with the media type in the corner (real covers via TMDB come later).
	let { type, size = 'md' }: { type: MediaType; size?: 'sm' | 'md' | 'lg' } = $props();
</script>

<div class="cover {size}" aria-hidden="true">
	<span>{type}</span>
</div>

<style>
	.cover {
		position: relative;
		aspect-ratio: 2 / 3;
		background: var(--color-cover);
		border-radius: var(--radius);
		flex-shrink: 0;
	}
	.sm {
		width: 56px;
	}
	.md {
		width: 100%;
	}
	.lg {
		width: 240px;
	}
	span {
		position: absolute;
		left: 8px;
		bottom: 6px;
		font-size: 0.75rem;
		color: var(--color-muted);
	}
	.lg span {
		font-size: 0.85rem;
		left: 12px;
		bottom: 10px;
	}
</style>
