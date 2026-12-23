import { createUser } from '../factory/user.factory.ts';
import type { RegistrationUser } from '../factory/user.factory.ts';
import {test, expect} from '../fixtures/test-fixtures.ts'


test("Verify registration flow", async({registrationPage})=>{

    await registrationPage.navigateToURL()
    await registrationPage.navigateToSignInPage();
    await expect(registrationPage.page).toHaveURL(/login/);
    await registrationPage.registerLinkClick();
    await expect(registrationPage.page).toHaveURL(/register/);

    const user : RegistrationUser = createUser();
    await registrationPage.fillRegistrationDetails(user);
    await registrationPage.clickRegisterButton();
})