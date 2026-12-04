import { getWeather, geocoding } from "./api.js";

const weatherForm = document.getElementById("weather-form")
const citySelect = document.getElementById("city-select")
const cityInput = document.getElementById("city-input")
const weatherPanel = document.getElementById("weather-panel")

function getAdvice(temperature, wind, rain) {
    if (temperature <= 2) {
        return "Risque de gel  ( protéger les plantes fragiles )."
    } else if (temperature >= 35) {
        return "Forte chaleur  ( arroser tôt le matin ou le soir )."
    } else if (wind >= 40) {
        return "Vent fort  ( tuteurer les jeunes plants )."
    } else if (rain >= 60) {
        return "Risque de pluie ( réduire l'arrosage )."
    } else {
        return "Conditions normales ( arrosage habituel ) ."
    }
}

async function loadWeather(city){
    weatherPanel.textContent = "Chargement....."
    try {
        const place = await geocoding(city)
        const weather = await getWeather(place.latitude, place.longitude)

        const temperature = weather.current.temperature_2m
        const humidity = weather.current.relative_humidity_2m
        const dewPoint = weather.current.dew_point_2m
        const wind = weather.current.wind_speed_10m
        const rain = weather.daily.precipitation_probability_max[0]

        weatherPanel.innerHTML = `
            <h3 class="text-lg font-bold text-green-700">${place.name}</h3>
            <p>Température : <b>${temperature} °C</b></p>
            <p>Humidité : <b>${humidity} %</b></p>
            <p>Point de rosée : <b>${dewPoint} °C</b></p>
            <p>Vent : <b>${wind} km/h</b></p>
            <p>Probabilité de pluie : <b>${rain} %</b></p>
            <p class="p-2 rounded mt-2 font-medium">
                Conseil : ${getAdvice(temperature, wind, rain)}
            </p>`

    } catch (error) {
        console.error(error)
        if (error.message === "Ville introuvable" || error.message === "Service indisponible") {
            weatherPanel.textContent = error.message
        } else {
            weatherPanel.textContent = "Erreur réseau"
        }
    }
}
citySelect.addEventListener("change", () => {
    loadWeather(citySelect.value)
})
weatherForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const typed = cityInput.value.trim()

    if (typed === "") {
        loadWeather(citySelect.value)
    } else {
        loadWeather(typed)
    }
})
loadWeather(citySelect.value)