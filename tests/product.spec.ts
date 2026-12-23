import {expect, test} from '../fixtures/test-fixtures.ts'
// import { ProductPage } from '../pages/ProductPage';

test.describe("Product Tests", ()=>{


    test.beforeEach(async({productPage})=>{
        await productPage.navigateToURL();
    })

    test("Verify product navigation", async({productPage})=>{
        await productPage.printAllProducts();
        await expect(productPage.thorHammer).toBeVisible();
        await productPage.productClick();
        await expect(productPage.page).toHaveURL(/\/product\//);
    })

    test("Verify product details", async({productPage})=>{
        await productPage.productClick();
        await expect(productPage.prodName).toHaveText("Thor Hammer")

        await expect(productPage.price).toBeVisible();
        await expect(productPage.dollar).toContainText("$");

        await expect(productPage.productDescription).toBeVisible();
    })

    test("Verify Browser back navigation and check product listing", async({productPage})=>{
        await productPage.productClick();
        await productPage.navigateBack();

    // Verify that the URL is the landing page URL.
        await expect(productPage.page).toHaveURL("https://practicesoftwaretesting.com/");

        expect(await productPage.products.count()).toBeGreaterThan(1);

    // Verify that Thor Hammer is still displayed.
        await expect(productPage.thorHammer).toBeVisible();
    })
})