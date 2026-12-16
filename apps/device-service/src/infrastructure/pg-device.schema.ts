import type { Pool } from 'pg';

export async function ensureDeviceSchema(pool: Pool): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS devices (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      type VARCHAR(50) NOT NULL,
      location VARCHAR(100) NOT NULL,
      unit VARCHAR(20) NOT NULL DEFAULT '',
      status VARCHAR(20) NOT NULL DEFAULT 'inactive',
      created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(
    `CREATE INDEX IF NOT EXISTS idx_devices_type ON devices(type)`,
  );

  await pool.query(
    `CREATE INDEX IF NOT EXISTS idx_devices_location ON devices(location)`,
  );

  await pool.query(
    `CREATE INDEX IF NOT EXISTS idx_devices_status ON devices(status)`,
  );
}
