import { AdminPage } from "../PageObjects/AdminPageObject.spec.js";

export class AdminAction extends AdminPage {

    /**
     * 
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
     */

    constructor(page, expect) {
        super(page, expect);
    }

    async ClickOnAdminMenu() {
        await this.adminMenu.click();
    }

    async EnterUsername(username) {
        await this.username.fill(username);
    }

    async ClickOnUserRoleDropdown() {
        await this.userRole.click();
    }

    async EnterEmployeeName(employeeName) {
        await this.employeeName.fill(employeeName);
    }

 async ClickOnStatusDropdown() {
        await this.status.click();
    }

    async statusDropdownValueEnabledaction() {
        await this.statusDropdownValueEnabled.click();
    }
     async ClickOnSearchButton() {
        await this.searchButton.click();
    }
    async recordfoundtextaftersearchaction() {
    var recordFoundText = await this.recordfoundtextaftersearch.textContent();

    await this.expect(recordFoundText).toContain("Records Found");
}

}

