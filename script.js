// Adding API key for weather service
const API_KEY = '46c50caeb66986ea63d981c1129174d7';
// Adding base URL for weather API
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Getting references to HTML elements because they will be used multiple times
const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-button');
const weatherDisplay = document.getElementById('weather-display');

// Adding event listener to the search button to fetch weather data when clicked
searchButton.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeatherData(city);
    }
});

// Function to fetch weather data from the API
function fetchWeatherData(city) {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('City not found');
            }
            return response.json();
        })
        .then(data => {
            displayWeatherData(data);
            //Adding this to call the extended display function as well.
            displayExtendedWeatherData(data);
        });        
}
// Function to display weather data on the webpage
function displayWeatherData(data) {
    document.getElementById("city-name").textContent = `Weather in ${data.name}`;
    document.getElementById("temperature").textContent = `Temperature: ${data.main.temp} °C`;
    document.getElementById("humidity").textContent = `Humidity: ${data.main.humidity}%`;
    document.getElementById("weather-condition").textContent = `Condition: ${data.weather[0].description}`;
    document.getElementById("wind-speed").textContent = `Wind Speed: ${data.wind.speed} km/h`;
    // Fetch country info using the country code from weather data
    getCountryInfo(data.sys.country);
}
// Adding extra features like feels like, pressure, sunrise and sunset times
function displayExtendedWeatherData(data) {
    const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
    const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();

    document.getElementById("sunrise").textContent = `Sunrise: ${sunrise}`;
    document.getElementById("sunset").textContent = `Sunset: ${sunset}`;
    document.getElementById("feelsLike").textContent = `Feels Like: ${data.main.feels_like} °C`;
    document.getElementById("pressure").textContent = `Pressure: ${data.main.pressure} hPa`;
}
// Adding the second API to find the country information based on city name
//Adding function for second API
async function getCountryInfo(countryCode) {
    try {
        const response = await fetch(
            `https://restcountries.com/v3.1/alpha/${countryCode}`
        );
        const data = await response.json();
        const country = data[0];
        
        // Display country info
        document.getElementById('capital').textContent = 
            `Capital: ${country.capital[0]}`;
            
        document.getElementById('population').textContent = 
            `Country Population: ${country.population.toLocaleString()}`;
            
        document.getElementById('region').textContent = 
            `Region: ${country.region}`;
            
    } catch (error) {
        console.log('Could not fetch country data');
    }
}


