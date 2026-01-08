import { getWeather, weatherIcon, parseDate} from "./weatherAPI";

const form = document.querySelector("#submit-form");
const input = document.querySelector("#weather-location");
const weatherCard = document.querySelector(".weather-data");
const degreeSymbol = '\u00B0'
const errorMessage = document.querySelector(".error-message")


//submit form//
export function submitForm(){
    form.addEventListener('submit', async (e)=>{
        e.preventDefault();

        //clear weatherCard//
        weatherCard.innerHTML = "";

        //clear error message//
        errorMessage.innerHTML = "";

        try{

            //status message//
            errorMessage.textContent = "Loading...."
            //process user input//
            let weather = await getWeather(input.value.trim());

            //status message//
            errorMessage.textContent = ""

            //add current weather card//
            await createCurrentWeatherCard(weather, 0);
            
            //add forceast cards//
            await createForecastWeatherCard(weather)

        } catch (err){
            errorMessage.innerHTML = err.message;
        }





    })
}


//create Weather Card//
async function createCurrentWeatherCard(processedWeather, index){
    //create current weather card//
    const currentWeatherCard = document.createElement("div");
    currentWeatherCard.className = "current-weather";

    //header for current weather card//
    const currentWeatherHeader = document.createElement("h1")
    currentWeatherHeader.className = "current-weather-header"
    currentWeatherHeader.textContent = `Current Weather for ${processedWeather.location} on ${parseDate(processedWeather.weather[index].date).day}, ${parseDate(processedWeather.weather[index].date).date} ${parseDate(processedWeather.weather[index].date).month} ${parseDate(processedWeather.weather[index].date).year}`;

    console.log(parseDate(processedWeather.weather[index].date))

    //Max temp//
    const currentMaxTemp = document.createElement("div")
    currentMaxTemp.className = "max-temp"
    currentMaxTemp.textContent = `High : ${processedWeather.weather[index].tempmax} ${degreeSymbol}`;

    //Min temp//
    const currentMinTemp = document.createElement("div")
    currentMinTemp.className = "min-temp"
    currentMinTemp.textContent = `Low : ${processedWeather.weather[index].tempmin} ${degreeSymbol}`;

    //Current temp//
    const currentTemp = document.createElement("div")
    currentTemp.className = "temp"
    currentTemp.textContent = `Current Temp : ${processedWeather.weather[index].temp} ${degreeSymbol}`;

    //Icon//
    const currentWeatherIcon = document.createElement("img");
    currentWeatherIcon.className = "current-weather-icon"
    currentWeatherIcon.src = await weatherIcon(processedWeather.weather[index].icon)




    currentWeatherCard.appendChild(currentWeatherHeader);
    currentWeatherCard.appendChild(currentTemp);
    currentWeatherCard.appendChild(currentMaxTemp);
    currentWeatherCard.appendChild(currentMinTemp);
    currentWeatherCard.appendChild(currentWeatherIcon)
    

    weatherCard.appendChild(currentWeatherCard);
}

//create forecast card//
async function createForecastWeatherCard(processedWeather){

    const forecastCard = document.createElement("div");
    forecastCard.className = "forecast-weather";

    const title = document.createElement("h2");
    title.className = "forecast-weather-title";
    title.textContent = "Forecasted Weather"

    forecastCard.appendChild(title)

    const weatherArray = processedWeather.weather;

    for(const dailyWeather of weatherArray.slice(1)){

    //create current weather card//
    const forecastWeatherCard = document.createElement("div");
    forecastWeatherCard.className = "forecast-weather-card";

    //create card title//
    const cardTitle = document.createElement("h3");
    cardTitle.className = "forecast-card-title"
    cardTitle.textContent = `${parseDate(dailyWeather.date).day}`


    //Max temp//
    const forecastMaxTemp = document.createElement("div")
    forecastMaxTemp.className = "max-temp"
    forecastMaxTemp.textContent = `High : ${dailyWeather.tempmax} ${degreeSymbol}`;

    //Min temp//
    const forecastMinTemp = document.createElement("div")
    forecastMinTemp.className = "min-temp"
    forecastMinTemp.textContent = `Low : ${dailyWeather.tempmin} ${degreeSymbol}`;

    //Icon//
    const forecastWeatherIcon = document.createElement("img");
    forecastWeatherIcon.className = "forecast-weather-icon"
    forecastWeatherIcon.src = await weatherIcon(dailyWeather.icon)

    
    
    forecastWeatherCard.appendChild(cardTitle)
    forecastWeatherCard.appendChild(forecastMaxTemp);
    forecastWeatherCard.appendChild(forecastMinTemp);
    forecastWeatherCard.appendChild(forecastWeatherIcon);
    

    forecastCard.appendChild(forecastWeatherCard)

    }

    weatherCard.appendChild(forecastCard);


}





