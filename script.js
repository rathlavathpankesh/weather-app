const apiKey = "YOUR_API_KEY_HERE"; // paste OpenWeather API key
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (city === "") return;

  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
  const data = await response.json();

  document.getElementById("temp").innerHTML =
    Math.round(data.main.temp) + "°C";
  document.getElementById("city").innerHTML = data.name;
  document.getElementById("humidity").innerHTML =
    data.main.humidity + "%";
  document.getElementById("wind").innerHTML =
    data.wind.speed + " km/h";

  const weather = data.weather[0].main;
  const icon = document.getElementById("weatherIcon");

  if (weather === "Clear") icon.src = "images/sun.png";
  else if (weather === "Clouds") icon.src = "images/sun_cloud.png";
  else if (weather === "Rain") icon.src = "images/sun_rain.png";
  else if (weather === "Drizzle") icon.src = "images/drizzle_sun.png";
  else if (weather === "Snow") icon.src = "images/snow.png";
  else if (weather === "Mist" || weather === "Haze")
    icon.src = "images/mist_sun.png";
}
