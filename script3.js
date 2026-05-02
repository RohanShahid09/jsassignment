
const cities = ["Karachi", "Lahore", "Islamabad", "Peshawar", "Quetta"];

const userInput = prompt("Enter a city name:");

if(cities.includes(userInput)){
    alert("City found in the list.");
}
else{
    alert("City not found in the list.");
}