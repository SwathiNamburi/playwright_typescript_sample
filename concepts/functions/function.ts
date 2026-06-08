/* 
A function is a reusable block of code that performs a specific task.
A function lets you group steps together, give them a name, and run 
them whenever you want — possibly with different inputs.
*/

// let greet: Function = () => {
//   console.log('hello, world');
// }

// greet = 'hello';

// greet = () => {
//   console.log('hello, again');
// }


/* This is an optional default parameter with a union type.
If not passed, c defaults to 10. c can be either a number or a string.
*/
const add = (a: number, b: number, c/*?*/: number | string = 10): void => {
    console.log(a + b);
    console.log(c);
}


add(5, 10, 'thope');

const minus = (a: number, b: number): number => {
    return a + b;
}

console.log(minus)

let result = minus(10, 7);
console.log(result);