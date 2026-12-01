import { error } from '@sveltejs/kit';
import { getTitleDetail } from '#lib/server/titles.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, url, locals }) => {
	const title = await getTitleDetail(params.id);
	if (!title) error(404, 'Diesen Titel gibt es nicht (mehr).');

	return {
		title,
		ownReview: title.reviews.find((r) => r.user === locals.user.name) ?? null,
		// Success messages after a redirect from the forms (?neu=1 or ?bewertet=1).
		justCreated: url.searchParams.has('neu'),
		justRated: url.searchParams.has('bewertet')
	};
};
