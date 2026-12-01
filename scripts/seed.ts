// Fills the database with the example data from the Figma mockup.
//   npm run seed              → only if the database is still empty
//   npm run seed -- --reset   → deletes ALL titles and ratings first, then fills again
// Reads MONGODB_URI / MONGODB_DB from .env (see .env.example).
import { MongoClient } from 'mongodb';

type Seed = {
	type: string;
	name: string;
	genre: string;
	year: number;
	description: string;
	createdBy: string;
	daysAgo: number;
	ratings: [user: string, stars: number, comment: string][];
};

const SEED: Seed[] = [
	{
		type: 'Serie', name: 'Arcane', genre: 'Action', year: 2021, createdBy: 'mira', daysAgo: 30,
		description: 'Zwei Schwestern stehen im Konflikt zwischen der reichen Stadt Piltover und ihrer Unterstadt Zaun auf verschiedenen Seiten.',
		ratings: [
			['mira', 5, 'Hab es an einem Wochenende durchgeschaut. Optisch das Beste seit langem.'],
			['jan', 4, 'Story etwas vorhersehbar, aber die Figuren sind super geschrieben.'],
			['nikolaj', 5, 'Musik und Animation top, Ende hat mich voll erwischt.'],
			['alex', 5, 'Optisch das Beste, was ich seit langem gesehen habe.'],
			['sara', 5, '']
		]
	},
	{
		type: 'Anime', name: 'Your Name', genre: 'Romance', year: 2016, createdBy: 'nikolaj', daysAgo: 20,
		description: 'Zwei Jugendliche, die sich nie begegnet sind, tauschen im Schlaf plötzlich die Körper.',
		ratings: [
			['nikolaj', 5, 'Musik und Animation top, Ende hat mich voll erwischt.'],
			['mira', 5, ''],
			['jan', 4, 'Schöne Bilder, die Zeitsprünge muss man mögen.'],
			['sara', 5, ''],
			['lea', 4, '']
		]
	},
	{
		type: 'Buch', name: 'Der Name des Windes', genre: 'Fantasy', year: 2007, createdBy: 'mira', daysAgo: 14,
		description: 'Ein junger Mann erzählt rückblickend, wie aus einem Waisenkind ein bekannter Magier wurde.',
		ratings: [
			['mira', 5, 'Langsam am Anfang, aber dann konnte ich nicht mehr aufhören.'],
			['jan', 4, 'Schön geschrieben, Teil 2 ist schwächer.'],
			['sara', 5, ''],
			['lea', 4, '']
		]
	},
	{
		type: 'Film', name: 'Dune: Part Two', genre: 'Sci-Fi', year: 2024, createdBy: 'alex', daysAgo: 10,
		description: 'Paul Atreides schliesst sich den Fremen an und sinnt auf Rache an den Harkonnen.',
		ratings: [
			['alex', 4, 'Sound und Bilder top, Story etwas lang.'],
			['mira', 5, ''],
			['jan', 4, ''],
			['nikolaj', 5, 'Im Kino ein Erlebnis.'],
			['sara', 4, '']
		]
	},
	{
		type: 'Serie', name: 'The Bear', genre: 'Drama', year: 2022, createdBy: 'jan', daysAgo: 2,
		description: 'Ein Spitzenkoch übernimmt das heruntergekommene Sandwich-Restaurant seines verstorbenen Bruders in Chicago.',
		ratings: [
			['jan', 5, 'Stressig, aber genial.'],
			['mira', 4, ''],
			['nikolaj', 4, ''],
			['sara', 4, ''],
			['lea', 4, '']
		]
	},
	{
		type: 'Film', name: 'Past Lives', genre: 'Romance', year: 2023, createdBy: 'sara', daysAgo: 3,
		description: 'Zwei Kindheitsfreunde aus Seoul treffen sich nach über zwanzig Jahren in New York wieder.',
		ratings: [
			['sara', 4, 'Leise und berührend.'],
			['mira', 4, ''],
			['lea', 4, '']
		]
	},
	{
		type: 'Anime', name: 'Frieren', genre: 'Fantasy', year: 2023, createdBy: 'jan', daysAgo: 1,
		description: 'Nach dem Sieg über den Dämonenkönig begibt sich die Elfe Frieren auf eine neue Reise – und lernt, was Zeit für Menschen bedeutet.',
		ratings: [
			['jan', 4, 'Ruhig, aber genau deshalb so gut.'],
			['mira', 5, ''],
			['nikolaj', 4, ''],
			['sara', 5, ''],
			['lea', 4, '']
		]
	}
];

async function main() {
	const uri = process.env.MONGODB_URI;
	if (!uri) {
		console.error('MONGODB_URI fehlt. Lege zuerst die .env-Datei an (siehe .env.example).');
		process.exitCode = 1;
		return;
	}
	const reset = process.argv.includes('--reset');
	const client = new MongoClient(uri);

	try {
		await client.connect();
		const db = client.db(process.env.MONGODB_DB || 'friendlibrary');
		const titles = db.collection('titles');
		const ratings = db.collection('ratings');

		const existing = await titles.countDocuments();
		if (existing > 0 && !reset) {
			console.log(
				`Die Datenbank "${db.databaseName}" enthält schon ${existing} Titel – nichts geändert.\n` +
					'Mit "npm run seed -- --reset" werden alle Titel und Bewertungen gelöscht und neu angelegt.'
			);
			return;
		}
		if (reset) {
			await titles.deleteMany({});
			await ratings.deleteMany({});
			console.log('Alle Titel und Bewertungen gelöscht.');
		}

		await ratings.createIndex({ titleId: 1, user: 1 }, { unique: true });

		const day = 24 * 60 * 60 * 1000;
		for (const seed of SEED) {
			const createdAt = new Date(Date.now() - seed.daysAgo * day);
			const { insertedId } = await titles.insertOne({
				type: seed.type,
				name: seed.name,
				genre: seed.genre,
				year: seed.year,
				description: seed.description,
				createdBy: seed.createdBy,
				createdAt
			});
			await ratings.insertMany(
				seed.ratings.map(([user, stars, comment], i) => {
					// Ratings come in after the title was added, one hour apart.
					const date = new Date(createdAt.getTime() + (i + 1) * 60 * 60 * 1000);
					return { titleId: insertedId, user, stars, comment, createdAt: date, updatedAt: date };
				})
			);
		}
		const count = SEED.reduce((n, s) => n + s.ratings.length, 0);
		console.log(`Fertig: ${SEED.length} Titel und ${count} Bewertungen in "${db.databaseName}" angelegt.`);
	} catch (err) {
		console.error('Seed fehlgeschlagen:', (err as Error).message);
		process.exitCode = 1;
	} finally {
		await client.close();
	}
}

await main();
