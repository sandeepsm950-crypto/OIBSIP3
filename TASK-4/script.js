const apiKey = "Bangalore";

function getWeather() {
    let city = document.getElementById("city").value;
    let result = document.getElementById("result");

    if (city === "") {
        result.innerText = "Please enter a city name";
        return;
    }

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod !== 200) {
                result.innerText = "City not found";
                return;
            }

            let temp = data.main.temp;
            let humidity = data.main.humidity;
            let condition = data.weather[0].description;

            result.innerHTML = `
                Temperature: ${temp} °C <br>
                Humidity: ${humidity}% <br>
                Condition: ${condition}
            `;
        })
        .catch(() => {
            result.innerText = "Error fetching data";
        });
}
