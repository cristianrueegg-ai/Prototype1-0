import { listTitles } from '#lib/server/titles.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [top, latest] = await Promise.all([
		listTitles({ sort: 'score', limit: 20 }),
		listTitles({ sort: 'new', limit: 6 })
	]);
	return { top, latest };
};
