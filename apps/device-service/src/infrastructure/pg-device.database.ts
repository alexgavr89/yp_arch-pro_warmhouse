import pg from 'pg';

export async function ensureDatabase(databaseUrl: string): Promise<void> {
  const maintenanceUrl = new URL(databaseUrl);

  const databaseName = decodeURI(maintenanceUrl.pathname.slice(1));

  if (!databaseName) {
    throw new Error('DATABASE_URL must include a database name');
  }

  maintenanceUrl.pathname = '/postgres';

  const client = new pg.Client({ connectionString: maintenanceUrl.toString() });

  await client.connect();

  try {
    const existing = await client.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [databaseName],
    );

    if (existing.rowCount === 0) {
      const quotedName = `"${databaseName.replaceAll('"', '""')}"`;
      await client.query(`CREATE DATABASE ${quotedName}`);
    }
  } finally {
    await client.end();
  }
}
