import React, { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "08ff244ad7326c7236eaf1900075980b"; // 🔥 Replace with your OpenWeather API key

  const getWeather = async () => {
    if (!city) return;
    setError("");
    setWeather(null);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="p-4 text-center">
      <h2 className="text-xl font-bold mb-4">🌦 Weather Info</h2>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
        className="border p-2 rounded w-48"
      />
      <button style={{
    backgroundColor: "#2563eb",
    color: "#fff",
    padding: "10px 20px",
    fontSize: "16px",
    fontWeight: "600",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginLeft: "10px"
  }}
        onClick={getWeather}
        className="ml-2 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Search
      </button>

      {error && <p className="text-red-500 mt-3">{error}</p>}

      {weather && (
        <div className="mt-4 p-3 border rounded bg-gray-100 inline-block">
          <h3 className="text-lg font-semibold">{weather.name}</h3>
          <p>{weather.weather[0].description}</p>
          <p>🌡 {weather.main.temp}°C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬 Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
