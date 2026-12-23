import {Page, Locator} from '@playwright/test'
import { BASE_URL } from '../Utils/envconfig.ts';
import { BasePage } from './BasePage.ts';

export class CartPage extends BasePage{

    page:Page;
    products: Locator;
    jointPlier:Locator;
    pprice:Locator;
    addTocart:Locator;
    alert:Locator;
    cartLogo:Locator;
    productTiltleCart:Locator;
    cPrice: Locator;

    constructor(page: Page)
    {
        super(page);
        this.page = page;
        this.products = page.locator(".card-title");
        this.jointPlier = this.products.filter({hasText: " Slip Joint Pliers "})
        this.pprice = page.locator("span[data-test='line-price']");
        this.addTocart = page.getByRole("button", {name: "Add to cart"});
        this.alert = page.getByRole("alert", {name: " Product added to shopping cart."});
        this.cartLogo = page.locator("span[data-test='cart-quantity']");
        this.productTiltleCart = page.locator("span[data-test='product-title']");
        this.cPrice = page.locator("span[data-test='product-price']");
    }

    async productDetailPage()
    {
        await this.jointPlier.click();
    }

    async addToCartButton()
    {
        await this.addTocart.click();
    }

    async cartLogoClick()
    {
        await this.cartLogo.click();
    }
        
}