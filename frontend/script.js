const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const weatherInfo = document.querySelector(".weather-info");
const cityName = document.getElementById("cityName");
const dateEl = document.getElementById("date");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const updateDate = () => {
  const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
  dateEl.textContent = new Date().toLocaleDateString(undefined, options);
};

updateDate();

searchBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();
  if (!city) return alert("Enter a city name!");

  try {
    const res = await fetch(`/api/weather?city=${city}`);
    const data = await res.json();

    if (data.cod !== 200) return alert("City not found!");

    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    cityName.textContent = `${data.name}, ${data.sys.country}`;
    weatherIcon.src = iconUrl;
    temperature.textContent = `${data.main.temp}°C`;
    condition.textContent = data.weather[0].description;
    humidity.textContent = `${data.main.humidity}%`;
    wind.textContent = `${data.wind.speed} m/s`;

    // Change background based on weather
    const weatherMain = data.weather[0].main.toLowerCase();
    if(weatherMain.includes("cloud")) document.body.style.background = "linear-gradient(135deg, #bdc3c7, #2c3e50)";
    else if(weatherMain.includes("rain")) document.body.style.background = "linear-gradient(135deg, #4e54c8, #8f94fb)";
    else if(weatherMain.includes("clear")) document.body.style.background = "linear-gradient(135deg, #f6d365, #fda085)";
    else document.body.style.background = "linear-gradient(135deg, #74ebd5, #acb6e5)";

    weatherInfo.classList.remove("hidden");
  } catch (err) {
    alert("Error fetching weather data.");
    console.error(err);
  }
});
