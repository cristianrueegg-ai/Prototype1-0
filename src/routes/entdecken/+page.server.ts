import { listTitles } from '#lib/server/titles.ts';
import { isMediaType } from '#lib/media.ts';
import type { PageServerLoad } from './$types';

// Filters come from the URL (?typ=Anime&q=dune) so they can be bookmarked and shared.
export const load: PageServerLoad = async ({ url }) => {
	const typParam = url.searchParams.get('typ');
	const type = isMediaType(typParam) ? typParam : undefined;
	const q = (url.searchParams.get('q') ?? '').trim();

	const titles = await listTitles({ sort: 'score', type, q: q || undefined });
	return { titles, type: type ?? null, q };
};
