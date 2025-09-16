// server/db/index.ts (or .js)
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

export default defineEventHandler(() => {
  const config = useRuntimeConfig(); // Access runtime config inside server code

  const pool = new Pool({
    connectionString: config.databaseUrl,
  });

  const db = drizzle(pool, { schema });

  return db;
});
