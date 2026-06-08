// Basic type annotations or explicit types
let character: string = 'mario';
let age: number;
let isLoggedIn: boolean;

// age = 'luigi'; //  Error: Type 'string' is not assignable to type 'number'
age = 30;

// isLoggedIn = 25; //  Error: Type 'number' is not assignable to type 'boolean'
isLoggedIn = true;

// ------------------
// Arrays
// ------------------

// Only string values allowed
let employees: string[] = [];

employees.push('ryu');
employees.push('John');
console.log(employees); // ['ryu', 'John']




// ------------------
// Union Types in Arrays
// ------------------

let mixed: (string | number | boolean)[] = [];

mixed.push('hello');  //  OK
mixed.push(false);    //  OK
mixed.push(20);       //  OK
console.log(mixed);   // ['hello', false, 20]

// ------------------
// Union Types for Variables
// ------------------

let uid: string | number;
uid = 'abc123';        //  OK
uid = 101;             //  OK
// uid = true;         //  Error: Type 'boolean' is not assignable

// ------------------
// Objects
// ------------------

// Object with no strict shape
let employeeOne: object;
employeeOne = { name: 'yoshi', age: 30 };
employeeOne = [1, 2, 3]; //  Also valid, but not recommended (type is too loose)

// Strict object type with defined shape
let employeeTwo: {
  name: string;
  age: number;
  designation: string;
};

employeeTwo = { name: 'ken', age: 20, designation: 'Project Manager' };
//employeeTwo = { name: 'ken', age: 20,  //  Missing 'designation'
