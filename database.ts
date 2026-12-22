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

export type VehicleInsert = Omit<Vehicle, "id" | "created_at" | "updated_at">;