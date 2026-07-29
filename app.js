const weatherMap = {
  "01d": "☀️", "01n": "🌙",
  "02d": "⛅", "02n": "☁️",
  "03d": "☁️", "03n": "☁️",
  "04d": "⛅", // Broken clouds day
  "04n": "☁️", // Broken clouds night
  "09d": "🌧️", "09n": "🌧️",
  "10d": "🌦️", "10n": "🌧️",
  "11d": "⛈️", "11n": "⛈️",
  "13d": "❄️", "13n": "❄️",
  "50d": "🌫️", "50n": "🌫️"
};

document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById("city-input")
    const weatherBtn = document.getElementById("get-weather-btn")
    const weatherinfo = document.getElementById("weather-info")
    const cityNameDisplay = document.getElementById("city-name")
    const tempratureDisplay = document.getElementById("temperature")
    const descriptionDisplay = document.getElementById("description")
    const errorMessageDisplay = document.getElementById("error-message")

    const API_KEY = "65c967b0508ce9969ba94d8c9a0c0905";

    weatherBtn.addEventListener('click', async () => {
        const city = cityInput.value.trim()
        if (!city) return;
        try {
            const weatherData = await fetchWeatherData(city)        
            displayWeatherData(weatherData)
        } catch (error) {
            showError(error)
        }
    })

    cityInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            weatherBtn.click()
        }
    })

    async function fetchWeatherData(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error("Api error..");
        }
        const weatherJSON = await response.json()        
        return weatherJSON
    }

    function showError() {
        errorMessageDisplay.classList.add('hidden')
        weatherinfo.classList.remove('hidden')
    }

    function displayWeatherData(data) {        
        const {name, main, weather}= data
        let iconCode = weatherMap[weather[0].icon]

        cityNameDisplay.textContent = name
        tempratureDisplay.textContent = `Temprature: ` + main.temp + "🌡️"
        const img = new Image();
        img.src = `http://openweathermap.org/img/wn/${iconCode}@2x.png`;
        console.log("Weather Icon:", img); 
        descriptionDisplay.textContent = `Weather: ` + weather[0].description +iconCode

        // make it visible
        weatherinfo.classList.remove("hidden")
        errorMessageDisplay.classList.add("hidden")
        console.log(name, main, weather)
    }

})
