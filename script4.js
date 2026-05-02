

const fruits = ["Apple", "Banana", "Cherry", "Date", "Watermelon", "Grapes", "Mango", "Pineapple", "Strawberry", "Blueberry"];

console.log(fruits);

fruits.pop();

console.log(fruits);

fruits.push("Kiwi");

console.log(fruits);

fruits.shift();

console.log(fruits);

fruits.unshift("Orange");

console.log(fruits);

fruits.splice(2, 0, "Peach");

console.log(fruits);

fruits.splice(4, 1);

console.log(fruits);

const selectedFruits = fruits.slice(1, 5);

console.log(selectedFruits);