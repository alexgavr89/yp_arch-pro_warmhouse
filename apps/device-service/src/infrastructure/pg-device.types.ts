export interface Config {
  databaseUrl: string;
  port: number;
}

export interface DeviceRow {
  id: number;
  name: string;
  type: string;
  location: string;
  unit: string | null;
  status: string;
  created_at: Date;
  updated_at: Date;
}
