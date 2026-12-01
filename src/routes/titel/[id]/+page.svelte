<script lang="ts">
	import Cover from '#lib/components/Cover.svelte';
	import Notice from '#lib/components/Notice.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import ReviewCard from '#lib/components/ReviewCard.svelte';
	import { formatMeta, formatScore } from '#lib/media.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let title = $derived(data.title);
</script>

<svelte:head>
	<title>{title.name} · FriendLibrary</title>
</svelte:head>

<PageHeader title={title.name} back="/entdecken" />

{#if data.justCreated}
	<Notice>«{title.name}» wurde zur FriendLibrary hinzugefügt – zusammen mit deiner Bewertung.</Notice>
{:else if data.justRated}
	<Notice>Deine Bewertung wurde gespeichert.</Notice>
{/if}

<div class="detail">
	<Cover type={title.type} size="lg" />

	<div class="info">
		<p class="muted meta">{formatMeta(title)}</p>
		<p class="score">{formatScore(title.avg)}</p>
		<p class="muted">
			{title.count}
			{title.count === 1 ? 'Bewertung' : 'Bewertungen'}
		</p>

		{#if title.description}
			<p class="description">{title.description}</p>
		{:else}
			<p class="description muted">Noch keine Beschreibung.</p>
		{/if}

		<div class="actions">
			<a class="btn btn-primary" href="/titel/{title.id}/bewerten">
				{data.ownReview ? 'Bewertung ändern' : 'Bewerten'}
			</a>
		</div>
		<p class="muted small">Hinzugefügt von {title.createdBy}</p>
	</div>
</div>

<section class="section">
	<h2>Bewertungen der Freunde</h2>
	{#if title.reviews.length === 0}
		<p class="muted">Noch keine Bewertungen. Sei die erste Person, die diesen Titel bewertet!</p>
	{:else}
		<div class="reviews">
			{#each title.reviews as review (review.user)}
				<ReviewCard {review} isOwn={review.user === data.user.name} />
			{/each}
		</div>
	{/if}
</section>

<style>
	.detail {
		display: flex;
		gap: 40px;
		align-items: flex-start;
	}
	.info {
		max-width: 620px;
	}
	.info p {
		margin: 0;
	}
	.meta {
		margin-bottom: 4px !important;
	}
	.score {
		font-size: 3rem;
		font-weight: 800;
		line-height: 1.1;
	}
	.description {
		margin: 20px 0 !important;
		font-size: 1.05rem;
	}
	.actions {
		display: flex;
		gap: 12px;
		margin-bottom: 12px;
	}
	.actions .btn {
		min-width: 200px;
	}
	.small {
		font-size: 0.85rem;
	}
	.reviews {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 12px;
	}
</style>
