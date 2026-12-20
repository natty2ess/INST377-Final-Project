
async function loadForecast() {
    let city = localStorage.getItem("city") || "College Park, Maryland";
    let lat = localStorage.getItem("lat") || "38.9897";
    let lon = localStorage.getItem("lon") || "-76.9378";

    document.getElementById("city-name").textContent = city;

    try {
        const response = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);

        if (!response.ok) {
            throw new Error("Unable to load forecast");
        }

        const data = await response.json();

        let hours = data.hourly.time.slice(0, 24).map(time => time.split("T")[1]);
        let temperatures = data.hourly.temperature_2m.slice(0, 24);
        let rain = data.hourly.precipitation_probability.slice(0, 24);

        new Chart(document.getElementById("weather-chart"), {
            type: "line",
            data: {
                labels: hours,
                datasets: [{
                    label: "Temperature (°F)",
                    data: temperatures,
                    borderColor: "blue",
                    backgroundColor: "lightblue"
                }]
            }
        });

        new Chart(document.getElementById("rain-chart"), {
            type: "bar",
            data: {
                labels: hours,
                datasets: [{
                    label: "Chance of Rain (%)",
                    data: rain,
                    backgroundColor: "skyblue"
                }]
            },
            options: {
                scales: {
                    y: {
                        min: 0,
                        max: 100
                    }
                }
            }
        });

        let forecast = document.getElementById("daily-forecast");
        forecast.innerHTML = "";

        for (let i = 0; i < data.daily.time.length; i++) {
            forecast.innerHTML += `
                <div class="weather-box">
                    <h3>${data.daily.time[i]}</h3>
                    <p>High: ${data.daily.temperature_2m_max[i]} °F</p>
                    <p>Low: ${data.daily.temperature_2m_min[i]} °F</p>
                    <p>Chance of Rain: ${data.daily.precipitation_probability_max[i]}%</p>
                </div>
            `;
        }

    } catch (error) {
        console.log(error);

        document.getElementById("daily-forecast").textContent =
            "Unable to load forecast.";
    }
}

loadForecast();
