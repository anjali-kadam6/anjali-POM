import { BaseClass } from "../BaseLibrary/BaseClass.spec.js";

 export class LoginPage extends BaseClass{

    /**
 * @param {import('playwright').Page} page
 * @param {import('playwright').expect} expect
 */



    constructor(page,expect){
        super(page,expect);
        this.username = this.page.locator("//input[@name='username']");
        this.password = this.page.locator("//input[@name='password']");
        this.loginbutton = this.page.locator("//button[@type='submit']");








    }
}