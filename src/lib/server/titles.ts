// Data access for titles and ratings. All MongoDB queries of the app live here.
import { ObjectId, type Document, type Filter, type WithId } from 'mongodb';
import { collections, type TitleDoc } from './db.ts';
import type { MediaType, TitleDetail, TitleSummary } from '#lib/media.ts';
import type { NewTitleValues, RatingValues } from './validation.ts';

export type SortOrder = 'score' | 'new';

type TitleWithScore = WithId<TitleDoc> & { avg: number | null; count: number };

/** Joins the ratings of each title and calculates average and count. */
function withScore(match: Filter<TitleDoc>): Document[] {
	return [
		{ $match: match },
		{ $lookup: { from: 'ratings', localField: '_id', foreignField: 'titleId', as: 'ratings' } },
		{ $addFields: { avg: { $avg: '$ratings.stars' }, count: { $size: '$ratings' } } },
		{ $project: { ratings: 0 } }
	];
}

function toSummary(doc: TitleWithScore): TitleSummary {
	return {
		id: doc._id.toHexString(),
		type: doc.type,
		name: doc.name,
		genre: doc.genre,
		year: doc.year ?? null,
		avg: doc.avg ?? null,
		count: doc.count
	};
}

function escapeRegex(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Turns a URL id into an ObjectId, or null if it is not a valid id. */
export function parseId(id: string): ObjectId | null {
	return /^[a-f\d]{24}$/i.test(id) ? new ObjectId(id) : null;
}

export async function listTitles(
	options: { sort?: SortOrder; type?: MediaType; q?: string; limit?: number } = {}
): Promise<TitleSummary[]> {
	const { titles } = await collections();
	const match: Filter<TitleDoc> = {};
	if (options.type) match.type = options.type;
	if (options.q) match.name = { $regex: escapeRegex(options.q), $options: 'i' };

	const pipeline = withScore(match);
	// Best score first; titles without ratings (avg null) end up last.
	pipeline.push({
		$sort: options.sort === 'new' ? { createdAt: -1 } : { avg: -1, count: -1, name: 1 }
	});
	if (options.limit) pipeline.push({ $limit: options.limit });

	const docs = await titles.aggregate<TitleWithScore>(pipeline).toArray();
	return docs.map(toSummary);
}

export async function getTitleDetail(id: string): Promise<TitleDetail | null> {
	const _id = parseId(id);
	if (!_id) return null;
	const { titles, ratings } = await collections();

	const [doc] = await titles.aggregate<TitleWithScore>(withScore({ _id })).toArray();
	if (!doc) return null;

	const reviews = await ratings.find({ titleId: _id }).sort({ updatedAt: -1 }).toArray();
	return {
		...toSummary(doc),
		description: doc.description,
		createdBy: doc.createdBy,
		reviews: reviews.map((r) => ({
			user: r.user,
			stars: r.stars,
			comment: r.comment,
			date: r.updatedAt.toISOString()
		}))
	};
}

/** Finds an existing title with the same name and type (ignores upper/lower case). */
export async function findDuplicate(name: string, type: MediaType): Promise<string | null> {
	const { titles } = await collections();
	const doc = await titles.findOne(
		{ name, type },
		{ collation: { locale: 'de', strength: 2 }, projection: { _id: 1 } }
	);
	return doc ? doc._id.toHexString() : null;
}

/** Saves a new title together with the first rating of the user who added it. Returns the new id. */
export async function createTitle(values: NewTitleValues, user: string): Promise<string> {
	const { titles, ratings } = await collections();
	const now = new Date();
	const { insertedId } = await titles.insertOne({
		type: values.type,
		name: values.name,
		genre: values.genre,
		year: values.year,
		description: values.description,
		createdBy: user,
		createdAt: now
	});
	await ratings.insertOne({
		titleId: insertedId,
		user,
		stars: values.stars,
		comment: values.comment,
		createdAt: now,
		updatedAt: now
	});
	return insertedId.toHexString();
}

/** Creates the user's rating for a title, or updates it if one exists already. */
export async function saveRating(titleId: ObjectId, user: string, values: RatingValues) {
	const { ratings } = await collections();
	const now = new Date();
	await ratings.updateOne(
		{ titleId, user },
		{
			$set: { stars: values.stars, comment: values.comment, updatedAt: now },
			$setOnInsert: { createdAt: now }
		},
		{ upsert: true }
	);
}
