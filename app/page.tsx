"use client";

import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

export default function Home() {
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Background color based on weather type
  function getBackground(desc: string) {
    desc = desc.toLowerCase();

    if (desc.includes("rain")) return "from-blue-700 to-gray-700";
    if (desc.includes("cloud")) return "from-gray-500 to-gray-800";
    if (desc.includes("snow")) return "from-blue-200 to-white";
    if (desc.includes("clear")) return "from-blue-400 to-yellow-300";

    return "from-blue-500 to-purple-600"; // default
  }

  const handleSearch = async (city: string) => {
    // Empty input check
    if (!city.trim()) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch(`/api/weather?city=${city}`);
      const data = await res.json();

      // Invalid city (API error)
      if (data.cod === "404") {
        setError("City not found!");
        setWeather(null);
        setLoading(false);
        return;
      }

      setWeather(data);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setWeather(null);
    }

    setLoading(false);
  };

  return (
    <main
      className={`flex flex-col items-center justify-start min-h-screen text-white p-10 bg-gradient-to-br ${
        weather
          ? getBackground(weather.weather[0].description)
          : "from-blue-500 to-purple-600"
      }`}
    >
      <h1 className="text-4xl font-bold mt-10">Weather App</h1>

      {/* Search Input */}
      <SearchBar onSearch={handleSearch} />

      {/* Error Message */}
      {error && (
        <p className="mt-4 text-red-300 bg-white/20 px-4 py-2 rounded-lg">
          {error}
        </p>
      )}

      {/* Loading Spinner */}
      {loading && (
        <div className="mt-6 animate-spin h-10 w-10 border-4 border-white border-t-transparent rounded-full"></div>
      )}

      {/* Weather Card */}
      {weather && !loading && <WeatherCard data={weather} />}
    </main>
  );
}
