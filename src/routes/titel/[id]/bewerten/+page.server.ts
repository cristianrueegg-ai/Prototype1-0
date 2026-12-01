import { error, fail, redirect } from '@sveltejs/kit';
import { getTitleDetail, parseId, saveRating } from '#lib/server/titles.ts';
import { parseRating } from '#lib/server/validation.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const title = await getTitleDetail(params.id);
	if (!title) error(404, 'Diesen Titel gibt es nicht (mehr).');

	const own = title.reviews.find((r) => r.user === locals.user.name) ?? null;
	return { title: { id: title.id, name: title.name, type: title.type }, own };
};

export const actions: Actions = {
	default: async ({ params, request, locals }) => {
		const titleId = parseId(params.id);
		if (!titleId || !(await getTitleDetail(params.id))) error(404, 'Diesen Titel gibt es nicht (mehr).');

		const result = parseRating(await request.formData());
		if (!result.ok) {
			return fail(400, { errors: result.errors, values: result.raw });
		}

		await saveRating(titleId, locals.user.name, result.values);
		redirect(303, `/titel/${params.id}?bewertet=1`);
	}
};
