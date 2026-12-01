// SvelteKit 3: all environment variables used by the app are declared here.
// Private (server-only) variables are imported from '$app/env/private'.
import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	MONGODB_URI: {
		description: 'MongoDB Atlas connection string (mongodb+srv://...)',
		// Optional at startup so the build never fails; getDb() reports a clear error if it is missing.
		schema: (value) => value || undefined
	},
	MONGODB_DB: {
		description: 'Name of the MongoDB database',
		schema: (value) => value || 'friendlibrary'
	}
});
