const apiKey = "8a0f7374b515703d77cc2f7551ae134c" // Replace with your actual API key
const baseUrl = "https://api.openweathermap.org/data/2.5/weather";

async function getWeather() {
    const city = document.getElementById("city").value;
    if (!city) {
        alert("Please enter a city name.");
        return;
    }

    try {
        const response = await fetch(`${baseUrl}?q=${city},IN&appid=${apiKey}&units=metric`);
        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found!");
            return;
        }

        // Extract necessary data
        const temp = data.main.temp;
        const humidity = data.main.humidity;
        const condition = data.weather[0].main; // e.g., "Clear", "Clouds", "Rain"
        const iconCode = data.weather[0].icon; // OpenWeatherMap icon code

        // Update UI
        document.getElementById("city-name").textContent = `Weather in ${city}`;
        document.getElementById("temp").textContent = `Temperature: ${temp}°C`;
        document.getElementById("humidity").textContent = `Humidity: ${humidity}%`;
        document.getElementById("condition").textContent = `Condition: ${condition}`;
        
        // Set the weather icon (from OpenWeatherMap)
        document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    } catch (error) {
        console.error("Error fetching weather data:", error);
        alert("Something went wrong. Try again.");
    }
}
const indianCities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata", "Pune", "Jaipur", "Lucknow", "Kanpur", "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam", "Patna", "Vadodara", "Ghaziabad", "Ludhiana"];

const cityInput = document.getElementById("city");
const dataList = document.getElementById("city-list");

cityInput.addEventListener("input", function() {
    dataList.innerHTML = ""; // Clear previous suggestions
    const inputValue = cityInput.value.toLowerCase(); // Convert input to lowercase

    if (inputValue.length === 0) return; // Avoid showing all cities when input is empty

    const filteredCities = indianCities.filter(city => city.toLowerCase().includes(inputValue)); // Partial match search

    filteredCities.forEach(city => {
        const option = document.createElement("option");
        option.value = city;
        dataList.appendChild(option);
    });
});

