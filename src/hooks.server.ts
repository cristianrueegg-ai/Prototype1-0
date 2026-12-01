import type { Handle } from '@sveltejs/kit/hooks';

// Iteration 1: no login yet – every request acts as the demo user "alex".
// When login is added, this is the only place that has to change (read the session cookie instead).
export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = { name: 'alex' };
	return resolve(event);
};
