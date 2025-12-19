const API_KEY = "6ef2559c65ecbedf4dea4fb590ef718b"; 

const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

getWeatherBtn.addEventListener("click", () => {
  let city = cityInput.value.trim();
  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  const country = "PK"; 
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${API_KEY}&units=metric`)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      const weatherMain = data.weather[0].main.toLowerCase();

      // Display weather info
      cityName.textContent = `${data.name}, ${data.sys.country}`;
      temperature.textContent = `Temperature: ${data.main.temp} °C`;
      description.textContent = `Weather: ${data.weather[0].description}`;

      // Dynamic background
      document.body.className = ''; // Reset previous
      if (weatherMain.includes("cloud")) document.body.classList.add("clouds");
      else if (weatherMain.includes("rain") || weatherMain.includes("drizzle")) document.body.classList.add("rain");
      else if (weatherMain.includes("snow")) document.body.classList.add("snow");
      else if (weatherMain.includes("mist") || weatherMain.includes("fog")) document.body.classList.add("mist");
      else document.body.classList.add("clear");
    })
    .catch(error => {
      alert(error.message);
      cityName.textContent = "";
      temperature.textContent = "";
      description.textContent = "";
      document.body.className = ''; // Reset background
    });
});
