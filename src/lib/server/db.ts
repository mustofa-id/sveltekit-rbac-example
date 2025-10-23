import { env } from '$env/dynamic/private';
import { DatabaseSync } from 'node:sqlite';

export const db = new DatabaseSync(env.DATABASE_URL);
