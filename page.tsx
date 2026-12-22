// URL /garage -> this file. Server component: runs on the server.
// For now it just renders the form shell. Later it will also load vehicles from DB.
import { AddVehicleForm } from "@/components/garage/add-vehicle-form";

export default function GaragePage() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-6 text-2xl font-bold">My Garage</h1>
      <AddVehicleForm />
    </main>
  );
}