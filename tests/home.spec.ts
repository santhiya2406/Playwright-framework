import {expect, test} from '../fixtures/test-fixtures.ts'

test("Landing page", async({homePage})=>{

    await homePage.navigateToURL();

    await expect(homePage.page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");
    await expect(homePage.page).toHaveURL("https://practicesoftwaretesting.com/");
    await expect(homePage.logo).toBeVisible();

    await expect(homePage.productNames.first()).toBeVisible();
    const count = await homePage.getProductCount();
    expect(count).toBeGreaterThan(0);

});