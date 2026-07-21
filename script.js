
const personName = "Best Friend";
const birthday = new Date("20 july, 2026 02:00:00").getTime();


document.getElementById("personName").innerHTML = personName;


document.querySelector(".cover").onclick = function(){

document.querySelector(".page").style.display="block";

this.style.transform="rotateY(-160deg)";

document.getElementById("music").play();

}


setInterval(function(){

let now = new Date().getTime();

let distance = birthday-now;

let days=Math.floor(distance/(1000*60*60*24));

let hours=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

let minutes=Math.floor((distance%(1000*60*60))/(1000*60));

let seconds=Math.floor((distance%(1000*60))/1000);

document.getElementById("days").innerHTML=days;
document.getElementById("hours").innerHTML=hours;
document.getElementById("minutes").innerHTML=minutes;
document.getElementById("seconds").innerHTML=seconds;

},1000);


function flowers(){

let flower=document.createElement("div");

flower.className="flower";

flower.innerHTML="🌸";

flower.style.left=Math.random()*100+"vw";

flower.style.animationDuration=(Math.random()*5+5)+"s";

document.body.appendChild(flower);

setTimeout(function(){

flower.remove();

},10000);

}

setInterval(flowers,300);


document.getElementById("celebrate").onclick=function(){

for(let i=0;i<80;i++){

let flower=document.createElement("div");

flower.innerHTML="🌸";

flower.className="flower";

flower.style.left=Math.random()*100+"vw";

flower.style.top="100vh";

flower.style.animationDuration="2s";

document.body.appendChild(flower);

setTimeout(function(){

flower.remove();

},2500);

}

alert("🎉 Happy Birthday "+personName+" ❤️");

}