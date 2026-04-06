"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const marbleTypes = [
  "Branco Carrara", "Nero Marquina", "Travertino", "Marrom Imperial",
  "Verde Ubatuba", "Rosa Português", "Outro"
];

export default function Filters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [marbleType, setMarbleType] = useState(searchParams.get("marble_type") || "all");
  const [location, setLocation] = useState(searchParams.get("location") || "");

  const applyFilters = () => {
    const params = new URLSearchParams();
    if (marbleType !== "all") params.set("marble_type", marbleType);
    if (location) params.set("location", location);
    router.push(`/?${params.toString()}`);
  };

  return (
    <div className="bg-gray-100 p-4 rounded-lg flex flex-wrap gap-4 items-end">
      <div>
        <label className="block text-sm font-medium">Tipo de mármore</label>
        <select
          value={marbleType}
          onChange={(e) => setMarbleType(e.target.value)}
          className="mt-1 p-2 border rounded"
        >
          <option value="all">Todos</option>
          {marbleTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Localização</label>
        <input
          type="text"
          placeholder="Ex: São Paulo - SP"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="mt-1 p-2 border rounded w-64"
        />
      </div>
      <button
        onClick={applyFilters}
        className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
      >
        Filtrar
      </button>
    </div>
  );
}