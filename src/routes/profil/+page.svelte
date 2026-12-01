<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Profil · FriendLibrary</title>
</svelte:head>

<PageHeader title="Profil" />

<div class="empty">
	<p>Du bist als Demo-Benutzer <strong>{data.user.name}</strong> unterwegs.</p>
	<p>Profil mit deinen Bewertungen und Login folgen im nächsten Schritt.</p>
</div>
