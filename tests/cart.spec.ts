import {expect, test} from '../fixtures/test-fixtures.ts'

test.use({
    storageState : "auth/admin.json"
})

test("Verify add product to cart", async({cartPage})=>{
    await cartPage.navigateToURL();
    // await cartPage.navigateToSignInPage();
    // await loginPage.login()

    await expect(cartPage.jointPlier).toBeVisible();
    await cartPage.productDetailPage();
    await expect(cartPage.page).toHaveURL(/\/product\//); 

    await cartPage.addToCartButton();
    await expect(cartPage.alert).toBeVisible();

    await cartPage.cartLogoClick();
    await expect(cartPage.page).toHaveURL(/checkout/);
    await expect(cartPage.productTiltleCart).toHaveText("Slip Joint Pliers");

    const cprice = await cartPage.cPrice.innerText();
    const pprice = await cartPage.pprice.innerText();

    expect(Number(cprice.replace("$", ""))).toBe(Number(pprice.replace("$", "")));
    await cartPage.page.waitForTimeout(3000);
})