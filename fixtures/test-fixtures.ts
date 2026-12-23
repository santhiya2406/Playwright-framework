import {test as base, expect} from '@playwright/test';
import {HomePage} from '../pages/HomePage.ts'
import { ProductPage } from '../pages/ProductPage.ts';
import { SearchPage } from '../pages/SearchPage.ts';
import { SortingPage } from '../pages/SortingPage.ts';
import { FilterPage } from '../pages/FilterPage.ts';
import { CartPage } from '../pages/CartPage.ts';
import { RegistrationPage } from '../pages/RegistrationPage.ts';
import { LoginPage } from '../pages/LoginPage.ts';

type MyFixtures = {
    homePage : HomePage;
    productPage : ProductPage;
    searchPage : SearchPage;
    sortingPage : SortingPage;
    filterPage : FilterPage;
    cartPage : CartPage;
    registrationPage: RegistrationPage;
    loginPage: LoginPage;
}

export const test = base.extend<MyFixtures>({
    homePage : async({page}, use)=>
    {
        const homePage = new HomePage(page);
        await use(homePage)
    },
    productPage : async({page}, use)=>
    {
        const productPage = new ProductPage(page);
        await use(productPage); 
    },
    searchPage : async({page}, use)=>
    {
        const searchPage = new SearchPage(page);
        await use(searchPage); 
    },
    sortingPage : async({page}, use)=>
    {
        const sortingPage = new SortingPage(page);
        await use(sortingPage); 
    },
    filterPage : async({page}, use)=>
    {
        const filterPage = new FilterPage(page);
        await use(filterPage); 
    },
    cartPage : async({page}, use)=>
    {
        const cartPage = new CartPage(page);
        await use(cartPage);
    },
    registrationPage : async({page}, use)=>
    {
        const registrationPage = new RegistrationPage(page);
        await use(registrationPage);
    },
    loginPage : async({page}, use)=>
    {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    }
})

export{expect};











