/*What is a Function Signature in TypeScript?
  A function signature is a way to define the structure of a function what,
  parameters it takes and what type it returns — without writing the actual implementation.

Why Use Function Signatures?

1. Enforces type safety
2 Improves code readability
3. Helps with code reuse and autocompletion
4. Essential when assigning functions to variables or passing them as arguments

*/


// let greet: Function;

// example 1
let greet: (a: string, b: string) => void;

greet = (name: string, greeting: string) => {
  console.log(`${name} says ${greeting}`);
}

// example 2
let calc: (a: number, b: number, c: string) => number;

calc = (numOne: number, numTwo: number, action: string) => {
  if (action === 'add') {
    return numOne + numTwo;
  } else {
    return numOne - numTwo;
  }
}

// example 3
let logDetails: (obj: {name: string, age: number}) => void;

logDetails = (person: {name: string, age: number}) => {
  console.log(`${person.name} is ${person.age} years old`);
}