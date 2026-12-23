import { Locator, Page } from "@playwright/test";
import { BASE_URL } from "../Utils/envconfig.ts";
import { BasePage } from "./BasePage.ts";

export class HomePage extends BasePage{

    readonly page: Page;
    readonly productNames: Locator;
    readonly logo: Locator;

    constructor(page: Page)
    {
        super(page);
        this.page = page;
        this.logo = page.getByRole("link", 
            {name:"Practice Software Testing - Toolshop"});
        this.productNames = page.locator(".card-title");
    }

    async getProductCount()
    {
        return this.productNames.count()
    }
}