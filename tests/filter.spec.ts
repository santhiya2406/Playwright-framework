import {expect, test} from '../fixtures/test-fixtures.ts'


test.describe("Filter Tests", ()=>{

    test.beforeEach(async({filterPage})=>{
        await filterPage.navigateToURL();
    })

    test("Verify category filter", async({filterPage})=>{
        await filterPage.checkHammerCheckBox();
        await expect(filterPage.hammerCheckBox).toBeChecked();
        await expect(filterPage.filteredProducts).toHaveCount(7)
        await filterPage.checkHammerinFilteredProducts();
    })

    test("Verify brand filter", async({filterPage})=>{
        // const firstProductBefore = await filterPage.firstProduct();
        // console.log(await firstProductBefore.innerText());
        await filterPage.checkBrandCheckBox();
        await expect(filterPage.brandCheckBox).toBeChecked();
        await expect(filterPage.filteredProducts.first()).toBeVisible();
        expect(await filterPage.filteredProducts.count()).toBeGreaterThan(0);
        // const firstProductNow = await filterPage.firstProduct();
        // console.log(await firstProductNow.innerText())
        // expect(firstProductNow).not.toHaveText(firstProductBefore);
    })

    test("Verify combination of search and category filters", async({filterPage})=>{
        await filterPage.enterSearchWord("Bolt");
        await filterPage.searchClick();
        await expect(filterPage.getSearchHeading("Bolt")).toBeVisible();
        await filterPage.pliersCheck();
        await expect(filterPage.pliers).toBeChecked();
        // const combinedFilter = page.locator("h5[data-test='product-name']");
        await expect(filterPage.filteredProducts).toHaveCount(1)
    })  


})