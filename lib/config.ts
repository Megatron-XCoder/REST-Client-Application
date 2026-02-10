/**
 * Database Configuration Helper
 * Validates and exports database configuration from environment variables
 */

export const dbConfig = {
  // Support DATABASE_URL or individual connection parameters
  isDatabaseUrlMode: !!process.env.DATABASE_URL,

  // Individual connection parameters (used if DATABASE_URL is not set)
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  dbName: process.env.DB_NAME || 'restclient',

  // Full connection URL (used if DATABASE_URL is set)
  databaseUrl: process.env.DATABASE_URL,

  // Validation
  isValid: () => {
    if (process.env.DATABASE_URL) {
      return true;
    }
    return (
      !!process.env.DB_HOST &&
      !!process.env.DB_USER &&
      !!process.env.DB_PASSWORD &&
      !!process.env.DB_NAME
    );
  },

  // Get connection string for logging (safe - masks password)
  getConnectionInfo: () => {
    if (process.env.DATABASE_URL) {
      return 'Using DATABASE_URL connection string';
    }
    const user = process.env.DB_USER || 'postgres';
    const host = process.env.DB_HOST || 'localhost';
    const port = process.env.DB_PORT || '5432';
    const dbName = process.env.DB_NAME || 'restclient';
    return `${user}@${host}:${port}/${dbName}`;
  },
};

// Log configuration on load (development only)
if (process.env.NODE_ENV === 'development') {
  console.log('[REST Client] Database config:', dbConfig.getConnectionInfo());
}
