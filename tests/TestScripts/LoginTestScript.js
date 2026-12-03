import { test } from '@playwright/test';

test("Check OrangeHRM page", async ({ page }) => {

    test.setTimeout(90000);

    await page.goto(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
        {
            waitUntil: "commit",
            timeout: 60000
        }
    );

    await page.waitForTimeout(3000);

    console.log("URL:", page.url());
    console.log("TITLE:", await page.title());
    console.log("USERNAME COUNT:",
        await page.locator('input[name="username"]').count()
    );

    await page.screenshot({
        path: "debug-page.png",
        fullPage: true
    });

});