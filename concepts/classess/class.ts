
/* Classes in TypeScript 
A class is a blueprint for creating objects with specific properties and methods.
- constructor: special method for initializing new objects
- this: refers to the current instance
- extends: used for inheritance
- super: calls the parent class constructor
*/

class Invoice {
  client: string;
  details: string;
  amount: number;

  constructor(c: string, d: string, a: number){
    this.client = c;
    this.details = d;
    this.amount = a;
  }

  //Returns a string describing the invoice details, e.g.:
  format() {
    return `${this.client} owes £${this.amount} for ${this.details}`;
  }
}


// Creating Class Instances:
const invOne = new Invoice('mario', 'work on the mario website', 250);
const invTwo = new Invoice('luigi', 'work on the luigi website', 300);

console.log(invOne)

// Using Class Instances in an Array:
let invoices: Invoice[] = [];
invoices.push(invOne);
invoices.push(invTwo);

// - The array is typed to only accept objects of type Invoice.
// - invoices.push({ name: 'shaun' }); //  Invalid – structure mismatch

