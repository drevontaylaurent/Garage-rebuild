// Server component: loads vehicles on the server and renders them.
import { createClient } from "@/lib/supabase/server";

export async function VehicleList() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <p className="mt-6 text-sm text-zinc-500">
        Sign in to see your garage.
      </p>
    );
  }

  // Scope query to the logged-in user
  const { data: vehicles } = await supabase
    .from("vehicles")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (!vehicles || vehicles.length === 0) {
    return <p className="mt-6 text-sm text-zinc-500">No vehicles yet.</p>;
  }

  return (
    <ul className="mt-6 space-y-2">
      {vehicles.map((v) => (
        <li key={v.id} className="rounded border p-3">
          {v.year ?? ""} {v.make} {v.model}
        </li>
      ))}
    </ul>
  );
}
