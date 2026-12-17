import { Pool } from "pg";

const connectionString = process.env.POSTGRES_URL || process.env.DATABASE_URL;

const globalForPg = globalThis;

export const pool =
  globalForPg.__pgPool ||
  new Pool({
    connectionString,
    ssl: connectionString ? { rejectUnauthorized: false } : undefined,
  });

if (!globalForPg.__pgPool) {
  globalForPg.__pgPool = pool;
}

let tableReady;

export const ensureTodoTable = async () => {
  if (!tableReady) {
    tableReady = pool
      .query(`
        CREATE TABLE IF NOT EXISTS todo (
          id SERIAL PRIMARY KEY,
          title TEXT NOT NULL,
          completed BOOLEAN DEFAULT FALSE
        )
      `)
      .catch((error) => {
        tableReady = null;
        throw error;
      });
  }

  await tableReady;
};
