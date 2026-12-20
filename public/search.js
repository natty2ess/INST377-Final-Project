
async function searchCity() {
    let city = document.getElementById("city-input").value.trim();

    if (city === "") {
        Swal.fire("Please enter a city name");
        return;
    }

    try {
        const response = await fetch(`/api/search?city=${encodeURIComponent(city)}`);

        if (!response.ok) {
            throw new Error("Search failed");
        }

        const data = await response.json();
        let results = document.getElementById("search-results");

        results.innerHTML = "";

        if (!data.results || data.results.length === 0) {
            Swal.fire("No cities found");
            return;
        }

        data.results.forEach(city => {
            displayCity(city, results, true);
        });

    } catch (error) {
        console.log(error);
        Swal.fire("Unable to search for cities");
    }
}

function displayCity(city, container, showSave) {
    let name = [city.name, city.admin1, city.country]
        .filter(Boolean).join(", ");

    let box = document.createElement("div");
    box.className = "weather-box";

    let title = document.createElement("h3");
    title.textContent = name;
    box.appendChild(title);

    let viewButton = document.createElement("button");
    viewButton.textContent = "View Weather";

    viewButton.onclick = function() {
        selectCity(name, city.latitude, city.longitude);
    };

    box.appendChild(viewButton);

    if (showSave) {
        let saveButton = document.createElement("button");
        saveButton.textContent = "Save City";
        saveButton.style.marginLeft = "10px";

        saveButton.onclick = function() {
            saveCity(city);
        };

        box.appendChild(saveButton);
    }

    container.appendChild(box);
}

function selectCity(name, lat, lon) {
    localStorage.setItem("city", name);
    localStorage.setItem("lat", lat);
    localStorage.setItem("lon", lon);

    window.location.href = "index.html";
}

async function saveCity(city) {
    try {
        const response = await fetch("/api/saved-cities", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: city.name,
                admin1: city.admin1 || "",
                country: city.country,
                latitude: city.latitude,
                longitude: city.longitude
            })
        });

        if (!response.ok) {
            throw new Error("Unable to save city");
        }

        Swal.fire("City saved!");
        loadSavedCities();

    } catch (error) {
        console.log(error);
        Swal.fire("Unable to save city");
    }
}

async function loadSavedCities() {
    let container = document.getElementById("saved-cities");

    try {
        const response = await fetch("/api/saved-cities");

        if (!response.ok) {
            throw new Error("Unable to load cities");
        }

        const cities = await response.json();

        container.innerHTML = "";

        if (cities.length === 0) {
            container.textContent = "No saved cities yet.";
            return;
        }

        cities.forEach(city => {
            displayCity(city, container, false);
        });

    } catch (error) {
        console.log(error);
        container.textContent = "Unable to load saved cities.";
    }
}

loadSavedCities();
