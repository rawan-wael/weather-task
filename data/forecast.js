const request = require("request")
const config = require("../config")
const forecast = (latitude, longtitude, callback) => {
  const url = "https://api.weatherapi.com/v1/current.json?key=" + config.weatherKey + "&q=" + latitude + "," + longtitude
    request({ url, json: true }, (error, response) => {
        if (error) {
            callback("Unable to connect to weather service", undefined)
        } else if (response.body.error) {
            callback(response.body.error.message, undefined)
        } else {
            callback(undefined, {
                temperature: response.body.current.temp_c,
                condition: response.body.current.condition.text
            })
        }
    })
}

module.exports = forecast