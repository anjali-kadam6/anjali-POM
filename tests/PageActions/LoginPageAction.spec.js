
import { LoginPage } from "../PageObjects/LoginPageObject.spec.js";

export class LoginAction extends LoginPage {

    /**
     * @param {import('@playwright/test').Page} page
     * @param {typeof import('@playwright/test').expect} expect
     */

    constructor(page, expect) {
        super(page, expect);
    }

    async enterusername(username) {
        await this.username.waitFor({
            state: 'visible',
            timeout: 60000
        });

        await this.username.fill(username);
    }

    async enterpassword(password) {
        await this.password.waitFor({
            state: 'visible',
            timeout: 60000
        });

        await this.password.fill(password);
    }

    async clickonloginbutton() {
        await this.loginbutton.waitFor({
            state: 'visible',
            timeout: 60000
        });

        await Promise.all([
            this.page.waitForURL('**/dashboard/index', {
                timeout: 60000
            }),
            this.loginbutton.click()
        ]);
    }

    async waitforsometime(seconds) {
        await this.page.waitForTimeout(seconds * 1000);
    }
}
