import {Page, Locator} from '@playwright/test'
import { BasePage } from './BasePage.ts';

export class LoginPage extends BasePage{
    page: Page;
    email: Locator;
    password: Locator;
    loginButton : Locator;

    constructor(page:Page)
    {
        super(page);
        this.page = page;
        this.email = page.locator("#email");
        this.password = page.locator("#password");
        this.loginButton = page.locator("input[data-test='login-submit']");
    }

    async login()
    {
        const credential = await this.readJsonCred();
        await this.email.fill(credential.email);
        await this.password.fill(credential.password);
        await this.loginButton.click();
    }

}