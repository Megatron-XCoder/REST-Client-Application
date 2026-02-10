import { defineConfig } from '@mikro-orm/core';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';
import { Request } from './lib/entities/Request';
import path from 'path';

// Support both individual connection parameters and DATABASE_URL
const useConnectionUrl = !!process.env.DATABASE_URL;

export default defineConfig({
  driver: PostgreSqlDriver,
  ...(useConnectionUrl
    ? { clientUrl: process.env.DATABASE_URL }
    : {
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5432'),
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD || 'postgres',
        dbName: process.env.DB_NAME || 'restclient',
      }),
  entities: [Request],
  entitiesTs: [Request],
  allowGlobalContext: true,
  discovery: {
    warnWhenNoEntities: false,
  },
  migrations: {
    path: path.join(__dirname, 'lib/migrations'),
    pathTs: path.join(__dirname, 'lib/migrations'),
  },
  baseDir: __dirname,
});
