const apiKey = "8dcb56732322762934ecee1f4272740c";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const search = document.querySelector(".search input");
const btn = document.querySelector(".search button");
const weatherbtn = document.querySelector(".logo2");


async function weather(cityname) {
    const response = await fetch(apiUrl + cityname + `&appid=${apiKey}`);


    if (response.status == 404) {
        document.querySelector(".errormsg").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
    else {

        var data = await response.json();

        //console.log(data);

        document.querySelector(".cityname").innerHTML = data.name;
        document.querySelector(".temperature").innerHTML = Math.round(data.main.temp) + "°c";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

        if (data.weather[0].main == "Clear") {
            weatherbtn.src = "./photos/clear.png";
        }
        else if (data.weather[0].main == "Cloud") {
            weatherbtn.src = "./photos/clouds.png";
        }
        else if (data.weather[0].main == "Rain") {
            weatherbtn.src = "./photos/rain.png";
        }
        else if (data.weather[0].main == "Drizzle") {
            weatherbtn.src = "./photos/drizzle.png";
        }
        else if (data.weather[0].main == "Cloud") {
            weatherbtn.src = "./photos/clouds.png";
        }
        else if (data.weather[0].main == "Mist") {
            weatherbtn.src = "./photos/mist.png";
        }
        else if (data.weather[0].main == "Snow") {
            weatherbtn.src = "./photos/snow.png";
        }
        else if (data.weather[0].main == "Humidity") {
            weatherbtn.src = "./photos/humidity.png";
        }
        else if (data.weather[0].main == "Wind") {
            weatherbtn.src = "./photos/wind.png";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".errormsg").style.display = "none";
    }
}

btn.addEventListener("click", () => {
    weather(search.value);
})





