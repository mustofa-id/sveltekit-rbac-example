import { db } from '$lib/server/db';
import { authority } from './utils.server';

export function load() {
	authority('user_list');

	const users = db
		.prepare(`select * from users limit 100`)
		.all()
		.map((u) => <User>{ ...u, permissions: JSON.parse(String(u.permissions || '[]')) });
	return { users };
}
