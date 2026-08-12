import React from "react";

function Weather({ data }) {
    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

     const condition = data.weather[0].main.toLowerCase();
  let themeClass = "";

  if (condition.includes("cloud")) themeClass = "cloudy";
  else if (condition.includes("rain")) themeClass = "rainy";
  else if (condition.includes("clear")) themeClass = "sunny";
  else if (condition.includes("snow")) themeClass = "snowy"
  else themeClass = "default";
  return (
           <div className={`weather-card ${themeClass}`}>
      <h2>{data.name}</h2>
      <img src={iconUrl} alt={data.weather[0].description} />
      <p>Temperature: {data.main.temp} °C</p>
      <p>Humidity: {data.main.humidity}%</p>
      <p>Condition: {data.weather[0].description}</p>
    </div>
  );
}

export default Weather;
