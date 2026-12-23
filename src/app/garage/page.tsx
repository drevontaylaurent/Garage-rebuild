import { AddVehicleForm } from "@/components/garage/add-vehicle-form";
import { VehicleList } from "@/components/garage/vehicle-list";

export default function GaragePage() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-6 text-2xl font-bold">My Garage</h1>
      <AddVehicleForm />
      <VehicleList />
    </main>
  );
}