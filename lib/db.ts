import { MikroORM } from '@mikro-orm/core';
import config from '../mikro-orm.config';

let orm: MikroORM | null = null;
let initPromise: Promise<MikroORM> | null = null;

export async function getORM() {
  if (!orm) {
    if (!initPromise) {
      initPromise = initializeORM();
    }
    orm = await initPromise;
  }
  return orm;
}

async function initializeORM() {
  try {
    console.log('[db] Initializing MikroORM...');

    const instance = await MikroORM.init(config);
    console.log('[db] MikroORM initialized');

    // Ensure database exists
    const generator = instance.getSchemaGenerator();

    try {
      await generator.ensureDatabase();
      console.log('[db] Database ensured');
    } catch (e) {
      console.log('[db] ensureDatabase skipped:', e);
    }

    // Try schema sync first
    try {
      await generator.updateSchema();
      console.log('[db] Schema updated via updateSchema');
    } catch (e) {
      console.warn('[db] updateSchema failed, trying createSchema:', e);
      try {
        await generator.createSchema();
        console.log('[db] Schema created via createSchema');
      } catch (e2) {
        console.warn('[db] createSchema failed, trying raw SQL fallback:', e2);
        // Raw SQL fallback to ensure the table exists
        try {
          const connection = instance.em.getConnection();
          await connection.execute(`
            CREATE TABLE IF NOT EXISTS "request" (
              "id" SERIAL PRIMARY KEY,
              "method" VARCHAR(10) NOT NULL DEFAULT 'GET',
              "url" VARCHAR(2048) NOT NULL,
              "headers" TEXT NULL,
              "body" TEXT NULL,
              "response" TEXT NULL,
              "status_code" INT NULL,
              "response_time" REAL NULL,
              "timestamp" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
              "name" VARCHAR(255) NULL
            )
          `);
          console.log('[db] Table created via raw SQL fallback');
        } catch (e3) {
          console.error('[db] Raw SQL fallback also failed:', e3);
        }
      }
    }

    return instance;
  } catch (error) {
    console.error('[db] Failed to initialize ORM:', error);
    initPromise = null;
    throw error;
  }
}

export async function closeORM() {
  if (orm) {
    await orm.close();
    orm = null;
    initPromise = null;
  }
}
