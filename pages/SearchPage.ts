import {Page, Locator, expect} from '@playwright/test'
import { BASE_URL } from '../Utils/envconfig.ts';
import { BasePage } from './BasePage.ts';

export class SearchPage extends BasePage{
    readonly page: Page;
    readonly searchField: Locator;
    readonly searchButton: Locator;
    readonly products: Locator;
    readonly noResultsText: Locator;
    readonly searchCompleted: Locator;

    constructor(page: Page)
    {
        super(page);
        this.page = page;
        this.searchField = page.locator("#search-query");
        this.searchButton = page.getByRole("button", {name: "Search"});
        this.products = page.locator("h5[data-test='product-name']");
        this.noResultsText = page.locator("div[data-test='no-results']");
        this.searchCompleted = page.locator("[data-test='search_completed']");
    }

    getSearchHeading(word: string)
    {
        return this.page.getByRole("heading", {name: `Searched for: ${word}`});
    }

    async enterSearchWord(word: string)
    {
        await this.searchField.fill(word);
    }

    responsePromise()
    {
         return this.page.waitForResponse(
            response => response.url().includes('/products') && 
            response.status() === 200
);
    }

    async searchClick() {
    await this.searchButton.click();
    await expect(this.searchCompleted).toBeVisible();
    }
}