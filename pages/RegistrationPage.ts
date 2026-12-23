import {test, Page, Locator} from '@playwright/test';
import { BasePage } from './BasePage.ts';
import { RegistrationUser } from '../factory/user.factory.ts';

export class RegistrationPage extends BasePage{
    page: Page;
    registerLink: Locator;
    firstName: Locator;
    lastName: Locator;
    dob: Locator;
    country: Locator;
    postalCode: Locator;
    houseNumber: Locator;
    street: Locator;
    city: Locator;
    state: Locator;
    phone: Locator;
    email: Locator;
    password: Locator;
    registerButton: Locator;

    constructor(page: Page)
    {
        super(page);
        this.page = page;
        this.registerLink = page.getByRole("link", {name: "Register your account"});
        this.firstName = page.locator("#first_name");
        this.lastName = page.locator("#last_name");
        this.dob = page.locator("#dob");
        this.country = page.locator("#country");
        this.postalCode = page.locator("#postal_code");
        this.houseNumber = page.locator("#house_number");
        this.street = page.locator("#street");
        this.city = page.locator("#city");
        this.state = page.locator("#state");
        this.phone = page.locator("#phone");
        this.email = page.locator("#email");
        this.password = page.locator("#password");
        this.registerButton = page.getByRole("button", {name: "Register"});
    }

    async registerLinkClick()
    {
        await this.registerLink.click();
    }

    async fillRegistrationDetails(user: RegistrationUser)
    {
        await this.firstName.fill(user.firstName);
        await this.lastName.fill(user.lastName);
        await this.dob.fill(user.dob);
        await this.country.selectOption({label: user.country});
        await this.postalCode.fill(user.postalCode);
        await this.houseNumber.fill(user.houseNumber);
        await this.street.fill(user.street);
        await this.city.fill(user.city);
        await this.state.fill(user.state);
        await this.phone.fill(user.phone);
        await this.email.fill(user.email);
        await this.password.fill(user.password);
    }

    async clickRegisterButton()
    {
        await this.registerButton.click();
    }

}