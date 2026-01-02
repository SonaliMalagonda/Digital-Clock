var timeText = document.querySelector('.container h1')
var timeStatus = document.querySelector('#time-status')
var dayText = document.querySelector('#day-text')
var dateText = document.querySelector('#date-text')
var icon = document.querySelector('#icon')

var allDays = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
icon.setAttribute('class','')

let dateTmpObj = new Date()
let day = dateTmpObj.getDate()
let month = dateTmpObj.getMonth()
let year = dateTmpObj.getFullYear()


day = day < 10 ? `0${day}` :day
month = month < 10 ? `0${month}` :month
year = year < 10 ? `0${year}` :year

let dateStr = `${day}-${month}-${year}`

dateText.innerHTML = dateStr
dayText.innerHTML = allDays[dateTmpObj.getDay()]


function getCurrentTime(){
  let dateObj = new Date();
  let hour = dateObj.getHours();
  let mins = dateObj.getMinutes();
  let seconds = dateObj.getSeconds();

 
  console.log(hour)
  if(hour >=0 && hour <12){
    icon.setAttribute('class','ri-sun-foggy-fill')
  }else if(hour >=12 && hour <18){
    icon.setAttribute('class','ri-sun-cloudy-fill')
  }else if(hour >=18 && hour <23){
    icon.setAttribute('class','ri-moon-fill')  
  }
  let timeStatusText = hour < 12 ? "Am" : "PM"
  hour = hour > 12 ? hour - 12: hour

  timeStatus.innerHTML  = timeStatusText

  hour = hour < 10 ? `0${hour}`: hour;
  mins = mins < 10 ? `0${mins}` :mins;
  seconds = seconds < 10 ? `0${seconds}`:seconds;

  let completeTime = `${hour} :${mins} :${seconds}`;
  timeText.innerHTML = completeTime;
}

setInterval(()=>{
    getCurrentTime();
} , 1000);