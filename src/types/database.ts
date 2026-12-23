
// Shape of a row in public.vehicles (matches the SQL migration).
export interface Vehicle {
  id: string;
  user_id: string;
  make: string | null;
  model: string | null;
  year: number | null;
  vin: string | null;
  created_at: string;
  updated_at: string;
}

// What we send to .insert() — no id/timestamps (Postgres fills those).
export type VehicleInsert = Omit<Vehicle, "id" | "created_at" | "updated_at">;