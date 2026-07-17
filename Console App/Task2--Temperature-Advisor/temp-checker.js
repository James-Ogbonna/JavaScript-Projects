let temperature = 49;
let isSunny = false;
let message = "";
let advice = "";

if (temperature > 35) {
  message = "Very hot";
} else if (temperature > 25 && temperature <= 35) {
  message = "Warm and nice";
} else if (temperature >= 15 && temperature <= 25) {
  message = "A bit cool";
} else if (temperature < 15) {
  message = "Cold! Wear a coat.";
}
console.log(message);

if (temperature > 20 && isSunny) {
  console.log("Perfect beach day!");
}
if (temperature < 10 || !isSunny) {
  console.log("Stay home today.");
}

advice = temperature > 25 ? "Sunscreen needed" : "No sunscreen needed";
console.log(advice);

console.log("Type of temperature:", typeof temperature);
console.log("Type of isSunny:", typeof isSunny);
console.log("Type of message:", typeof message);
console.log("Type of advice:", typeof advice);
