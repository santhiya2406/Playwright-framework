import { Page, Locator } from "@playwright/test";
import { BASE_URL } from "../Utils/envconfig.ts";
import { BasePage } from "./BasePage.ts";

export class ProductPage extends BasePage{
    page: Page;
    products: Locator;
    thorHammer: Locator;
    prodName: Locator;
    price: Locator;
    dollar: Locator;
    productDescription: Locator;

    constructor(page: Page)
    {
        super(page);
        this.page = page;
        this.products = page.locator(".card-title");
        this.thorHammer = this.products.filter({hasText: "Thor hammer"});
        this.prodName = page.locator("h1[data-test='product-name']");
        this.price = page.locator("span[data-test='unit-price']");
        this.dollar = page.locator("div[class='price-section'] > span:nth-child(1)");
        this.productDescription = page.locator("[data-test='product-description']");
    }

    async printAllProducts()
    {
        for(const product of await this.products.allInnerTexts())
        {
            console.log(product);
        }
    }

    async productClick()
    {
        await this.thorHammer.click();
    }

    async navigateBack()
    {
        await this.page.goBack();
    }
}