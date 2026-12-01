<script lang="ts">
	import Chip from '#lib/components/Chip.svelte';
	import TitleCard from '#lib/components/TitleCard.svelte';
	import TitleListItem from '#lib/components/TitleListItem.svelte';
	import { MEDIA_TYPES } from '#lib/media.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Start · FriendLibrary</title>
</svelte:head>

<div class="intro">
	<div>
		<h1>Hallo {data.user.name}</h1>
		<p class="muted">Was schauen und lesen deine Freunde gerade?</p>
	</div>
	<div class="chips" aria-label="Nach Medientyp entdecken">
		{#each MEDIA_TYPES as type (type)}
			<Chip href="/entdecken?typ={type}">{type}</Chip>
		{/each}
	</div>
</div>

{#if data.top.length === 0}
	<div class="empty section">
		<p>Noch keine Titel in der FriendLibrary.</p>
		<a class="btn btn-primary" href="/hinzufuegen">Ersten Titel hinzufügen</a>
	</div>
{:else}
	<section class="section">
		<div class="section-head">
			<h2>Top 20 im Freundeskreis</h2>
			<a href="/entdecken">Alle Titel ansehen</a>
		</div>
		<div class="top-row">
			{#each data.top as title, i (title.id)}
				<TitleCard {title} rank={i + 1} />
			{/each}
		</div>
	</section>

	<section class="section">
		<h2>Neu hinzugefügt</h2>
		<div class="latest">
			{#each data.latest as title (title.id)}
				<TitleListItem {title} />
			{/each}
		</div>
	</section>
{/if}

<style>
	.intro {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 24px;
		padding-top: 32px;
	}
	.intro p {
		margin: 6px 0 0;
	}
	.chips {
		display: flex;
		gap: 8px;
	}
	.section-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		margin-bottom: 16px;
	}
	.top-row {
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: 160px;
		gap: 20px;
		overflow-x: auto;
		padding-bottom: 12px;
	}
	.latest {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		column-gap: 40px;
	}
	.empty .btn {
		margin-top: 12px;
	}
</style>
