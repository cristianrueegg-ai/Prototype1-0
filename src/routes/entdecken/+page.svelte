<script lang="ts">
	import Chip from '#lib/components/Chip.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import TitleCard from '#lib/components/TitleCard.svelte';
	import { MEDIA_TYPES } from '#lib/media.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	/** Builds a link that keeps the search text but changes the media type. */
	function typeHref(type: string | null) {
		const params = new URLSearchParams();
		if (type) params.set('typ', type);
		if (data.q) params.set('q', data.q);
		const query = params.toString();
		return query ? `/entdecken?${query}` : '/entdecken';
	}

	let summary = $derived(
		[
			`${data.titles.length} Titel`,
			data.type ?? 'alle Medientypen',
			data.q ? `Suche «${data.q}»` : null,
			'Bester Score'
		]
			.filter(Boolean)
			.join(' · ')
	);
</script>

<svelte:head>
	<title>Entdecken · FriendLibrary</title>
</svelte:head>

<PageHeader title="Entdecken" subtitle={summary} />

<div class="filters" aria-label="Medientyp">
	<Chip href={typeHref(null)} active={!data.type}>Alle</Chip>
	{#each MEDIA_TYPES as type (type)}
		<Chip href={typeHref(type)} active={data.type === type}>{type}</Chip>
	{/each}
	{#if data.q}
		<a class="reset" href={data.type ? `/entdecken?typ=${data.type}` : '/entdecken'}>Suche «{data.q}» entfernen</a>
	{/if}
</div>

{#if data.titles.length === 0}
	<div class="empty">
		<p>Keine Titel gefunden{data.q ? ` für «${data.q}»` : ''}.</p>
		<a class="btn btn-primary" href="/hinzufuegen">Titel hinzufügen</a>
	</div>
{:else}
	<div class="grid">
		{#each data.titles as title (title.id)}
			<TitleCard {title} />
		{/each}
	</div>
{/if}

<style>
	.filters {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		margin-bottom: 28px;
	}
	.reset {
		margin-left: 8px;
		font-size: 0.9rem;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
		gap: 28px 20px;
	}
	.empty .btn {
		margin-top: 12px;
	}
</style>
