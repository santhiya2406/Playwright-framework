import { Locator, Page, expect} from "@playwright/test";
import { BASE_URL } from "../Utils/envconfig.ts";
import { BasePage } from "./BasePage.ts";

export class SortingPage extends BasePage{
    page: Page;
    sortDropDown: Locator;
    prices: Locator;

    constructor(page: Page){
        super(page);
        this.page = page;
        this.sortDropDown = page.locator("select[data-test='sort']");
        this.prices = page.locator("span[data-test='product-price']")
    }

    async selectOptionFromDropdown()
    {
        await this.sortDropDown.selectOption("price,asc");
        await this.page.waitForTimeout(3000);
    }

    async checkAscendingOrder()
    {
       const prices = await this.prices.allInnerTexts();

       const priceValues = prices.map(price=>{
         return Number(price.replace("$","").trim());
       })

       const sortedPrices = [...priceValues].sort((a, b) => a - b);
       expect(priceValues).toEqual(sortedPrices);
    }

     async navigateToURL()
    {
        await this.page.goto(BASE_URL);
    }
}

      