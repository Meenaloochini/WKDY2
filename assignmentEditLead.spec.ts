import {test,expect} from "@playwright/test"

test("learn locators", async ({page}) => {
    await page.goto("https://leaftaps.com/opentaps/control/main")
    await page.getByRole('textbox',{name:'Username'}).fill('democsr2');
   await page.getByRole('textbox',{name:'Password'}).fill('crmsfa');
    await page.getByRole('button',{name:'Login'}).click();
    await page.getByRole('link',{name:'CRM/SFA'}).click();
    await page.getByRole('link',{name:'Create Lead'}).click();
    await page.locator('#createLeadForm_companyName').fill('TESTLEAF');
    await page.locator('#createLeadForm_firstName').fill('Meenaloochini');
    await page.locator('#createLeadForm_lastName').fill('reddy');

    await page.locator("//input[@class='smallSubmit']").click();

    await page.getByRole('link',{name:'Edit'}).click();
    await page.locator('#updateLeadForm_companyName').fill('TestLeaf');
    await page.getByRole('button',{name:'Update'}).click();
})