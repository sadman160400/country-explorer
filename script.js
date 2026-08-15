// ===== APIs =====
var COUNTRY_API = "https://restcountries.com/v3.1/name/";
var WEATHER_API = "https://api.openweathermap.org/data/2.5/weather";
var WEATHER_KEY = "5055b151146417065445b73c2bb04d74";

// CORS Proxy (fixes restcountries blocking)
var PROXY = "https://corsproxy.io/?";

// ===== Search Country =====
function start() {
    var query = document.getElementById("searchInput").value.trim();
    if(query === "") {
        alert("Please enter a country name");
        return;
    }

    var oldContent = document.getElementById("displayArea");
    oldContent.innerHTML = '<div class="insideDivs">Loading...</div>';

    var webAddress = PROXY + encodeURIComponent(COUNTRY_API + query);

    fetch(webAddress)
    .then(res => {
        if(!res.ok) throw new Error("Country not found");
        return res.json();
    })
    .then(data => moreProcess(data))
    .catch(err => {
        console.log("Error:", err);
        oldContent.innerHTML = '<div class="insideDivs"><b>Error:</b> ' + err.message + '</div>';
    });
}

// ===== Display Countries =====
function moreProcess(data) {
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    for(var p = 0; p < data.length; p++) {
        var newDiv = document.createElement("div");

        var name = data[p].name.common;
        var flag = data[p].flags.png;
        var capital = data[p].capital ? data[p].capital[0] : "N/A";
        var population = data[p].population ? data[p].population.toLocaleString() : "N/A";
        var region = data[p].region || "N/A";
        var area = data[p].area ? data[p].area.toLocaleString() + " km²" : "N/A";
        var currency = data[p].currencies ? Object.values(data[p].currencies)[0].name : "N/A";
        var language = data[p].languages ? Object.values(data[p].languages)[0] : "N/A";
        var lat = data[p].latlng ? data[p].latlng[0] : 0;
        var lng = data[p].latlng ? data[p].latlng[1] : 0;

        newDiv.innerHTML = `
            <img src="${flag}" alt="Flag" onerror="this.style.display='none'"><br>
            <h3>${name}</h3>
            <p><b>Capital:</b> ${capital}</p>
            <p><b>Population:</b> ${population}</p>
            <p><b>Region:</b> ${region}</p>
            <p><b>Area:</b> ${area}</p>
            <p><b>Language:</b> ${language}</p>
            <p><b>Currency:</b> ${currency}</p>
            <button onclick="getWeather(${lat}, ${lng}, '${name}')">More Details (Weather)</button>
        `;

        newDiv.classList.add("insideDivs");
        oldContent.appendChild(newDiv);
    }
}

// ===== Get Weather from OpenWeatherMap =====
function getWeather(lat, lng, countryName) {
    var url = WEATHER_API + "?lat=" + lat + "&lon=" + lng + "&appid=" + WEATHER_KEY + "&units=metric";

    fetch(url)
    .then(res => {
        if(!res.ok) throw new Error("Weather not found");
        return res.json();
    })
    .then(data => showWeather(data, countryName))
    .catch(err => {
        console.log("Weather Error:", err);
        alert("Could not load weather data.");
    });
}

// ===== Show Weather in Modal =====
function showWeather(data, countryName) {
    var temp = data.main.temp;
    var feelsLike = data.main.feels_like;
    var humidity = data.main.humidity;
    var wind = data.wind.speed;
    var pressure = data.main.pressure;
    var desc = data.weather[0].description;
    var icon = data.weather[0].icon;
    var iconUrl = "https://openweathermap.org/img/wn/" + icon + "@2x.png";

    document.getElementById("weatherTitle").innerText = "Weather in " + countryName;
    document.getElementById("weatherContent").innerHTML = `
        <img src="${iconUrl}" alt="Weather Icon"><br>
        <p><b>Temperature:</b> ${temp} °C</p>
        <p><b>Feels Like:</b> ${feelsLike} °C</p>
        <p><b>Condition:</b> ${desc}</p>
        <p><b>Humidity:</b> ${humidity}%</p>
        <p><b>Wind Speed:</b> ${wind} m/s</p>
        <p><b>Pressure:</b> ${pressure} hPa</p>
    `;

    document.getElementById("weatherModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("weatherModal").style.display = "none";
}