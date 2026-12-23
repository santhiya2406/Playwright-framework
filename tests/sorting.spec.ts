import {expect, test} from '../fixtures/test-fixtures.ts'

test("Sorting products", async({sortingPage})=>{
    await sortingPage.navigateToURL();
 
    await sortingPage.selectOptionFromDropdown();
    await expect(sortingPage.prices.first()).toBeVisible();
    // await expect(sortingPage.prices).toHaveCount(9);
    // expect(await sortingPage.sortDropDown.inputValue()).toBe("price,asc");
    // await expect(sortingPage.sortDropDown).toHaveValue("price,asc");
    await sortingPage.checkAscendingOrder();
})