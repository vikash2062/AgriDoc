import React, { useEffect, useState } from "react";
import "./WeatherAlerts.css";

const API_KEY = "1e3e8f230b6064d27976e41163a82b77";

export default function WeatherAlerts() {
  const [city, setCity] = useState("");
  const [current, setCurrent] = useState(null);
  const [hourly, setHourly] = useState([]);
  const [daily, setDaily] = useState([]);
  const [alertMsg, setAlertMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // 🌍 AUTO LOCATION
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => loadWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
      () => console.warn("Location denied")
    );
  }, []);

  // 🌦️ LOAD BY COORDS (FREE APIs)
  const loadWeatherByCoords = async (lat, lon) => {
    try {
      setLoading(true);

      // CURRENT
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const currentData = await currentRes.json();

      // FORECAST (3-hour)
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const forecastData = await forecastRes.json();

      if (!currentData.main || !forecastData.list) {
        setLoading(false);
        return;
      }

      setCurrent(currentData);

      // ⏰ NEXT 8 entries = ~24 hours
      setHourly(forecastData.list.slice(0, 8));

      // 📅 DAILY (1 per day)
      const dailyMap = {};
      forecastData.list.forEach((item) => {
        const day = item.dt_txt.split(" ")[0];
        if (!dailyMap[day]) dailyMap[day] = item;
      });
      setDaily(Object.values(dailyMap).slice(0, 5));

      generateAlert(currentData);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  // 🔍 SEARCH CITY
  const searchCity = async () => {
    if (!city) return;

    try {
      setLoading(true);
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
      );
      const data = await res.json();

      if (data.coord) {
        loadWeatherByCoords(data.coord.lat, data.coord.lon);
      } else {
        setLoading(false);
      }
    } catch {
      setLoading(false);
    }
  };

  // 🌾 FARMING ALERTS
  const generateAlert = (data) => {
    const temp = data.main.temp;
    const wind = data.wind.speed;

    if (temp > 38) setAlertMsg("🔥 Heatwave – Increase irrigation");
    else if (wind > 6) setAlertMsg("🌬️ Strong wind – Avoid spraying");
    else if (temp < 8) setAlertMsg("❄️ Frost risk – Protect crops");
    else setAlertMsg("✅ Weather suitable for farming");
  };

  return (
    <div className="weatheros-page">
      <header className="weatheros-header">
        
        <h1>🌤️ Kisan Weather Alerts</h1>

        <div className="search-bar">
          <input
            placeholder="Search city / village"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={searchCity}>Search</button>
        </div>
      </header>

      {current && (
        <div className="weatheros-grid">
          {/* CURRENT */}
          <div className="glass-card large">
            <h3>Temperature</h3>
            <div className="temp">{current.main.temp}°C</div>
            <p>Humidity: {current.main.humidity}%</p>
            <p>Wind: {current.wind.speed} m/s</p>
            <div className="alert">{alertMsg}</div>
          </div>

          {/* HOURLY */}
          <div className="glass-card">
            <h3>Hourly Forecast</h3>
            {hourly.map((h, i) => (
              <div className="row" key={i}>
                <span>{h.dt_txt.split(" ")[1]}</span>
                <span>{h.main.temp}°C</span>
                <span>{h.weather[0].main}</span>
              </div>
            ))}
          </div>

          {/* DAILY */}
          <div className="glass-card">
            <h3>Weekly Forecast</h3>
            {daily.map((d, i) => (
              <div className="row" key={i}>
                <span>{d.dt_txt.split(" ")[0]}</span>
                <span>{d.main.temp}°C</span>
                <span>{d.weather[0].main}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {loading && <p className="loading">Loading...</p>}
    </div>
  );
}
