const image = document.querySelector("img");
// const errorMessage = document.querySelector(".error-message");



//process Visual Crossing API call json to provide truncated weatherdata//
export function processWeather(weatherData){

    const days = weatherData.days.slice(0,6).map(day => ({
        tempmax : day.tempmax,
        tempmin : day.tempmin,
        temp : day.temp,
        icon : day.icon,
        description : day.description,
        date : day.datetime,
    }))


    return {
        location: weatherData.resolvedAddress,
        weather : days
    }

}

//fetch data and process data from the API//

export async function getWeather(searchTerm){

    try{

        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchTerm}?unitGroup=metric&key=8CV888MC3HQK2PFNR5L44X7HK&contentType=json`);
        if(!response.ok){
        throw new Error(`HTTP error! status: ${response.status}`)
        }

        const weatherData = await response.json();

        if(!weatherData.days){
        throw new Error ("No Weather data exists here")
        }

        let weatherInfo = processWeather(weatherData);
        console.log(weatherInfo);
        console.log(weatherData)
        return weatherInfo;

    }
    catch(error){

        // errorMessage.textContent = error.message
        console.log(error.message)
        throw error;

    }

    }

export async function weatherIcon(iconDescription){

    const parsedIconDescription = `${iconDescription.trim()} weather`

    try{

        const response = await fetch(`https://api.giphy.com/v1/gifs/translate?api_key=JJ1cP4S4AfGiVMp5Cz67jxUTsU0S28fa&s=${parsedIconDescription}&weirdness=1`);
        if(!response.ok){
        throw new Error(`HTTP error! status: ${response.status}`)
        }

        const gifyData = await response.json();
        if(!gifyData.data){
        throw new Error ("No GIFY exists here")
        }
        return gifyData.data.images.original.url;

    }
    catch(error){

        
        console.log(error.message);
        throw error;

    }

}

//date conversion helper function//

export function parseDate(dateString){

    const dateObject = new Date (`${dateString}T00:00:00`);

    const dayArray = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

    const monthArray = [
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June",
                    "July",
                    "August",
                    "September",
                    "October",
                    "November",
                    "December"
                    ];

    const parsedDateObject = {
        day : dayArray[dateObject.getDay()],
        date: dateObject.getDate(),
        month : monthArray[dateObject.getMonth()],
        year : dateObject.getFullYear(),

    }

    return parsedDateObject

}
    









