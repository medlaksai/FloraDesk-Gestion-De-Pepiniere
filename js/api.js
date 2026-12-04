export const getData = async () => {
    const response = await fetch("./data/plants.json");

    if (!response.ok) {
        throw new Error(`Error ${response.status}`);
    }

    const data = await response.json();
    return data.plants;
};

export async function geocoding(city){
    const url = "https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1&language=fr"
    const response = await fetch(url)
    if(!response.ok){
        throw new Error("Service indisponible")
    }
    const data = await response.json()
    if(!data.results){
        throw new Error("Ville introuvable")
    }
    return data.results[0]
}

export async function getWeather(latitude , longitude){
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude
        + "&current=temperature_2m,relative_humidity_2m,dew_point_2m,wind_speed_10m,precipitation"
        + "&daily=precipitation_probability_max&forecast_days=1&timezone=auto"

    const response = await fetch(url)
    if(!response.ok){
        throw new Error("Service indisponible")
    }
    return await response.json()
}