import {expect, test} from '../fixtures/test-fixtures.ts'


test.describe("Search Tests", ()=>{

    test.beforeEach(async({searchPage})=>{
        await searchPage.navigateToURL();
    })

    test("Verify search", async({searchPage})=>{
        await searchPage.enterSearchWord("Thor Hammer");
        const response = searchPage.responsePromise();
        await searchPage.searchClick();
        await response;
        await expect(searchPage.getSearchHeading("Thor Hammer")).toBeVisible();
        await expect(searchPage.products).toHaveCount(1);
        await expect(searchPage.products).toHaveText("Thor Hammer");
    })

    test("Negative search", async({searchPage})=>{
        await searchPage.enterSearchWord("XYZ123");
        await searchPage.searchClick();
        await expect(searchPage.getSearchHeading("XYZ123")).toBeVisible();
        await expect(searchPage.products).toHaveCount(0);
        await expect(searchPage.noResultsText).toHaveText("There are no products found.");
    })
})