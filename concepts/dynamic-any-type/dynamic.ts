

/*  DYNAMIC (any) types

You're now using the 'any' type in TypeScript — which disables type checking, 
allowing any value to be assigned. Here's an explanation, a cleaned-up version of your code, 
and a warning about using any too liberally. */

// Variable with 'any' type — accepts any value
let age: any = 25;

age = true;                 // OK
console.log(age);           // true

age = 'hello';              // OK
console.log(age);           // 'hello'

age = { name: 'natasha' };    //  OK
console.log(age);           // { name: 'natasha' }

// ----------------------
// Arrays with 'any' type
// ----------------------

let mixed: any[] = [];

mixed.push(5);
mixed.push('mario');
mixed.push(false);
//console.log(mixed);         // [5, 'mario', false]

// ----------------------
// Objects with 'any' properties
// ----------------------

let person: { name: any, age: any };

person = { name: 'yoshi', age: 25 };      // OK
//console.log(person);                      // { name: 'yoshi', age: 25 }

person = { name: 25, age: 'yoshi' };      // Still OK (not type safe)
//console.log(person);                      // { name: 25, age: 'yoshi' }


/*  Better Practice with Union Types or unknown
Instead of any, consider:

let age: string | number;
let mixed: (string | number | boolean)[];
let person: { name: string | number, age: string | number };

This gives you flexibility with some type safety.
*/