import React, { useState } from "react";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const apiKey = import.meta.env.VITE_WEATHER_KEY;

  const getWeather = async () => {
    if (!city) return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        alert(data.message); // e.g., city not found
        setWeather(null);
        return;
      }

      setWeather(data);
    } catch (error) {
      console.error("Error fetching weather:", error);
      alert("Something went wrong. Try again!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px",maxWidth:"100%" }}>
      <h1>🌅Weather App</h1>
      <input style={{maxWidth :"100%"}}
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value.trimStart())}
      />
      <button onClick={getWeather} disabled={!city}>
        Get Weather
      </button>

      {weather && weather.main && (
        <div style={{ marginTop: "20px" }}>
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.main.temp} °C</p>
          <p>Humidity: {weather.main.humidity} %</p>
          <p>Weather: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};
export default WeatherApp;