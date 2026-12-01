// Server-only MongoDB connection (files in src/lib/server can never be imported by browser code).
// The connection string comes from the environment variable MONGODB_URI:
//   - locally from the .env file (not committed to Git)
//   - on Netlify from Site configuration → Environment variables
import { MongoClient, type Db, type ObjectId } from 'mongodb';
import { MONGODB_URI, MONGODB_DB } from '$app/env/private';
import type { Genre, MediaType } from '#lib/media.ts';

/** Collection "titles": one document per film, series, anime or book. */
export interface TitleDoc {
	type: MediaType;
	name: string;
	genre: Genre;
	year: number | null;
	description: string;
	createdBy: string;
	createdAt: Date;
}

/** Collection "ratings": one document per user and title (unique index on titleId + user). */
export interface RatingDoc {
	titleId: ObjectId;
	user: string;
	stars: number;
	comment: string;
	createdAt: Date;
	updatedAt: Date;
}

let clientPromise: Promise<MongoClient> | undefined;

/** Returns the connected database. The connection is created once and then reused. */
export async function getDb(): Promise<Db> {
	if (!MONGODB_URI) {
		throw new Error('MONGODB_URI is not set. Copy .env.example to .env and add your connection string.');
	}
	if (!clientPromise) {
		clientPromise = new MongoClient(MONGODB_URI)
			.connect()
			.then(async (client) => {
				// Each user can rate a title only once (a second rating updates the first one).
				await client
					.db(MONGODB_DB)
					.collection<RatingDoc>('ratings')
					.createIndex({ titleId: 1, user: 1 }, { unique: true });
				return client;
			})
			.catch((err) => {
				// Reset so the next request tries again instead of reusing a failed connection.
				clientPromise = undefined;
				throw err;
			});
	}
	const client = await clientPromise;
	return client.db(MONGODB_DB);
}

export async function collections() {
	const db = await getDb();
	return {
		titles: db.collection<TitleDoc>('titles'),
		ratings: db.collection<RatingDoc>('ratings')
	};
}
