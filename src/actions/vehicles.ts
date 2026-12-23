"use server";

// Server Action: runs on the server only.
// This is the connection between the form and Supabase.
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/types/actions";
import type { Vehicle, VehicleInsert } from "@/types/database";

export async function createVehicle(
  _previousState: ActionResult<Vehicle> | undefined,
  formData: FormData,
): Promise<ActionResult<Vehicle>> {
  // 1. Validate form fields — never trust the browser
  const make = String(formData.get("make") ?? "").trim();
  const model = String(formData.get("model") ?? "").trim();
  const yearRaw = String(formData.get("year") ?? "").trim();
  const vinRaw = String(formData.get("vin") ?? "").trim().toUpperCase();

  if (!make || !model) {
    return { success: false, error: "Make and model are required." };
  }

  const year = yearRaw ? Number(yearRaw) : null;
  if (year !== null && (!Number.isInteger(year) || year < 1886 || year > 2100)) {
    return { success: false, error: "Enter a valid model year." };
  }

  const vin = vinRaw || null;

  // 2. Connect to Supabase (cookie-based server client)
  const supabase = await createClient();

  // 3. Auth check — user_id comes from the verified session, NOT the form
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: "Sign in to add a vehicle." };
  }

  // 4. Insert into vehicles, tied to this user
  const insertData: VehicleInsert = {
    user_id: user.id,
    make,
    model,
    year,
    vin,
  };

  const { data, error } = await supabase
    .from("vehicles")
    .insert(insertData)
    .select("*")
    .single();

  if (error) {
    console.error("Could not create vehicle.", error);
    return { success: false, error: "Could not save this vehicle." };
  }

  // 5. Revalidate /garage so the new vehicle shows up
  revalidatePath("/garage");

  return { success: true, data };
}