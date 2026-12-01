<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Fehler · FriendLibrary</title>
</svelte:head>

<div class="error-page">
	{#if page.status === 404}
		<h1>Seite nicht gefunden</h1>
		<p class="muted">{page.error?.message ?? 'Diese Seite gibt es nicht.'}</p>
	{:else}
		<h1>Etwas ist schiefgelaufen</h1>
		<p class="muted">
			Die Daten konnten nicht geladen werden. Bitte versuche es in einem Moment noch einmal.
		</p>
	{/if}
	<a class="btn btn-primary" href="/">Zur Startseite</a>
</div>

<style>
	.error-page {
		padding: 80px 0;
		text-align: center;
	}
	p {
		margin: 12px 0 24px;
	}
</style>
