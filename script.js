const apiKey = "f27f07f300c9a707856cba18d0f53d3f"

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherDiv = document.getElementById("weather");

  if (!city) {
    weatherDiv.innerHTML = "<p class='info'>⚠️ Please enter a city name.</p>";
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    const weather = data.weather[0].main.toLowerCase();
    const emoji = getWeatherEmoji(weather);

    weatherDiv.innerHTML = `
      <h2>${emoji} ${data.name}, ${data.sys.country}</h2>
      <p>Temperature: 🌡️ ${data.main.temp}°C</p>
      <p>Condition: ${data.weather[0].description}</p>
      <p>Humidity: 💧 ${data.main.humidity}%</p>
      <p>Wind Speed: 🌬️ ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    weatherDiv.innerHTML = "<p class='info'>❌ City not found. Try again!</p>";
  }
}

function getWeatherEmoji(weather) {
  if (weather.includes("rain")) return "🌧️";
  if (weather.includes("cloud")) return "☁️";
  if (weather.includes("clear")) return "☀️";
  if (weather.includes("snow")) return "❄️";
  if (weather.includes("thunder")) return "🌩️";
  return "🌈";
}



