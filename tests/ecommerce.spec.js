// @ts-check
import { test, expect } from '@playwright/test';

test('E-commerce flow - Login and Purchase', async ({ page }) => {
    // Set longer timeout for the entire test
    test.setTimeout(90000);
    
    // Navigate to the login page
    await page.goto('http://www.rahulshettyacademy.com/loginpagePractise/', { waitUntil: 'networkidle' });
    
    // Login with credentials (using default credentials for the practice site)
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('learning');
    await page.locator('#signInBtn').click();
    
    // Wait for navigation to complete and verify we're on the products page
    await page.waitForURL('**/angularpractice/shop', { timeout: 30000 });
    await expect(page).toHaveURL(/.*shop/);

    // Wait for the products to be visible and fully loaded
    await page.waitForSelector('.card', { state: 'visible', timeout: 30000 });
    
    // Wait for network requests to complete
    await page.waitForLoadState('networkidle');
    
    // Find iPhone X card and click its Add button
    const iphoneCard = page.locator('.card:has-text("iphone X")').first();
    await iphoneCard.waitFor({ state: 'visible', timeout: 30000 });
    await iphoneCard.locator('button:has-text("Add")').click();
    
    // Verify the button was found and clicked
    const iphoneFound = await iphoneCard.isVisible();
    
    expect(iphoneFound, 'iPhone X product should be found').toBeTruthy();
    
    // Click on the cart
    await page.locator('a.nav-link.btn.btn-primary').click();
    
    // Wait for cart page to load
    await page.waitForSelector('.media-body', { state: 'visible', timeout: 30000 });
    
    // Verify the product is in the cart
    const cartProducts = page.locator('.media-body h4');
    const cartItemsCount = await cartProducts.count();
    let foundInCart = false;
    
    for (let i = 0; i < cartItemsCount; i++) {
        const cartItemText = await cartProducts.nth(i).textContent();
        if (cartItemText && cartItemText.toLowerCase().includes('iphone x')) {
            foundInCart = true;
            break;
        }
    }
    
    expect(foundInCart, 'iPhone X should be found in cart').toBeTruthy();
    
    // Wait for the checkout button
    await page.waitForSelector('.btn-success', { state: 'visible', timeout: 30000 });
    
    // Get the cart item details for verification
    const cartItem = await page.locator('.media-body h4').first().textContent() || '';
    expect(cartItem.toLowerCase()).toContain('iphone x');
    
    // Click checkout button
    await page.locator('.btn-success').click();
    
    // Navigate to cart
    await page.locator('a.nav-link.btn.btn-primary').click();
    
    // Verify the product is in the cart
    const cartProduct = await page.locator('h4.media-heading a').textContent();
    expect(cartProduct).toContain('iphone X');
    
    // Proceed to checkout
    await page.locator('button.btn.btn-success').click();
    
    // Verify we're on the checkout page
    await expect(page.locator('.alert.alert-success')).toBeVisible();
});