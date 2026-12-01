// Server-side validation of form input. Returns either clean values or German error messages per field.
import { isGenre, isMediaType, type Genre, type MediaType } from '#lib/media.ts';

export type FieldErrors = Record<string, string>;

/** Raw form values, sent back to the page so the user doesn't lose their input. */
export type RawValues = Record<string, string>;

export type ParseResult<T> =
	| { ok: true; values: T }
	| { ok: false; errors: FieldErrors; raw: RawValues };

export interface RatingValues {
	stars: number;
	comment: string;
}

export interface NewTitleValues extends RatingValues {
	type: MediaType;
	name: string;
	genre: Genre;
	year: number | null;
	description: string;
}

export const LIMITS = { name: 120, description: 1000, comment: 500 };

function text(form: FormData, key: string): string {
	const value = form.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

function checkRating(raw: RawValues, errors: FieldErrors): RatingValues {
	const stars = Number(raw.stars);
	if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
		errors.stars = 'Bitte wähle 1 bis 5 Sterne.';
	}
	if (raw.comment.length > LIMITS.comment) {
		errors.comment = `Der Kommentar darf höchstens ${LIMITS.comment} Zeichen lang sein (aktuell ${raw.comment.length}).`;
	}
	return { stars, comment: raw.comment };
}

export function parseRating(form: FormData): ParseResult<RatingValues> {
	const raw = { stars: text(form, 'stars'), comment: text(form, 'comment') };
	const errors: FieldErrors = {};
	const values = checkRating(raw, errors);
	return Object.keys(errors).length ? { ok: false, errors, raw } : { ok: true, values };
}

export function parseNewTitle(form: FormData): ParseResult<NewTitleValues> {
	const raw: RawValues = {};
	for (const key of ['type', 'name', 'genre', 'year', 'description', 'stars', 'comment']) {
		raw[key] = text(form, key);
	}
	const errors: FieldErrors = {};

	if (!isMediaType(raw.type)) errors.type = 'Bitte wähle einen Medientyp.';
	if (!raw.name) errors.name = 'Bitte gib einen Titel ein.';
	else if (raw.name.length > LIMITS.name)
		errors.name = `Der Titel darf höchstens ${LIMITS.name} Zeichen lang sein.`;
	if (!isGenre(raw.genre)) errors.genre = 'Bitte wähle ein Genre.';

	let year: number | null = null;
	if (raw.year) {
		year = Number(raw.year);
		const maxYear = new Date().getFullYear() + 5;
		if (!Number.isInteger(year) || year < 1800 || year > maxYear) {
			errors.year = `Bitte gib ein Jahr zwischen 1800 und ${maxYear} ein – oder lass das Feld leer.`;
		}
	}
	if (raw.description.length > LIMITS.description) {
		errors.description = `Die Beschreibung darf höchstens ${LIMITS.description} Zeichen lang sein.`;
	}
	const rating = checkRating(raw, errors);

	if (Object.keys(errors).length) return { ok: false, errors, raw };
	return {
		ok: true,
		values: {
			type: raw.type as MediaType,
			name: raw.name,
			genre: raw.genre as Genre,
			year,
			description: raw.description,
			...rating
		}
	};
}
