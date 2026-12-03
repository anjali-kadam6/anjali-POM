
import { MyInfoPage } from "../PageObjects/MyInfoPageObject.js";

export class MyInfoPageAction extends MyInfoPage {

    /**
     * @param {import('@playwright/test').Page} page
     * @param {typeof import('@playwright/test').expect} expect
     */

    constructor(page, expect) {
        super(page, expect);
    }

    // Click My Info menu
    async clickmyinfo() {

        await this.myinfo_menu.waitFor({
            state: 'visible',
            timeout: 60000
        });

        await this.myinfo_menu.click();

        await this.firstname.waitFor({
            state: 'visible',
            timeout: 60000
        });
    }

    // Enter First Name
    async enterfirstname(firstname) {

        await this.firstname.waitFor({
            state: 'visible',
            timeout: 60000
        });

        await this.firstname.fill(firstname);
    }

    // Enter Middle Name
    async entermiddlename(middlename) {

        await this.middlename.fill(middlename);
    }

    // Enter Last Name
    async enterlastname(lastname) {

        await this.lastname.fill(lastname);
    }

    // Enter Employee ID
    async enteremployeeid(employeeid) {

        await this.employee_id.fill(employeeid);
    }

    // Enter Other ID
    async enterotherid(otherid) {

        await this.other_id.fill(otherid);
    }

    // Enter Driver's License
    async enterdriverslicense(licensenumber) {

        await this.drivers_license.fill(licensenumber);
    }

    // Enter License Expiry Date
    async enterlicenseexpiry(expirydate) {

        await this.license_expiry.fill(expirydate);
    }

    // Select Nationality
    async selectnationality(nationality) {

        await this.nationality_dropdown.click();

        const nationalityOption = this.page
            .getByRole('listbox')
            .getByText(nationality, { exact: true });

        await nationalityOption.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await nationalityOption.click();
    }

    // Select Marital Status
    async selectmaritalstatus(status) {

        await this.marital_status_dropdown.click();

        const maritalOption = this.page
            .getByRole('listbox')
            .getByText(status, { exact: true });

        await maritalOption.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await maritalOption.click();
    }

    // Enter Date of Birth
    async enterdateofbirth(dob) {

        await this.date_of_birth.fill(dob);
    }

    // Select Male
    async selectmale() {

        await this.male_radio.click();
    }

    // Select Female
    async selectfemale() {

        await this.female_radio.click();
    }

    // Click Save Button
    async clicksavebutton() {

        await this.save_button.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await this.save_button.click();
    }
}
