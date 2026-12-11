
 // profile.js - my profile card

const firstName = "Anna";
const city = "Tbilisi";
const isStudent = true;

let age = 24;
let sessionsDone = 1;

// Update completed sessions
sessionsDone = sessionsDone + 1;

// Print profile card
console.log(`My name is ${firstName}.`);
console.log(`I live in ${city}.`);
console.log(`I am ${age} years old.`);
console.log(`Am I a student? ${isStudent}`);
console.log(`Completed sessions: ${sessionsDone}`);

// Print data types
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
