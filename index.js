// var randomNumber = Math.floor(Math.random() * 100) + 1;
// var attempts = 0;   
// console.log(randomNumber); // For testing purposes, you can remove this line in production


// var randomNumber = Math.floor(Math.random() * 100) + 1;
// var attempts = 0;
// attempts++; // first try( attempts are used to show how many times 
// it has been tried to guess the number)
// attempts++; // second try
// 
// console.log(attempts);


// var players = ["Enisha", "Gabriel", "Hadassah", "Caleb", "Sharon"];
// var winner = players[Math.floor(Math.random() * players.length)]
// //find how many items are inside something like an array or a string 
// console.log("The winner is: " + winner);
const prompt = require("prompt-sync")();
var choices = ["rock", "paper", "scissors"];
var playerChoice = prompt("Enter rock, paper, or scissors:").toLowerCase();
var computerChoice = choices[Math.floor(Math.random() * choices.length)];
console.log("Player:", playerChoice);
console.log("Computer:", computerChoice);