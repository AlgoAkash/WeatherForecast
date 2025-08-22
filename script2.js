async function getWeather() {
    const cityInput = document.getElementById("city-input").value;
    if (!cityInput) return;

    const apiKey = 'a3e14a12f091c4fee54d31a4121523f0'; // Replace with your OpenWeather API Key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {
            document.getElementById("city-name").innerText = `📍 ${data.name}, ${data.sys.country}`;
            document.getElementById("temperature").innerText = `🌡 ${data.main.temp}°C`;
            document.getElementById("weather-condition").innerText = `🌥 ${data.weather[0].description}`;
        } else {
            document.getElementById("city-name").innerText = "City not found. Try again!";
            document.getElementById("temperature").innerText = "";
            document.getElementById("weather-condition").innerText = "";
        }
    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}
