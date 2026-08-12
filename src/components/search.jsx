import React from "react";

function Search({ setCity, fetchWeather }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather(e.target.city.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="city"
        placeholder="Enter city name"
        onChange={(e) => setCity(e.target.value)}
      />
      <button type="submit">Get Weather</button>
    </form>
  );
}

export default Search;
