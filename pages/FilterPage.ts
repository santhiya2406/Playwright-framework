import { Page, Locator, expect } from "@playwright/test";
import { BASE_URL } from "../Utils/envconfig.ts";
import { BasePage } from "./BasePage.ts";

export class FilterPage extends BasePage{
    readonly page: Page;
    readonly hammerCheckBox: Locator;
    readonly filteredProducts: Locator;
    readonly brandCheckBox: Locator;
    readonly searchField: Locator;
    readonly searchButton: Locator;
    readonly pliers: Locator;

    constructor(page: Page)
    {
        super(page);
        this.page = page;
        this.hammerCheckBox = page.getByRole("checkbox", {name: "Hammer"});
        this.filteredProducts = page.locator("h5[data-test='product-name']");
        this.brandCheckBox = page.getByRole("checkbox", {name: "ForgeFlex Tools"});
        this.searchField = page.locator("#search-query");
        this.searchButton = page.getByRole("button", {name: "Search"});
        this.pliers = page.getByRole("checkbox", {name: "Pliers"});
    }

    async checkHammerCheckBox()
    {
        await this.hammerCheckBox.check();
    }

    async checkHammerinFilteredProducts()
    {
        const prods = await this.filteredProducts.allInnerTexts();
        expect (prods.length).toBeGreaterThan(0)

        for(const prod of prods)
        {
            expect(prod.toLowerCase()).toContain("hammer");
        }
    }

    firstProduct()
    {
        const firstProduct = this.filteredProducts.first();
        return firstProduct;
    }

    async checkBrandCheckBox()
    {
        await this.brandCheckBox.check()
    }

    async enterSearchWord(word: string)
    {
        await this.searchField.fill(word);
    }

    async searchClick()
    {
        await this.searchButton.click();
    }

    getSearchHeading(word: string)
    {
        return this.page.getByRole("heading", {name: `Searched for: ${word}`});
    }

    async pliersCheck()
    {
        await this.pliers.check();
    }

}