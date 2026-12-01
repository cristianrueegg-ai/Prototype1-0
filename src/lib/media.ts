// Shared constants and types (used by server and browser code).

export const MEDIA_TYPES = ['Film', 'Serie', 'Anime', 'Buch'] as const;
export type MediaType = (typeof MEDIA_TYPES)[number];

export const GENRES = ['Action', 'Romance', 'Fantasy', 'Drama', 'Komödie', 'Sci-Fi'] as const;
export type Genre = (typeof GENRES)[number];

export function isMediaType(value: unknown): value is MediaType {
	return MEDIA_TYPES.includes(value as MediaType);
}

export function isGenre(value: unknown): value is Genre {
	return GENRES.includes(value as Genre);
}

/** A title as shown in lists and grids. */
export interface TitleSummary {
	id: string;
	type: MediaType;
	name: string;
	genre: Genre;
	year: number | null;
	/** Average stars (1–5), null if nobody has rated yet. */
	avg: number | null;
	count: number;
}

export interface Review {
	user: string;
	stars: number;
	comment: string;
	date: string;
}

export interface TitleDetail extends TitleSummary {
	description: string;
	createdBy: string;
	reviews: Review[];
}

/** 4.75 → "4.8", null → "–" */
export function formatScore(avg: number | null): string {
	return avg === null ? '–' : avg.toFixed(1);
}

/** "Anime · Fantasy · 2023" */
export function formatMeta(title: Pick<TitleSummary, 'type' | 'genre' | 'year'>): string {
	return [title.type, title.genre, title.year].filter(Boolean).join(' · ');
}
