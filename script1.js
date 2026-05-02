const productOnePrice = prompt("Enter the price of product one:");
const productTwoPrice = prompt("Enter the price of product two:");
const productThreePrice = prompt("Enter the price of product three:");
const productFourPrice = prompt("Enter the price of product four:");
const productFivePrice = prompt("Enter the price of product five:");
const productSixPrice = prompt("Enter the price of product six:");


const totalPrice = parseFloat(productOnePrice) + parseFloat(productTwoPrice) + parseFloat(productThreePrice) + parseFloat(productFourPrice) + parseFloat(productFivePrice) + parseFloat(productSixPrice);

const tax = totalPrice * 0.1;

const finalPrice = totalPrice + tax;
alert("The total price including tax is: " + finalPrice);


let deliveryMessage;

if (totalPrice >= 1000) {
    deliveryMessage = "Delivery: Free";
} else {
    deliveryMessage = "Delivery: 200 PKR";
}

let message =
  "Subtotal: " + totalPrice +
  "\nTax: " + tax +
  "\n" + deliveryMessage +
  "\nTotal: " + finalPrice;

alert(message);