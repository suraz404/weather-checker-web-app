// step-1 select dom element
let cityName = document.querySelector(".weather_city");
let dateTime = document.querySelector(".weather_date_time");
let w_forecast = document.querySelector(".weather_forecast");
let w_icon = document.querySelector(".weather_icon");
let w_temperature = document.querySelector(".weather_temperature");
let w_minTem = document.querySelector(".weather_min");
let w_maxTem = document.querySelector(".weather_max");

let w_feelsLike = document.querySelector(".weather_feelsLike");
let w_humidity = document.querySelector(".weather_humidity");
let w_wind = document.querySelector(".weather_wind");
let w_pressure = document.querySelector(".weather_pressure");
let citySearch = document.querySelector(".weather_search");



// step 2 - fetch weather data :
//->define a function to fetch dara from openmweathermap API using fetch api
//->extract relevent data from api

//step 4: display city name

// to get the actual country 

//step:5 format date and time

//step 6 display 

function getCountryName(code) {
    return new Intl.DisplayNames([code], { type: "region" }).of(code);
}

//step-5 to get time
const getDateTime = (dt)=>{

const curDate = new Date(dt*1000);

console.log(curDate);


const options ={
    weekday:"long",
    year:'numeric',
    month:'long',
    day:"numeric",
    hour:'numeric',
    minute:'numeric',
};

const formmater = new Intl.DateTimeFormat("en-US",options);

return formmater.format(curDate);
}
let city ="Butwal";

//step-7 search functionalityy
citySearch.addEventListener('submit',(e)=>{
    e.preventDefault();
    let cityName= document.querySelector('.city_name');
     city = cityName.value;
     getWeatherData();
     cityName.value="";

})
const getWeatherData = async ()=>{

    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=ff9ddc50409929fa564cb46c0c4d7b8d`;


    try {
        const res = await fetch(weatherUrl);
        const data = await res.json();

        console.log(data)

        const {main,name , weather , wind ,sys,dt} = data;

        cityName.innerHTML = `${name},${getCountryName(sys.country) }`;
        dateTime.innerHTML = getDateTime(dt);
        w_forecast.innerHTML = weather[0].main;
        w_icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" alt="${weather[0].main}"/>`;
        w_temperature.innerHTML  = `${((main.temp)-273.15).toFixed(2)}&#176 C `
        w_minTem.innerHTML=`Min: ${(main.temp_min - 273.15).toFixed()}&#176 C `
        w_maxTem.innerHTML=`Max: ${(main.temp_max - 273.15).toFixed()}&#176 C`

       w_feelsLike.innerHTML =`${(main.feels_like - 273.15).toFixed()}&#176 C`;
       w_humidity.innerHTML =`${main.humidity}%`;
       w_wind.innerHTML =`${wind.speed}m/s`;
       w_pressure.innerHTML =`${main.pressure} hPa`;


        
    } catch (error) {
        
    }
}





document.body.addEventListener('load',getWeatherData());






