import { log } from 'node:console';
import {expect, test} from '../fixtures/test-fixtures.ts'

test("Verify Login", async({loginPage})=>{

    await loginPage.navigateToURL();
    await loginPage.navigateToSignInPage();
    await loginPage.login();
    await loginPage.page.waitForTimeout(7000);

    await loginPage.page.context().storageState(
        {
            path : "auth/admin.json"
        }
    )
})