<script lang="ts">
	import type { Snippet } from 'svelte';

	// Success or error message box. Errors are announced immediately by screen readers (role="alert").
	let { kind = 'success', children }: { kind?: 'success' | 'error'; children: Snippet } = $props();
</script>

<div class="notice {kind}" role={kind === 'error' ? 'alert' : 'status'}>
	<span class="icon" aria-hidden="true">{kind === 'error' ? '!' : '✓'}</span>
	<div>{@render children()}</div>
</div>

<style>
	.notice {
		display: flex;
		align-items: flex-start;
		gap: 10px;
		padding: 12px 16px;
		border-radius: var(--radius);
		margin-bottom: 20px;
	}
	.success {
		background: var(--color-success-bg);
		color: var(--color-success);
	}
	.error {
		background: var(--color-error-bg);
		color: var(--color-error);
	}
	.icon {
		display: grid;
		place-items: center;
		width: 22px;
		height: 22px;
		border-radius: 50%;
		color: #fff;
		font-size: 0.8rem;
		font-weight: 700;
		flex-shrink: 0;
	}
	.success .icon {
		background: var(--color-success);
	}
	.error .icon {
		background: var(--color-error);
	}
	.notice :global(a) {
		color: inherit;
		font-weight: 600;
	}
</style>
