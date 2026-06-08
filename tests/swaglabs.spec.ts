import { test, expect, selectors } from '@playwright/test';
import { login, logout } from '../src/swaglabs/Common'


test.beforeEach('before each test', async ({ page }) => {
  await login(page);
})

test.use({
  storageState: 'auth.json'
});


test('Verify login with valid credentials', async ({ page }) => {
   expect(page.getByText('Swag Labs')).toBeVisible()

})

test('User is able to add item in cart', async ({ page }) => {
  

})




test('', async ({ page }) => {
  //select the product and add to the cart and then go to the cart and then go to the continue shopping
  await page.getByText('Sauce Labs Backpack').click();
  await page.getByRole('button', {name: 'Add to cart'}).click();
  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button',{name: 'Continue Shopping'}).click();
})



test.afterEach('before each test', async ({ page }) => {
   await logout(page);
})
