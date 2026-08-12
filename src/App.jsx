import React, { useState } from "react";
import Search from "./components/search.jsx";
import Weather from "./components/weather.jsx";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  const API_KEY = "260656722400ec718c9b52cba03efce0"; 

  const fetchWeather = async (cityName) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      setWeatherData(data);
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  return (
    <div className="App">
      <h1>🌦 Weather App</h1>
      <Search setCity={setCity} fetchWeather={fetchWeather} />
      {weatherData && <Weather data={weatherData} />}
    </div>
  );
}

export default App;
