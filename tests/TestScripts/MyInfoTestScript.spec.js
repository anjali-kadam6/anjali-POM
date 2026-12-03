
import { test, expect } from "@playwright/test";
import { LoginAction } from "../PageActions/LoginPageAction.spec.js";
import { MyInfoPageAction } from "../PageActions/MyInfoPageAction.js";

test("Update My Info Personal Details", async ({ page }) => {

    const loginActionRef = new LoginAction(page, expect);
    const myinfo = new MyInfoPageAction(page, expect);

    await loginActionRef.launchbrowserandgotourl(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );

    await loginActionRef.enterusername("Admin");
    await loginActionRef.enterpassword("admin123");
    await loginActionRef.clickonloginbutton();

    await myinfo.clickmyinfo();

    await myinfo.enterfirstname("Anjali");
    await myinfo.entermiddlename("Bandu");
    await myinfo.enterlastname("Kadam");

    await myinfo.enteremployeeid("913088");
    await myinfo.enterotherid("Geeta");

    await myinfo.enterdriverslicense("B12345678");
    await myinfo.enterlicenseexpiry("2027-10-02");

    await myinfo.selectnationality("American");
    await myinfo.selectmaritalstatus("Single");

    await myinfo.enterdateofbirth("2004-09-06");
    await myinfo.selectfemale();

    await myinfo.clicksavebutton();

});
