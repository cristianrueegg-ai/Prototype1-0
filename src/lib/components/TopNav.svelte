<script lang="ts">
	import { page } from '$app/state';

	let { userName }: { userName: string } = $props();

	const links = [
		{ href: '/', label: 'Start' },
		{ href: '/entdecken', label: 'Entdecken' },
		{ href: '/merkliste', label: 'Merkliste' },
		{ href: '/profil', label: 'Profil' }
	];

	function isActive(href: string) {
		const path = page.url.pathname;
		if (href === '/') return path === '/';
		// Detail pages belong to "Entdecken".
		if (href === '/entdecken') return path.startsWith('/entdecken') || path.startsWith('/titel');
		return path.startsWith(href);
	}
</script>

<header class="topnav">
	<div class="container inner">
		<a href="/" class="logo">FriendLibrary</a>

		<nav aria-label="Hauptnavigation">
			<ul>
				{#each links as link (link.href)}
					<li>
						<a href={link.href} aria-current={isActive(link.href) ? 'page' : undefined}>{link.label}</a>
					</li>
				{/each}
			</ul>
		</nav>

		<form class="search" action="/entdecken" method="get" role="search">
			<input
				class="input"
				type="search"
				name="q"
				placeholder="Titel suchen …"
				aria-label="Titel suchen"
				value={page.url.pathname === '/entdecken' ? (page.url.searchParams.get('q') ?? '') : ''}
			/>
			<button class="btn btn-secondary btn-sm" type="submit">Suchen</button>
		</form>

		<a href="/hinzufuegen" class="btn btn-primary btn-sm" aria-current={page.url.pathname === '/hinzufuegen' ? 'page' : undefined}>
			+ Titel hinzufügen
		</a>

		<span class="user" title="Demo-Benutzer, Login folgt">
			<span class="avatar" aria-hidden="true">{userName.charAt(0).toUpperCase()}</span>
			{userName}
		</span>
	</div>
</header>

<style>
	.topnav {
		position: sticky;
		top: 0;
		z-index: 10;
		background: #fff;
		border-bottom: 1px solid var(--color-border-light);
	}
	.inner {
		display: flex;
		align-items: center;
		gap: 28px;
		height: 68px;
	}
	.logo {
		font-size: 1.3rem;
		font-weight: 800;
		letter-spacing: -0.03em;
		color: var(--color-text);
		text-decoration: none;
	}
	ul {
		display: flex;
		gap: 4px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	nav a {
		display: block;
		padding: 8px 12px;
		border-radius: var(--radius);
		color: var(--color-muted);
		text-decoration: none;
		font-weight: 500;
	}
	nav a:hover {
		background: var(--color-surface);
		color: var(--color-text);
	}
	nav a[aria-current='page'] {
		color: var(--color-text);
		font-weight: 700;
		box-shadow: inset 0 -2px 0 var(--color-text);
		border-radius: 0;
	}
	.search {
		display: flex;
		gap: 8px;
		margin-left: auto;
	}
	.search .input {
		width: 220px;
		min-height: 36px;
		padding: 6px 12px;
	}
	.user {
		display: flex;
		align-items: center;
		gap: 8px;
		color: var(--color-muted);
		font-size: 0.9rem;
	}
	.avatar {
		display: grid;
		place-items: center;
		width: 32px;
		height: 32px;
		border-radius: 50%;
		background: var(--color-cover);
		color: var(--color-text);
		font-weight: 700;
	}
</style>
