import React, { useState, useEffect } from "react";
import WeatherCard from "./WeatherCard";
import { useUnit } from "../context/UnitContext";

export default function WeatherApp() {
  const [city, setCity] = useState("Chennai");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const { unit, toggleUnit } = useUnit();

  const API_KEY = "bb260ac59bf730d642c6ba808200f8d4";

  const fetchWeather = async (cityName) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=${unit}`
      );
      const data = await res.json();
      setWeather(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching weather:", error);
      setLoading(false);
    }
  };

  // Auto-detect location (bonus)
// Auto-detect location (bonus)
useEffect(() => {
  if ("geolocation" in navigator) {
    setLoading(true);
    navigator.geolocation.getCurrentPosition((position) => {
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${position.coords.latitude}&lon=${position.coords.longitude}&appid=${API_KEY}&units=${unit}`
      )
        .then((res) => res.json())
        .then((data) => {
          setWeather(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    });
  }
}, [unit]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) fetchWeather(city);
  };

  return (
    <div className="weather-container">
      <h2>🌤 Weather App</h2>
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
        <button type="button" onClick={toggleUnit}>
          {unit === "metric" ? "°C" : "°F"}
        </button>
      </form>

      {loading ? <p className="loading">Loading...</p> : <WeatherCard data={weather} />}
    </div>
  );
}
