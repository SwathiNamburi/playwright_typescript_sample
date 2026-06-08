/*
Classes in TypeScript – Without Explicit Property Declarations
You can simplify class property declarations by defining and initializing them directly inside the constructor.
*/


class Invoice {
  constructor(
    public client: string,
    public details: string,
    public amount: number
  ) {}

  format() {
    return `${this.client} owes £${this.amount} for ${this.details}`;
  }
}

/*
- The 'public' keyword in the constructor automatically creates and assigns properties.
- No need to declare them separately above the constructor.
- The 'format()' method remains the same.
*/

const invOne = new Invoice('mario', 'work on the mario website', 250);
const invTwo = new Invoice('luigi', 'work on the luigi website', 300);

