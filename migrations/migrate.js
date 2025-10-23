// @ts-check

import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const db_url = process.env.DATABASE_URL;
if (!db_url) throw new Error(`Missing "DATABASE_URL"`);

const dir = path.dirname(db_url);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const db = new DatabaseSync(db_url);
const migrations_dir = new URL('.', import.meta.url);

db.exec(`
	create table if not exists _migrations (
		id text primary key, 
		occurred_at text not null default (datetime('now', 'localtime'))
	);
`);

try {
	db.exec('begin');

	const migrations = db
		.prepare(`select id from _migrations`)
		.all()
		.map((m) => m.id);

	for (const file_name of fs.readdirSync(migrations_dir).sort()) {
		if (!file_name.endsWith('.sql') || migrations.includes(file_name)) continue;

		console.log(`running:`, file_name);
		const file_path = new URL(file_name, migrations_dir);
		const sql_content = fs.readFileSync(file_path, 'utf8');
		db.exec(sql_content);
		db.prepare(`insert into _migrations (id) values (?)`).run(file_name);
	}
	db.exec('commit');
	console.info('✅ migrations completed');
} catch (/** @type {any} */ error) {
	db.exec('rollback');
	console.warn('⚠️ migrations:', error.message);
} finally {
	db.close();
}
