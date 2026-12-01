<script lang="ts">
	// Star rating input built from radio buttons: works with keyboard, screen readers and without JavaScript.
	// Highlighting of the chosen stars is done purely in CSS (:has), so no client state is needed.
	let {
		legend,
		name = 'stars',
		value = 0,
		error
	}: { legend: string; name?: string; value?: number; error?: string } = $props();

	const options = [1, 2, 3, 4, 5];
</script>

<fieldset class="star-field" aria-describedby={error ? `${name}-error` : undefined}>
	<legend>{legend}</legend>
	<div class="stars" class:invalid={!!error}>
		{#each options as n (n)}
			<label class="star">
				<input type="radio" {name} value={n} checked={value === n} required />
				<span aria-hidden="true">★</span>
				<span class="sr-only">{n} {n === 1 ? 'Stern' : 'Sterne'}</span>
			</label>
		{/each}
	</div>
	{#if error}
		<p class="error" id="{name}-error">{error}</p>
	{/if}
</fieldset>

<style>
	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
	}
	legend {
		padding: 0;
		margin-bottom: 8px;
		font-weight: 600;
	}
	.stars {
		display: flex;
		gap: 8px;
	}
	.star {
		position: relative;
		display: grid;
		place-items: center;
		width: 48px;
		height: 48px;
		border: 1.5px solid var(--color-border);
		border-radius: var(--radius);
		font-size: 1.5rem;
		color: #b9b9b9;
		cursor: pointer;
		user-select: none;
	}
	.star:hover {
		border-color: var(--color-text);
	}
	.star input {
		position: absolute;
		opacity: 0;
		inset: 0;
		margin: 0;
		cursor: pointer;
	}
	.star:has(input:focus-visible) {
		outline: 3px solid color-mix(in srgb, var(--color-primary) 45%, transparent);
		outline-offset: 2px;
	}
	.invalid .star {
		border-color: var(--color-error);
	}
	/* Fill the chosen star and all stars before it. */
	.stars:has(input[value='1']:checked) .star:nth-child(-n + 1),
	.stars:has(input[value='2']:checked) .star:nth-child(-n + 2),
	.stars:has(input[value='3']:checked) .star:nth-child(-n + 3),
	.stars:has(input[value='4']:checked) .star:nth-child(-n + 4),
	.stars:has(input[value='5']:checked) .star:nth-child(-n + 5) {
		color: var(--color-text);
		border-color: var(--color-text);
	}
	.error {
		margin: 6px 0 0;
		color: var(--color-error);
		font-size: 0.9rem;
	}
</style>
