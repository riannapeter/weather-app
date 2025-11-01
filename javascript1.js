const apiKey = "9c975f1f75b35ea253131a807c02f0e7";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherBox = document.getElementById("weatherBox");
const loading = document.getElementById("loading");

searchBtn.addEventListener("click", getWeather);

function changeBackground(temp) {
  if (temp <= 15) {
    document.body.style.background = "linear-gradient(135deg, #74ABE2, #5563DE)";
  } else if (temp > 15 && temp < 30) {
    document.body.style.background = "linear-gradient(135deg, #FFD580, #FFAB40)";
  } else {
    document.body.style.background = "linear-gradient(135deg, #FF6F61, #D72638)";
  }
}

function getWeather() {
  const city = cityInput.value.trim();
  if (city === "") {
    alert("Please enter a city name!");
    return;
  }

  loading.style.display = "block";
  weatherBox.style.display = "none";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      loading.style.display = "none";

      document.getElementById("cityName").innerText = `${data.name}, ${data.sys.country}`;
      document.getElementById("temp").innerText = `${data.main.temp}°C`;
      document.getElementById("feelsLike").innerText = `Feels like: ${data.main.feels_like}°C`;
      document.getElementById("desc").innerText = data.weather[0].description;
      document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
      document.getElementById("wind").innerText = `Wind: ${data.wind.speed} m/s`;
      document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

      weatherBox.style.display = "block";
      changeBackground(data.main.temp);
    })
    .catch(error => {
      loading.style.display = "none";
      alert(error.message);
    });
}