
async function loadWeather() {
    let city = localStorage.getItem("city") || "College Park, Maryland";
    let lat = localStorage.getItem("lat") || "38.9897";
    let lon = localStorage.getItem("lon") || "-76.9378";

    document.getElementById("city-name").textContent = city;

    try {
        const response = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);

        if (!response.ok) {
            throw new Error("Unable to load weather");
        }

        const data = await response.json();
        const weather = data.current;

        document.getElementById("temperature").textContent =
            weather.temperature_2m + " °F";

        document.getElementById("feels-like").textContent =
            weather.apparent_temperature + " °F";

        document.getElementById("humidity").textContent =
            weather.relative_humidity_2m + "%";

        document.getElementById("wind-speed").textContent =
            weather.wind_speed_10m + " mph";

        document.getElementById("conditions").textContent =
            getCondition(weather.weather_code);

    } catch (error) {
        console.log(error);
        document.getElementById("temperature").textContent =
            "Unable to load weather";
    }
}

function getCondition(code) {
    if (code === 0) {
        return "Clear";
    } else if (code <= 3) {
        return "Cloudy";
    } else if (code === 45 || code === 48) {
        return "Foggy";
    } else if (code >= 51 && code <= 57) {
        return "Drizzle";
    } else if (code >= 61 && code <= 67) {
        return "Rainy";
    } else if (code >= 71 && code <= 77) {
        return "Snow";
    } else if (code >= 80 && code <= 82) {
        return "Rain showers";
    } else if (code === 85 || code === 86) {
        return "Snow showers";
    } else if (code >= 95) {
        return "Thunderstorm";
    } else {
        return "Unknown";
    }
}

loadWeather();
