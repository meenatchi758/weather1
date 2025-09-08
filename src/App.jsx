import { useState, useEffect, useContext } from "react";
import { UnitContext, UnitProvider } from "./context/UnitContext";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import ToggleUnit from "./components/ToggleUnit";

function App() {
  const { unit } = useContext(UnitContext);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "bb260ac59bf730d642c6ba808200f8d4"; // <-- replace with your key

  // Fetch weather by city
  const fetchWeather = async (city) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${API_KEY}`
      );
      const data = await res.json();
      if (data.cod !== 200) throw new Error(data.message);
      setWeather(data);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Geolocation on page load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords;
        setLoading(true);
        try {
          const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=${unit}&appid=${API_KEY}`
          );
          const data = await res.json();
          if (data.cod !== 200) throw new Error(data.message);
          setWeather(data);
        } catch (err) {
          console.log(err.message);
        } finally {
          setLoading(false);
        }
      });
    }
  }, []); // only once on mount

  // Refetch when unit changes for current weather
  useEffect(() => {
    if (weather?.name) {
      fetchWeather(weather.name);
    }
  }, [unit]);

  return (
    <div className="App">
      <h1>Weather App</h1>
      <ToggleUnit />
      <SearchBar onSearch={fetchWeather} />
      {loading ? <Loader /> : <WeatherCard weather={weather} unit={unit} />}
    </div>
  );
}

export default function WrappedApp() {
  return (
    <UnitProvider>
      <App />
    </UnitProvider>
  );
}
