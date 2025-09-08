export default function WeatherCard({ weather, unit }) {
  if (!weather) return <p>No data yet</p>;

  const tempUnit = unit === "metric" ? "°C" : "°F";
  return (
    <div className="weather-card">
      <h2>{weather.name}, {weather.sys?.country}</h2>
      <p>Temperature: {weather.main.temp}{tempUnit}</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Condition: {weather.weather[0].description}</p>
    </div>
  );
}
