import {test, Page, Locator} from '@playwright/test';
import { BASE_URL } from '../Utils/envconfig.ts';
import fs from 'fs'

export class BasePage {
    page : Page;
    signIn: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.signIn = page.locator("a[data-test='nav-sign-in']");
    }

    async navigateToURL()
    {
        await this.page.goto(BASE_URL);
    }

    async navigateToSignInPage()
    {
        await this.signIn.click();
    }

    
    async readJsonCred()
    {
        const jsonPath = 'test-data/credentials.json'
        const jsonFileContent = JSON.parse(fs.readFileSync(jsonPath,"utf-8"));
        return jsonFileContent;

    }
}

//SoftwareTesting123@
//santhiya@gmail.com