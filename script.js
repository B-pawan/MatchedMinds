const apiKey = "8002fb480afb2fea4a476cf13d9a0ee5";

function unixToTime(unix, offset = 0) {
  let date = new Date((unix + offset) * 1000);
  let hours = date.getUTCHours().toString().padStart(2, "0");
  let minutes = date.getUTCMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}

async function getWeather() {
  clearError();
  const input = document.getElementById("cityInput").value.trim();
  if (!input) {
    showError("Please enter city,country code (e.g. chennai,in)");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(input)}&units=metric&appid=${apiKey}`;
  try {
    let response = await fetch(url);
    if (!response.ok) {
      showError("City not found or invalid API key.");
      return;
    }
    let data = await response.json();
    displayWeather(data);
  } catch {
    showError("Network error. Please try again.");
  }
}

function displayWeather(data) {
  const offset = data.timezone;

  document.getElementById("weatherResult").classList.remove("hidden");
  document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById("conditions").textContent = data.weather[0].description;
  document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  document.getElementById("weatherIcon").alt = data.weather[0].description;
  document.getElementById("humidity").textContent = data.main.humidity;
  document.getElementById("windSpeed").textContent = data.wind.speed;
  document.getElementById("sunrise").textContent = unixToTime(data.sys.sunrise, offset);
  document.getElementById("sunset").textContent = unixToTime(data.sys.sunset, offset);

  updateBackground(data.weather[0].main.toLowerCase());
}

function showError(message) {
  const errorDiv = document.getElementById("error");
  errorDiv.textContent = message;
  errorDiv.classList.remove("hidden");
}

function clearError() {
  const errorDiv = document.getElementById("error");
  errorDiv.textContent = "";
  errorDiv.classList.add("hidden");
}

function updateBackground(condition) {
  const bg = {
    clear: "linear-gradient( #fceabb, #f8b500)",

    clouds: "linear-gradient( #bdc3c7, #2c3e50)",
    rain: "linear-gradient( #000046, #1cb5e0)",
    snow: "linear-gradient( #83a4d4, #b6fbff)",
    thunderstorm: "linear-gradient( #2c3e50, #3498db)",
    mist: "linear-gradient( #757f9a, #d7dde8)",
    haze: "linear-gradient( #3e5151, #decba4)"
  }
  document.body.style.background = bg[condition] || "linear-gradient( #6dd5fa, #2980b9)";
}

