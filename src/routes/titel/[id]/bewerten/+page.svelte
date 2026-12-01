<script lang="ts">
	import { enhance } from '$app/forms';
	import Field from '#lib/components/Field.svelte';
	import Notice from '#lib/components/Notice.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import StarInput from '#lib/components/StarInput.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let submitting = $state(false);

	// After a failed submit, show what the user entered; otherwise their existing rating (if any).
	let stars = $derived(form?.values ? Number(form.values.stars) : (data.own?.stars ?? 0));
	let comment = $derived(form?.values ? form.values.comment : (data.own?.comment ?? ''));
</script>

<svelte:head>
	<title>{data.title.name} bewerten · FriendLibrary</title>
</svelte:head>

<PageHeader title="Bewerten" back="/titel/{data.title.id}" subtitle="Titel: {data.title.name}" />

<form
	class="form-card"
	method="POST"
	novalidate
	use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			await update({ reset: false });
			submitting = false;
		};
	}}
>
	{#if form?.errors}
		<Notice kind="error">Bitte prüfe die markierten Felder.</Notice>
	{:else if data.own}
		<p class="muted hint">Du hast diesen Titel schon bewertet. Speichern überschreibt deine bisherige Bewertung.</p>
	{/if}

	<StarInput legend="Sterne" value={stars} error={form?.errors?.stars} />

	<Field id="comment" label="Kommentar (optional)" error={form?.errors?.comment} hint="Höchstens 500 Zeichen.">
		<textarea
			id="comment"
			name="comment"
			class="input"
			placeholder="Warum hat es dir gefallen?"
			maxlength="500"
			aria-invalid={form?.errors?.comment ? 'true' : undefined}
			aria-describedby={form?.errors?.comment ? 'comment-error' : undefined}
			value={comment}
		></textarea>
	</Field>

	<div class="buttons">
		<button class="btn btn-primary" type="submit" disabled={submitting}>
			{submitting ? 'Wird gespeichert …' : 'Bewertung speichern'}
		</button>
		<a class="btn btn-secondary" href="/titel/{data.title.id}">Abbrechen</a>
	</div>
</form>

<style>
	.form-card {
		display: flex;
		flex-direction: column;
		gap: 24px;
		max-width: 640px;
	}
	.hint {
		margin: 0;
	}
	.buttons {
		display: flex;
		gap: 12px;
	}
	.buttons .btn {
		flex: 1;
	}
</style>
