import { test, expect } from '@playwright/test';

import { LoginAction } from '../PageActions/LoginPageAction.spec.js';
import { AdminAction } from '../PageActions/AdminPageAction.spec.js';

test.describe('Admin Module Tests', () => {

    test('Verify Admin Page Filters', async ({ page }) => {
        const loginRef = new LoginAction(page, expect);

        await loginRef.launchbrowserandgotourl(
            'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

        await loginRef.enterusername('Admin');

        await loginRef.enterpassword('admin123');

        await loginRef.clickonloginbutton();

        const adminRef = new AdminAction(page, expect);

        await adminRef.ClickOnAdminMenu();
        await adminRef.EnterUsername('Ganesh');
        await adminRef.ClickOnUserRoleDropdown();
        await adminRef.EnterEmployeeName('Ganesh Borole');
        await adminRef.ClickOnStatusDropdown();
        await adminRef.statusDropdownValueEnabledaction();
        await adminRef.ClickOnSearchButton();
        await adminRef.recordfoundtextaftersearchaction();
        await loginRef.closebrowser();

    });

});