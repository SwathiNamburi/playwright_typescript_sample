/*
Interfaces in TypeScript
------------------------
An interface defines the shape of an object — it describes what properties and methods an object 
should have, without providing implementation.

Why Use Interfaces?
--------------------
- Enforce structure in objects and classes
- Enable type-checking
- Useful in OOP, APIs, and large-scale applications
*/

//Basic Syntax:
interface Person {
    name: string;
    age: number;
}

// Using an Interface:
const user: Person = {
    name: 'Anantha',
    age: 25,
};

// Optional Properties:
interface Product {
    name: string;
    price: number;
    description?: string; // optional
}

// Read-Only Properties:
interface Car {
    readonly brand: string;
    year: number;
}

// Function Signatures in Interfaces:
interface Greet {
    (name: string): string;
}

const sayHello: Greet = (name) => {
    return `Hello, ${name}`;
};


// Interfaces with Methods:

interface Dog {
    name: string;
    bark(): void;
}

const pet: Dog = {
    name: 'Buddy',
    bark() {
        console.log('Woof!');
    }
};



// Interface for Classes:
interface HasFormatter {
    format(): string;
}



class Invoice implements HasFormatter {
    constructor(
        public client: string,
        public amount: number
    ) { }

    format() {
        return `${this.client} owes ₹${this.amount}`;
    }
}

// Extending Interfaces:
/*

interface Animal {
    name: string;
}

interface Dog extends Animal {
    breed: string;
}

const puppy: Dog = {
    name: 'Tommy',
    breed: 'Beagle',
};
*/
