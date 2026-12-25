let hostelName = "MITCHEL";
let price = 300000;
const hostelLocation = "Makerere";
let isAvailable = false;
let rating = 4.5;
let quatity = 4;
let totalprice = price + quatity;
console.log(totalprice);
console.log(typeof hostelName);
console.log(typeof price);
console.log(typeof hostelLocation);
console.log(typeof rating);
console.log(typeof isAvailable);
let isVaccant = true;
let isCheap = true;
let locationSuitable = false;
let canBook = isAvailable && isCheap || locationSuitable;
console.log(canBook);
let prices = 30000;
if(prices <= 25000){
    console.log("Affordable");
}
else {
    console.log("Too expensive");
}
for(let i =0; i <= 4; i++){
    console.log("Hello Joram");
}
let hostels =["MITCHEL", "NSIBIRWA", "NANA", "WAVAH"];
for(let i =0; i < hostels.length; i++){
    console.log(hostels[i]);
}
 // let names ;
function calculateArea(length ,width){
    return length * width;
}
let Area = calculateArea(10, 5);
console.log(Area)
function greeting(name){
    console.log("Welcome, " + name);
}
greeting("Brenny");
const hostel = {
    name: "Mitchel",
    price: 30000,
    isAvailable: true,
    locations: "Kikoni",
    displayinfo: function(){
        console.log("Hello " + this.name);
    }
};
hostel.displayinfo();
hostel.rooms = 20; /// adds a new property
delete hostel.isAvailable /// deletes a property
console.log(hostel.name);
let title = document.getElementById("heading");
console.log(title);
title.textContent = "Welcome to JMarts"
title.style.color = "green";
//  title.style.background = "red"
  title.style.fontSize = "20px"
let userInput = document.getElementById("input");
let button = document.getElementById("button");
let result = document.getElementById("result");
button.style.backgroundColor = "red";
//    <!--   button.addEventListener("click", function() {
//         title.textContent = "BRENNY";
//         title.style.color = "red"; -->
  //  result.textContent = input.value;
//     if(userInput.value.trim() === "") {
//         result.textContent = "Please enter a hostel name";
//     }
//     else {
//         result.textContent = input.value;
//     }
//   //  alert("You have changed the heading");
// });
console.log(userInput.value);
hostels.forEach( function(hostels){
    console.log(hostels)
})
const results = hostels.find(function(hostels){
    return hostels === "NANA";
})
console.log(results);
const availables = hostels.filter(function(hostels){
    return hostels !== "NANA";
})
console.log(availables);
const pricess = [200000, 300000, 400000, 500000];
const affordable = pricess.filter(function(pricess){
    return pricess <= 300000;
});
console.log(affordable);
const numbers = [2,4,5];
const newNumbers = numbers.map(function(numbers){
    return numbers + 5;
});
console.log(newNumbers);
let newHostel = document.createElement("p");
newHostel.textContent = "Mitchel Hall";
document.body.appendChild(newHostel);
let landing = document.getElementById("landing");
let news = document.createElement("p");
news.textContent = "NEW ME";
landing.appendChild(news);
 // landing.remove(); this removes an element from the page
//   let button = document.getElementById("button");
let availabless = document.getElementById("availabless");
button.addEventListener("click", function(){
   let joram = availabless.classList.toggle("booked");
    
   if(joram === true){
    availabless.textContent = "Booked";
    button.textContent = "Cancel booking"
   }
   else {
    availabless.textContent = "Available";
    button.textContent = "Book hostel"
   }
});
let call = document.querySelectorAll(".callme");
call.forEach(function(call){
    console.log(call);
    call.style.color = "red";
    call.classList.toggle("booked");
});
let hostelss = document.querySelectorAll(".hostel-card");
let showBtn = document.getElementById("show-btn");
let showAll = document.getElementById("showAll");

showBtn.addEventListener("click", function(){
    hostelss.forEach(function(hostelss){
        if(hostelss.querySelector(".available")) {
            hostelss.style.display = "block";
        }
        else {
            hostelss.style.display = "none";
        }
    });
})
showAll.addEventListener("click", function(){
    hostelss.forEach(function(hostel){
        hostel.style.display = "block";
    });
});
   

let searchInput = document.getElementById("searchHostel");
let searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function(){
    let hostelCard = document.querySelectorAll(".hostel-card");
    let searchTerm = searchInput.value.toLowerCase();
    hostelss.forEach(function(hostelCard){
        let hostelName = hostelCard.querySelector("h3").textContent.toLowerCase();
        if(hostelName.includes(searchTerm)){
            hostelCard.style.display = "block";
        }
        else {
            hostelCard.style.display = "none";
        }
    });
});

searchInput.addEventListener("input", function(){
    let searchTerm = searchInput.value.toLowerCase();

    hostelss.forEach(function(hostel){
        let hostelName = hostel.querySelector("h3").textContent.toLowerCase();
        if(searchTerm === "" || hostelName.includes(searchTerm)){
            hostel.style.display = "block";
        }
        else{
            hostel.style.display = "none";
        }
    });
}) 





