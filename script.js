// Cumulative Sum



// Given an array integers, write a JS program to get the cumulative sum of the items in the array.
// Input
//     The input will be a single line containing an array integers
// Output
//     The output should be a single line containing an array with cumulative sum values

"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString
    .trim()
    .split("\n")
    .map((str) => str.trim());

  main();
});

function readLine() {
  return inputString[currentLine++];
}

function main() {
  let integers = JSON.parse(readLine());

  /* Please do not modify anything above this line */

  /* Write your code here */
  
  let cumulativeSums = [];
  
  let runningSum = 0;
  
  for (let i = 0; i < integers.length; i++){
      runningSum += integers[i];
      cumulativeSums.push(runningSum);
  }
  
  console.log(cumulativeSums);
}

