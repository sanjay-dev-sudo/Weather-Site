const API_KEY="bdeed427906a4216966122733262002";

const body=document.body;
const weatherBox=document.getElementById("weatherBox");
const themeBtn=document.querySelector(".themeBtn");
const input=document.getElementById("cityInput");

/* KEYBOARD */
input.addEventListener("keydown",e=>{
 if(e.key==="Enter") getWeather();
 if(e.key==="Escape"){
  input.value="";
  weatherBox.innerHTML="<p>Search a city 🌍</p>";
 }
});

/* LOAD THEME */
if(localStorage.getItem("theme")==="dark"){
 body.classList.add("dark");
 themeBtn.textContent="☀️";
}

/* LOAD LAST CITY */
window.onload=()=>{
 const last=localStorage.getItem("lastCity");
 if(last){
  input.value=last;
  getWeather();
 }
};

function toggleTheme(){
 body.classList.toggle("dark");
 if(body.classList.contains("dark")){
  localStorage.setItem("theme","dark");
  themeBtn.textContent="☀️";
 }else{
  localStorage.setItem("theme","light");
  themeBtn.textContent="🌙";
 }
}

async function getWeather(){

 const city=input.value;
 if(!city) return;

 localStorage.setItem("lastCity",city);
 weatherBox.innerHTML=`<div class="loader"></div>`;

 const url=`https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7&aqi=yes`;

 try{
  const res=await fetch(url);
  const data=await res.json();

  if(data.error){
   weatherBox.innerHTML="City not found ❌";
   return;
  }

  updateBackground(data.current.condition.text.toLowerCase());

  let html=`
   <div class="current">
    <h3>${data.location.name}, ${data.location.country}</h3>
    <img src="${data.current.condition.icon}">
    <div class="temp">${data.current.temp_c}°C</div>
    <p>${data.current.condition.text}</p>
   </div>
  `;

  html+=`<div class="hourly">`;
  data.forecast.forecastday[0].hour.slice(0,12).forEach(h=>{
   html+=`
    <div class="hour">
     <p>${h.time.split(" ")[1]}</p>
     <img src="${h.condition.icon}">
     <p>${h.temp_c}°</p>
    </div>`;
  });
  html+=`</div>`;

  html+=`<div class="daily">`;
  data.forecast.forecastday.forEach(d=>{
   html+=`
    <div class="day">
     <span>${d.date}</span>
     <span>${d.day.avgtemp_c}°C</span>
    </div>`;
  });
  html+=`</div>`;

  weatherBox.innerHTML=html;

 }catch{
  weatherBox.innerHTML="Error loading ⚠️";
 }
}

function updateBackground(condition){
 if(condition.includes("sun")||condition.includes("clear")){
  body.style.background="linear-gradient(135deg,#f6d365,#fda085)";
 }
 else if(condition.includes("rain")){
  body.style.background="linear-gradient(135deg,#4facfe,#00f2fe)";
 }
 else if(condition.includes("cloud")){
  body.style.background="linear-gradient(135deg,#bdc3c7,#2c3e50)";
 }
 else{
  body.style.background="linear-gradient(135deg,#667eea,#764ba2)";
 }
}