function timesTable(number) {
  let j = 12;

  console.log("---------");
  console.log(`    ${number}    `);
  console.log(`  TIMES  `);
  console.log("---------");
  for (let i = 1; i <= j; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
  }
}

timesTable(3);
timesTable(7);

const isEven = (n) => n % 2 === 0;
const countDown = (number) => {
  while (number > 0) {
    console.log("Remaining: " + number);
    number--;
  }
  console.log("Blast off!");
};

const sumUpTo = (n) => {
  let sum = 0;
  for (let i = n; i > 0; i--) {
    sum += i;
  }
  return sum;
};

const sumToN = (n) => (n * (n + 1)) / 2;

let x = 99;
let y = 12;
console.log(`Is ${x} an even number? ${isEven(x) ? "Yes" : "No"}`);
countDown(5);
console.log(`The sum from 1 to ${y} is ${sumUpTo(y)}`);
console.log(`The sum from 1 to ${y} is ${sumToN(y)}`);

const scores = [14, 98, 45, 72, 90, 33, 88, 61, 77, 37, 78];
const passing = scores.filter((score) => score >= 50);
const increment = scores.map((x) => x + 1);
const incrementTwice = increment.map((x) => x + 1);

console.log(scores);
console.log(increment);
console.log(incrementTwice);

// sort — arrange in order:
const sortedAsc = [...scores].sort((a, b) => a - b); // low to high
const sortedDesc = [...scores].sort((a, b) => b - a); // high to low
const total = scores.reduce((sum, score) => sum + score);
console.log(`Scores Array: ${scores}`);
console.log(`Sorted Asc: ${sortedAsc}`);
console.log(`Sorted Desc: ${sortedDesc}`);
console.log(`Total score: ${total}`);

const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
};

console.log(calculator.add(5, 3));
console.log(calculator.subtract(10, 4));
console.log(calculator.multiply(6, 7));
