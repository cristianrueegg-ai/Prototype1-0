<script lang="ts">
	import { enhance } from '$app/forms';
	import Field from '#lib/components/Field.svelte';
	import Notice from '#lib/components/Notice.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import StarInput from '#lib/components/StarInput.svelte';
	import { GENRES, MEDIA_TYPES } from '#lib/media.ts';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
	let submitting = $state(false);

	let values = $derived<Record<string, string>>(form?.values ?? {});
	let errors = $derived<Record<string, string>>(form?.errors ?? {});

	/** aria attributes for an input with the given name. */
	function aria(name: string) {
		return errors[name]
			? { 'aria-invalid': 'true' as const, 'aria-describedby': `${name}-error` }
			: {};
	}
</script>

<svelte:head>
	<title>Titel hinzufügen · FriendLibrary</title>
</svelte:head>

<PageHeader title="Titel hinzufügen" back="/" subtitle="Füge einen Film, eine Serie, einen Anime oder ein Buch hinzu und bewerte es gleich." />

<form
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
	{#if form?.duplicateId}
		<Notice kind="error">
			{errors.name} <a href="/titel/{form.duplicateId}">Zum bestehenden Titel</a>
		</Notice>
	{:else if form?.errors}
		<Notice kind="error">Bitte prüfe die markierten Felder.</Notice>
	{/if}

	<div class="row">
		<Field id="type" label="Medientyp" error={errors.type}>
			<select id="type" name="type" class="input" required {...aria('type')}>
				<option value="" disabled selected={!values.type}>Bitte wählen</option>
				{#each MEDIA_TYPES as type (type)}
					<option value={type} selected={values.type === type}>{type}</option>
				{/each}
			</select>
		</Field>

		<Field id="genre" label="Genre" error={errors.genre}>
			<select id="genre" name="genre" class="input" required {...aria('genre')}>
				<option value="" disabled selected={!values.genre}>Bitte wählen</option>
				{#each GENRES as genre (genre)}
					<option value={genre} selected={values.genre === genre}>{genre}</option>
				{/each}
			</select>
		</Field>

		<Field id="year" label="Erscheinungsjahr (optional)" error={errors.year}>
			<input id="year" name="year" class="input" inputmode="numeric" placeholder="z. B. 2021" value={values.year ?? ''} {...aria('year')} />
		</Field>
	</div>

	<Field id="name" label="Titel" error={form?.duplicateId ? 'Diesen Titel gibt es schon.' : errors.name}>
		<input id="name" name="name" class="input" placeholder="z. B. Dune" maxlength="120" required value={values.name ?? ''} {...aria('name')} />
	</Field>

	<Field id="description" label="Beschreibung (optional)" error={errors.description} hint="Worum geht es? Höchstens 1000 Zeichen.">
		<textarea id="description" name="description" class="input" maxlength="1000" value={values.description ?? ''} {...aria('description')}></textarea>
	</Field>

	<StarInput legend="Deine Bewertung" value={Number(values.stars ?? 0)} error={errors.stars} />

	<Field id="comment" label="Kommentar (optional)" error={errors.comment} hint="Höchstens 500 Zeichen.">
		<textarea id="comment" name="comment" class="input" placeholder="Warum hat es dir gefallen?" maxlength="500" value={values.comment ?? ''} {...aria('comment')}></textarea>
	</Field>

	<div class="buttons">
		<button class="btn btn-primary" type="submit" disabled={submitting}>
			{submitting ? 'Wird gespeichert …' : 'Titel speichern'}
		</button>
		<a class="btn btn-secondary" href="/">Abbrechen</a>
	</div>
</form>

<style>
	form {
		display: flex;
		flex-direction: column;
		gap: 24px;
		max-width: 760px;
	}
	.row {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		gap: 16px;
	}
	.buttons {
		display: flex;
		gap: 12px;
	}
	.buttons .btn {
		flex: 1;
	}
</style>
