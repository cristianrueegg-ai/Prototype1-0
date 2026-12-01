import { fail, redirect } from '@sveltejs/kit';
import { createTitle, findDuplicate } from '#lib/server/titles.ts';
import { parseNewTitle } from '#lib/server/validation.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, locals }) => {
		const result = parseNewTitle(await request.formData());
		if (!result.ok) {
			return fail(400, { errors: result.errors, values: result.raw, duplicateId: null });
		}

		const { values } = result;
		const duplicateId = await findDuplicate(values.name, values.type);
		if (duplicateId) {
			return fail(409, {
				errors: { name: `«${values.name}» (${values.type}) ist schon in der FriendLibrary.` },
				values: { ...values, year: values.year?.toString() ?? '', stars: String(values.stars) },
				duplicateId
			});
		}

		const id = await createTitle(values, locals.user.name);
		redirect(303, `/titel/${id}?neu=1`);
	}
};
