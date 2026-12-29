let hostelName = "MITCHEL";
let price = 300000;
const hostelLocation = "Makerere";
let isAvailable = false;
let rating = 4.5;
let quatity = 4;
let totalprice = price * quatity;
console.log(totalprice);
console.log(typeof hostelName);
console.log(typeof price);
console.log(typeof hostelLocation);
console.log(typeof rating);
console.log(typeof isAvailable);
let isCheap = true;
let locationSuitable = false;
let canBook = isAvailable && (isCheap || locationSuitable);
console.log(canBook);
// let prices = 30000;
// if(prices <= 25000){
//     console.log("Affordable");
// }
// else {
//     console.log("Too expensive");
// }
for(let i =0; i <= 4; i++){
    console.log("Hello Joram");
}
let hostels =["MITCHEL", "NSIBIRWA", "NANA", "WAVAH"];
for(let i =0; i < hostels.length; i++){
    console.log(hostels[i]);
}
 // let names ;
function calculateArea(length, width) {
    return length * width;
}

let area = calculateArea(10, 5);
console.log(area);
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


const userInput = document.getElementById("input");
const bookingButton = document.getElementById("button");
const resultElement = document.getElementById("result");

bookingButton.style.backgroundColor = "red";

console.log(userInput.value);

hostels.forEach(function(hostel) {
    console.log(hostel);
});

const foundHostel = hostels.find(function(hostel) {
    return hostel === "NANA";
});

console.log(foundHostel);

const hostelsWithoutNana = hostels.filter(function(hostel) {
    return hostel !== "NANA";
});
console.log(hostelsWithoutNana);

const prices = [200000, 300000, 400000, 500000];

const affordable = prices.filter(function(price) {
    return price <= 300000;
});
console.log(affordable);

const numbers = [2, 4, 5];

const newNumbers = numbers.map(function(number) {
    return number + 5;
});
console.log(newNumbers);

const newHostel = document.createElement("p");
newHostel.textContent = "Mitchel Hall";
document.body.appendChild(newHostel);

const landing = document.getElementById("landing");

const news = document.createElement("p");
news.textContent = "NEW ME";
landing.appendChild(news);

// landing.remove(); // Removes an element from the page

const availabilityElement = document.getElementById("availabless");

bookingButton.addEventListener("click", function() {
    const isBooked = availabilityElement.classList.contains("booked");

    if (isBooked === false) {
        availabilityElement.classList.add("booked");
        availabilityElement.textContent = "Booked";
        bookingButton.textContent = "Cancel booking";
    }
    else {
        availabilityElement.classList.remove("booked");
        availabilityElement.textContent = "Available";
        bookingButton.textContent = "Book hostel";
    }
});

const callElements = document.querySelectorAll(".callme");

callElements.forEach(function(element) {
    console.log(element);
    element.style.color = "red";
    element.classList.toggle("booked");
});

const hostelCards = document.querySelectorAll(".hostel-card");

const showAvailableButton = document.getElementById("show-btn");
const showAllButton = document.getElementById("showAll");

showAvailableButton.addEventListener("click", function() {
    hostelCards.forEach(function(hostelCard) {
        if (hostelCard.querySelector(".available")) {
            hostelCard.style.display = "block";
        }
        else {
            hostelCard.style.display = "none";
        }
    });
});

showAllButton.addEventListener("click", function() {
    hostelCards.forEach(function(hostelCard) {
        hostelCard.style.display = "block";
    });
});

const searchInput = document.getElementById("searchHostel");

searchInput.addEventListener("input", function() {
    const searchTerm = searchInput.value.toLowerCase();

    hostelCards.forEach(function(hostelCard) {
        const hostelName = hostelCard.querySelector("h3").textContent.toLowerCase();

        if (searchTerm === "" || hostelName.includes(searchTerm)) {
            hostelCard.style.display = "block";
        }
        else {
            hostelCard.style.display = "none";
        }
    });
});