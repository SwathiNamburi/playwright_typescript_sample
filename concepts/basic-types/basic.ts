/*
 *  TypeScript Notes:
 * - Infers variable types from initial values.
 * - Prevents accidental type mismatches.
 * - Provides compile-time safety for cleaner, more reliable code.
 */


var charecter = 'some thing';
var age = 30;
var isReady = true;
//you can update the data but not type


charecter = 'other thing';
//isReady =30 // we can't chnage the type of 
// it infers the type based on the value, hover
console.log(typeof (charecter));
// will not compile if you make dialmetr as number
var circ = function (diamter) {
   // return diamter * Math.PI;
};
console.log(' circ : ' + circ(3));
// typescript allows type check during development cleaner code and less error prone
