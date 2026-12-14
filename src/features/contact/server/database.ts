import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";

export type Database = ReturnType<typeof createDatabase>;

/** Opens a connection to Turso, or to a local `file:` or `:memory:` database, which needs no token. */
export function createDatabase(url: string, authToken?: string) {
	return drizzle(createClient(authToken ? { url, authToken } : { url }));
}

let shared: Database | undefined;

/** One connection for all the requests a warm function answers: the environment never changes meanwhile. */
export function getDatabase(url: string, authToken?: string): Database {
	shared ??= createDatabase(url, authToken);
	return shared;
}
