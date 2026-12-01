// Temporary test route: open /api/db-check to see whether the MongoDB connection works.
import { json } from '@sveltejs/kit';
import { getDb } from '#lib/server/db.ts';

export async function GET() {
	try {
		const db = await getDb();
		await db.command({ ping: 1 });
		const collections = (await db.listCollections().toArray()).map((c) => c.name);
		return json({ ok: true, database: db.databaseName, collections });
	} catch (err) {
		return json({ ok: false, error: (err as Error).message }, { status: 500 });
	}
}
