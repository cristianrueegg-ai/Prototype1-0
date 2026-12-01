<script lang="ts">
	import type { Snippet } from 'svelte';

	// Pill-shaped filter link (e.g. "Film", "Serie"). The active chip is filled black.
	let { href, active = false, children }: { href: string; active?: boolean; children: Snippet } =
		$props();
</script>

<a class="chip" class:active {href} aria-current={active ? 'true' : undefined}>
	{@render children()}
</a>

<style>
	.chip {
		display: inline-flex;
		align-items: center;
		min-height: 34px;
		padding: 0 16px;
		border: 1.5px solid var(--color-border);
		border-radius: var(--radius-pill);
		color: var(--color-text);
		text-decoration: none;
		font-size: 0.9rem;
	}
	.chip:hover {
		border-color: var(--color-text);
	}
	.active {
		background: var(--color-text);
		border-color: var(--color-text);
		color: #fff;
	}
</style>
