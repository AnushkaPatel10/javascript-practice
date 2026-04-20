const button = document.getElementById("search-button");
const input = document.getElementById("city-input");
const cityNameElem = document.getElementById("city-name");
const cityTimeElem = document.getElementById("city-time");
const cityTempElem = document.getElementById("city-temp");

async function getData(city) {
    const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=5d1f216374d143419b9135601252708&q=${city}&aqi=yes`
    );
    return await response.json();
}

button.addEventListener("click", async () => {
    const value = input.value;
    const result = await getData(value);

        cityNameElem.innerText = `${result.location.name}, ${result.location.region} - ${result.location.country}`;
        cityTimeElem.innerText = `${result.location.localtime}`;
        cityTempElem.innerText = `${result.current.temp_c}°C`;
});
