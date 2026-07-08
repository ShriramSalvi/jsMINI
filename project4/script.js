
let cityInput = document.getElementById('city-input');
let searchButton= document.getElementById('search-button');

let cityName = document.getElementById('cityName');
let cityTemprature = document.getElementById('cityTemprature');




searchButton.addEventListener('click',()=>{
    
    const api = `http://api.weatherapi.com/v1/current.json?key=d6c75c599e8849c7b3233806260807&q=${cityInput.value}&aqi=yes`;
    fetch(api)
    .then((resposne)=>{
      return   resposne.json();
    })
    .then((data)=>{
    
    
    cityName.innerHTML=`City <span>${data.location.name}</span>`;
    cityTemprature.innerHTML=`Temprature <span>${data.current.temp_c}°C</span>`;
     })
    .catch((err)=>{
        console.log(err);
    })
})