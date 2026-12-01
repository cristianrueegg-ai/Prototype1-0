<script lang="ts">
	import type { Snippet } from 'svelte';

	// Label + input slot + error/hint text. The input itself is passed as children and should use
	// id={id} and aria-describedby="{id}-error" when there is an error.
	let {
		id,
		label,
		error,
		hint,
		children
	}: { id: string; label: string; error?: string; hint?: string; children: Snippet } = $props();
</script>

<div class="field">
	<label for={id}>{label}</label>
	{@render children()}
	{#if error}
		<p class="error" id="{id}-error">{error}</p>
	{:else if hint}
		<p class="hint muted">{hint}</p>
	{/if}
</div>

<style>
	.field {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	label {
		font-weight: 600;
	}
	p {
		margin: 0;
		font-size: 0.9rem;
	}
	.error {
		color: var(--color-error);
	}
</style>
