
// import { test, expect } from '@playwright/test';

import { devices } from "playwright";

// test('home page title', async ({ page }, testInfo) => {
//   await page.goto('https://example.com');
//   await expect(page).toHaveTitle(/example/i);
// });



// const mytest = (async (name: string,message:string) => {
//   console.log(`${name} says ${message}`);
// })

// mytest('Anantha', 'Hello')


//('Anantha', 'Hello');



type MyDevices = {
  name: string; // ✅ use lowercase 'string'
  [key: string]: string; // ✅ allows any other string keys with string values
};

let myds: MyDevices = {
  name: 'MainDevice' // required field
};

myds['Desktop'] = 'Chrome';
myds['Mobile'] = 'iPhone 13';

console.log(myds);
console.log(...myds['Desktop']);
