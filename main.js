// 01. Personalized Greeting
var userName = window.prompt("Enter Your Name");
var userAge = window.prompt("Enter Your Age");
var yearBorn = 2026 - userAge;

console.log(
  "Hello " +
    userName +
    "! You are " +
    userAge +
    " years old and you were born around " +
    yearBorn,
);

// ==========================================

/*
// 2. Currency Converter
var egp = Number(window.prompt("Enter Amount"));
var egpToUsd = egp / 47.22;
var egpToEur = egp / 54.35;
var egpToGbp = egp / 61.95;
// "1000 EGP = $21.18 USD, €18.40 EUR, £16.14 GBP"
console.log(
  `${egp} EGP = $${egpToUsd.toFixed(2)} USD, €${egpToEur.toFixed(2)} EUR, £${egpToGbp.toFixed(2)} GBP.`,
);
*/

// ==========================================

/*
// 3. Even or Odd Checker
var num = Number(window.prompt("Enter Number"));
if (num % 2 == 0) {
  console.log(num + " is an even number");
} else if (num % 2 == 1) {
  console.log(num + " is an odd number");
}
*/

// ==========================================

/*
// 4. Time of Day Greeting
var hour = 14;
// hour = 8;
// hour = 20;
if (hour <= 11) {
  console.log("Good morning!");
} else if (hour <= 17) {
  console.log("Good afternoon!");
} else if (hour <= 23) {
  console.log("Good evening!");
}
*/

// ==========================================

/*
// 5. Average Score Calculator
var score1 = Number(window.prompt("Enter Your Score_1"));
var score2 = Number(window.prompt("Enter Your Score_2"));
var score3 = Number(window.prompt("Enter Your Score_3"));
var averageScore = (score1 + score2 + score3) / 3;
if (averageScore >= 50) {
  console.log("Average: " + averageScore.toFixed(2) + ", Status: Pass");
} else {
  console.log("Average: " + averageScore.toFixed(2) + ", Status: Fail");
}
*/

// ==========================================

/*
// 6. Simple Calculator
var num1 = Number(window.prompt("Enter Number"));
var operator = window.prompt("Enter Arithmetic Operator (+ || - || * || /)");
var num2 = Number(window.prompt("Enter Another Number"));
var result;
switch (operator) {
  case "+":
    result = num1 + num2;
    console.log(`${num1} + ${num2} = ${result}`);
    break;
  case "-":
    result = num1 - num2;
    console.log(`${num1} - ${num2} = ${result}`);
    break;
  case "*":
    result = num1 * num2;
    console.log(`${num1} * ${num2} = ${result}`);
    break;
  case "/":
    result = num1 / num2;
    console.log(`${num1} / ${num2} = ${result}`);
    break;
  default:
    console.log(`Enter Valid Operator`);
}
*/

// ==========================================

/*
// 7. Multiplication Table
var num = Number(window.prompt("Enter Number"));
for (var i = 1; i <= 10; i++) {
  console.log(`${num} * ${i} = ${num * i}`);
}
*/

// ==========================================

/*
// 8. Even Numbers Printer
var evenNum = "";
for (var i = 2; i <= 10; i += 2) {
  evenNum += i;
  console.log("" + i);
}
console.log(evenNum);
*/

// ==========================================

/*
// 9. Factorial Calculator
var accumulator = 1;
for (var i = 5; i >= 1; i--) {
  accumulator *= i;
}
console.log(accumulator);
*/

// ==========================================
/*
// 10. Smallest Integer Finder
var n = 1;
while (n * n <= 50) {
  n++;
}
console.log(n);
*/

// ==========================================

/*
// 11. Value Swapper
var num1 = Number(window.prompt("Enter Number"));
var num2 = Number(window.prompt("Enter Another Number"));

console.log(`Before Swapping: Num1 = ${num1}, Num2 = ${num2}`);
//       5     10
num1 = num1 + num2;
//      15     10
num2 = num1 - num2;
//      15     5
num1 = num1 - num2;
console.log(`After Swapping: Num1 = ${num1}, Num2 = ${num2}`);
*/

// ==========================================

/*
// 12. Movie Access Checker
var age = Number(window.prompt("Enter your Age"));
var hasTicket = window.prompt("Are you have ticket");
if (age >= 18 || hasTicket == "yes") {
  console.log("Access granted: " + true);
} else {
  console.log("Access granted: " + false);
}
*/

// ==========================================

/*
// 13. Largest Number Finder
var num1 = Number(window.prompt("Enter Number_1"));
var num2 = Number(window.prompt("Enter Number_2"));
var num3 = Number(window.prompt("Enter Number_3"));
if (num1 > num2) {
  if (num1 > num3) {
    console.log("Largest number is: " + num1);
  } else {
    console.log("Largest number is: " + num3);
  }
} else if (num2 > num1) {
  if (num2 > num3) {
    console.log("Largest number is: " + num2);
  } else {
    console.log("Largest number is: " + num3);
  }
}
*/

// ==========================================

/*
// 14. Salary Calculator
// "Regular: $800, Overtime: $150, Total: $950"
var hoursWork = Number(window.prompt("Enter your Hours Work"));
var rate = Number(window.prompt("Enter your Rate"));
var regular;
var overTime = 0;
var total;
if (hoursWork <= 40) {
  regular = hoursWork * rate;
  total = regular + overTime;
  console.log(`Regular: $${regular}, Overtime: $${overTime}, Total: $${total}`);
} else {
  regular = 40 * rate;
  overTime = (hoursWork - 40) * (rate * 1.5);
  total = regular + overTime;
  console.log(`Regular: $${regular}, Overtime: $${overTime}, Total: $${total}`);
}
*/

// ==========================================

/*
// 15. BMI Calculator
var weight = Number(window.prompt("Enter your weight"));
var height = Number(window.prompt("Enter your height"));
var bmi = weight / (height * height);
if (bmi < 18.5) {
  console.log(`BMI: ${bmi.toFixed(2)} - Underweight`);
} else if (bmi < 25) {
  console.log(`BMI: ${bmi.toFixed(2)} - Normal weight`);
} else if (bmi < 30) {
  console.log(`BMI: ${bmi.toFixed(2)} - Overweight`);
} else {
  console.log(`BMI: ${bmi.toFixed(2)} - Obese`);
}
*/

// ==========================================

/*
// 16. Shopping Cart Total
var purchaseAmount = Number(window.prompt("Enter Purchase Amount"));
var tax = (purchaseAmount * 10) / 100;
var discount = 0;
var final;
console.log(tax);
if (purchaseAmount > 100) {
  discount = (purchaseAmount * 5) / 100;
  final = purchaseAmount + tax - discount;
  console.log(
    `"Subtotal: $${purchaseAmount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`,
  );
} else {
  final = purchaseAmount + tax - discount;
  console.log(
    `"Subtotal: $${purchaseAmount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`,
  );
}
*/

// ==========================================
/*
// 17. ATM Simulator
var operation = Number(window.prompt("Enter your operation"));
var amount = Number(window.prompt("Enter amount"));
var currentBalance = 500;
switch (operation) {
  case 1:
    console.log(`Your balance is: $${currentBalance}`);
    break;
  case 2:
    console.log(
      `"Withdrew $${amount}. New balance: $${currentBalance - amount}`,
    );
    break;
  case 3:
    console.log(
      `"Deposited $${amount}. New balance: $${currentBalance + amount}`,
    );
    break;
}
*/
// ==========================================
/*
// 18. FizzBuzz
var print = "";
for (var i = 1; i <= 100; i++) {
  if (i % 3 == 0) {
    print += "Fizz ";
  } else if (i % 5 == 0) {
    print += "Buzz ";
  } else {
    print += i + " ";
  }
}
console.log(print);
*/
// ==========================================
/*
// 19. Star Pattern Printer
var starsPattern = "";
var rows = 4;
for (var i = 1; i <= rows; i++) {
  for (var j = 1; j <= i; j++) {
    starsPattern += `*`;
  }
  starsPattern += `
`;
}
console.log(starsPattern);
*/
// ==========================================
/*
// 20. Sum of Digits
var num = window.prompt("Enter Your Number");
var sumOfDigits = 0;
for (var i = 0; i < num.length; i++) {
  sumOfDigits += Number(num[i]);
}
console.log("Sum Of Digits: " + sumOfDigits);
*/
