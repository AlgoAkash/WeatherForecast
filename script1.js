const apiKey = 'a3e14a12f091c4fee54d31a4121523f0';
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const currentWeatherEl = document.getElementById('current-weather');
const forecastEl = document.getElementById('forecast');
document.getElementById("dark-mode-toggle").addEventListener("click", toggleDarkMode);


searchBtn.addEventListener('click', () => {
    const city = cityInput.value;
    if (city) fetchWeatherData(city);
});

async function fetchWeatherData(city) {
    try {
        const currentWeatherResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const currentWeather = await currentWeatherResponse.json();
        displayCurrentWeather(currentWeather);

        const forecastResponse = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);
        const forecast = await forecastResponse.json();
        displayForecast(forecast);
    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}

function displayCurrentWeather(data) {
    currentWeatherEl.innerHTML = `
        <div class="weather-card">
            <h2>${data.name}</h2>
            <p>${data.weather[0].description}</p>
            <img class="weather-icon" src="http://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="weather icon">
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        </div>
    `;
}

function displayForecast(data) {
    forecastEl.innerHTML = '<h3>5-Day Forecast</h3>';
    data.list.forEach((item, index) => {
        if (index % 8 === 0) {
            forecastEl.innerHTML += `
                <div class="weather-card">
                    <p>${new Date(item.dt * 1000).toLocaleDateString()}</p>
                    <img class="weather-icon" src="http://openweathermap.org/img/wn/${item.weather[0].icon}.png" alt="weather icon">
                    <p>Temp: ${item.main.temp}°C</p>
                    <p>Humidity: ${item.main.humidity}%</p>
                </div>
            `;
        }
    });
}
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    document.querySelector(".container").classList.toggle("dark-mode");
    document.querySelectorAll(".weather-section").forEach(section => section.classList.toggle("dark-mode"));
}