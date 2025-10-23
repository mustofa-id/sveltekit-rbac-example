import { db } from '$lib/server/db';
import { error } from '@sveltejs/kit';

export function load() {
	const result = db.prepare(`select datetime('now', 'localtime') time`).get() as { time: string };
	if (!result) error(409);
	return { ...result };
}
