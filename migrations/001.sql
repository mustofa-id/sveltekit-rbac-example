create table users (
	id text primary key,
	username text not null,
	password text not null,
	full_name text not null,
	permissions text not null default '[]',
	created_at text not null default (datetime('now', 'localtime'))
);
