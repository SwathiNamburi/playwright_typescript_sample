// An array in TypeScript is a data structure used to store multiple values of the same type.
// Type safety: you can’t accidentally insert the wrong type
//Better autocompletion in IDEs
// Compile-time error checking


let names = ['john', 'mario', 'yoshi'];

names.push('ivon');
// names.push(3);
// names[1] = 3;

let numbers = [10, 20, 12, 15];

numbers.push(25);
// numbers.push('shaun');
// numbers[0] = 'shaun';

let mixed = ['ken', 4, 'alli', 8, 9];

mixed.push('ryu');
mixed.push(10);
mixed[0] = 3;

// objects
let employee = {
  name: 'mario',
  designation: 'Systems Engineer',
  age: 30
};

employee.age = 40;
employee.name = 'ryu';
// employee.age = '30';
// employee.skills = ['java', 'typescript']

employee = {
  name: 'yoshi',
  designation: 'Consultant',
  age: 40,
  // skills: ['running'],
};