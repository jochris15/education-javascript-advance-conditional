//! ADVANCE CONDITIONAL

//! IF ELSE
const totalAmount = 100_000;
const isMember = true;

// if (totalAmount >= 200_000 || isMember) {
//     console.log("You are eligible for a discount.");
// } else {
//     console.log("You are not eligible for a discount.");
// }

//! SWITCH CASE
const trafficLight = "red";

// switch (trafficLight) {
//     case "red":
//         console.log("Stop");
//         break;
//     case "yellow":
//         console.log("Prepare to stop");
//         break;
//     case "green":
//         console.log("Go");
//         break;
//     default:
//         console.log("Invalid traffic light color");
//         break;
// }

//! TERNARY OPERATOR
const number = 7;
const result = number % 2 === 0 ? "Even" : "Odd";
// console.log(`${number} is ${result}.`);

//! NESTED CONDITIONALS
const age = 20;
const hasID = true;

if (age >= 18) {
    if (hasID) {
        console.log("You are allowed to enter the club.");
    } else {
        console.log("You need an ID to enter the club.");
    }
} else {
    console.log("You are not old enough to enter the club.");
}


//! IF IF vs IF ELSE

// IF IF
const hasMember = true;
const totalPurchase = 150_000;

if (hasMember) {
    console.log("You get a 10% discount for being a member.");
}
if (totalPurchase >= 200_000) {
    console.log("You get an additional 5% discount for spending over 200,000.");
}


// IF ELSE
const total = 150_000;

if (total >= 200_000) {
    console.log("You get a 15% discount for spending over 200,000.");
} else {
    console.log("You get a 5% discount for spending less than 200,000.");
}