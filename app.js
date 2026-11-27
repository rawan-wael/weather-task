const forecast = require("./data/forecast")
const geocode = require("./data/geocode")

const country = process.argv[2]

if (!country) {
    console.log("Please type a country name, for example: node app.js egypt")
} else {
    geocode(country, (error, geoData) => {
        if (error) {
            return console.log("Error:", error)
        }

        forecast(geoData.latitude, geoData.longtitude, (error, weatherData) => {
            if (error) {
                return console.log("Error:", error)
            }

            console.log("Country:", geoData.location)
            console.log("Latitude:", geoData.latitude)
            console.log("Longitude:", geoData.longtitude)
            console.log("Temperature:", weatherData.temperature, "°C")
            console.log("Weather:", weatherData.condition)
        })
    })
}