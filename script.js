function getWeather(){
    const resultDiv = document.getElementById('result');
    const city = document.getElementById('city').value.trim();

    // Check for empty city and display error in the result div instead of alert()
    if(city === ""){
        resultDiv.innerHTML = `<p class="error-message">Please enter a city name.</p>`;
        return;
    }

    resultDiv.innerHTML = `<p class="loading-message">Fetching weather data...</p>`;
    
    // Fetch data via the PHP proxy
    fetch(`weather.php?city=${city}`)
    .then(response => {
        // Check for non-200 HTTP status, though the PHP wrapper usually masks this
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        // WeatherAPI uses an 'error' object for location not found or invalid key
        if (data.error) {
            resultDiv.innerHTML = `<p class="error-message">City not found or API issue: ${data.error.message}</p>`;
            return;
        }

        // --- Correctly access data from WeatherAPI.com response structure ---
        const locationName = data.location.name;
        const condition = data.current.condition.text;
        const tempC = data.current.temp_c;
        const humidity = data.current.humidity;

        // Corrected innerHTML typo (was innerHtml) and updated content structure
        resultDiv.innerHTML = `
        <div class="weather-result">
            <h2>📍Weather in ${locationName}</h2>
            <p><b>${condition}</b></p>
            <p>🌡️Temperature: ${tempC} °C</p>
            <p>💧Humidity: ${humidity}%</p>
        </div>
        `;

    }).catch(error => {
        console.error('Fetch error:', error);
        resultDiv.innerHTML = `<p class="error-message">Error retrieving data. ${err}</p>`;
    });
}
