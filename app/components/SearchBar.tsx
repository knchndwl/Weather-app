"use client";

import { useState } from "react";

export default function SearchBar({
  onSearch,
}: {
  onSearch: (city: string) => void;
}) {
  const [city, setCity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim() === "") return;
    onSearch(city);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 mt-10">
      <input
        type="text"
        className="px-4 py-2 rounded-lg border w-64 text-black"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button className="bg-blue-500 px-4 py-2 rounded-lg text-white">
        Search
      </button>
    </form>
  );
}
