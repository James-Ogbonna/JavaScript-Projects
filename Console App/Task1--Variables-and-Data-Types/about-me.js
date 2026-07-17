const name = "Ogbonna James Chinyere";
const country = "Nigeria";
let age = 44;
let isStudent = true;
let favouriteFood = null;
console.log("Name:", name);
console.log("Nationality:", country);
console.log("Age: ", age);
console.log("Are you a student?", isStudent ? "Yes" : "No");
console.log(
  "My favourite food:",
  favouriteFood ? favouriteFood : "Not specified",
);
console.log(
  `My name is ${name}. I'm ${isStudent ? "a" : ""} ${age} ${isStudent ? "year old student" : "years old"} from ${country}.`,
);
console.log(`Incrementing my age by one = ${(age += 1)}`);

console.log(`Type of name: ${typeof name}`);
console.log(`Type of country: ${typeof country}`);
console.log(`Type of age: ${typeof age}`);
console.log(`Type of isStudent: ${typeof isStudent}`);
console.log(`Type of favouriteFood: ${typeof favouriteFood}`);
