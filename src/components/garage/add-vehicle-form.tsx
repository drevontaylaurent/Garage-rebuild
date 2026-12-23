"use client";
// "use client" = this file runs in the browser, so it can use useState/onChange.
// (Server actions and DB calls do NOT happen here — they happen in actions/vehicles.ts)

import { useState } from "react";

export function AddVehicleForm() {
  // Controlled inputs: React state owns each value.
  // Why controlled? So the input value is always predictable and can be validated.
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [vin, setVin] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // stop the browser from reloading the page

    // TODO: this is where we will call createVehicle (Server Action).
    // For now, log the values so we can confirm the form works.
    console.log({ make, model, year, vin });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border p-4">
      <h2 className="text-lg font-semibold">Add Vehicle</h2>

      {/* name="make" matters: the server action reads fields with formData.get("make") */}
      <div>
        <label htmlFor="make" className="block text-sm">
          Make
        </label>
        <input
          id="make"
          name="make"
          value={make}
          onChange={(e) => setMake(e.target.value)}
          className="w-full rounded border px-3 py-2"
          placeholder="Toyota"
        />
      </div>

      <div>
        <label htmlFor="model" className="block text-sm">
          Model
        </label>
        <input
          id="model"
          name="model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="w-full rounded border px-3 py-2"
          placeholder="Camry"
        />
      </div>

      <div>
        <label htmlFor="year" className="block text-sm">
          Year
        </label>
        <input
          id="year"
          name="year"
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="w-full rounded border px-3 py-2"
          placeholder="2020"
        />
      </div>

      <div>
        <label htmlFor="vin" className="block text-sm">
          VIN (optional)
        </label>
        <input
          id="vin"
          name="vin"
          value={vin}
          onChange={(e) => setVin(e.target.value)}
          className="w-full rounded border px-3 py-2"
          placeholder="17-character VIN"
        />
      </div>

      <button
        type="submit"
        className="rounded bg-black px-4 py-2 text-white"
      >
        Add Vehicle
      </button>
    </form>
  );
}