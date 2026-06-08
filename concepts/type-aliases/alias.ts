/*
Type aliases in TypeScript allow you to create custom names for types. This helps make your code more
 readable, reusable, and maintainable.
*/




// Basic Syntax:
//type AliasName = existingType;


//1. Primitive Alias
type StringOrNumber = string | number;

let uid: StringOrNumber;
uid = 'abc123';
uid = 101;


//2. Object Type Alias
type User = {
  name: string;
  age: number;
};

let user1: User = {
  name: 'Anantha',
  age: 25,
};


// 3. Function Type Alias
type MathFunction = (a: number, b: number) => number;

const add: MathFunction = (x, y) => x + y;


//4. Union with Literal Types
type Direction = 'left' | 'right' | 'up' | 'down';

let move: Direction;
move = 'left'; // 
// move = 'top';  //  Error


let myOwntype : boolean | string | number | object 

//5. Array Type Alias
type StringArray = string[];

let names: StringArray = ['john', 'mario'];


/*
Why Use Type Aliases?
- Clarity: Describes complex types clearly.
- Reuse: Avoids repetition of long type declarations.
- Maintainability: Update types in one place.
*/

