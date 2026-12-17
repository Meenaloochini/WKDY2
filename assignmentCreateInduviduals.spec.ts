import {test,expect} from "@playwright/test"
test.use({
    storageState:'Data/sflogin.json'
})

test("learn locators", async ({page}) => {
    await page.goto("https://orgfarm-b025c443e2-dev-ed.develop.lightning.force.com/lightning/page/home")

await page.getByTitle('App Launcher').click();
await page.getByRole('button',{name:'View All Applications'}).click();
await page.getByRole('link',{name:'Individuals'}).first().click();
await page.locator('//a[@aria-current="page"]/following-sibling::one-app-nav-bar-item-dropdown//a[@role="button"]').click()
await page.locator('//span[contains(text(),"New Individual")]').click()
await page.getByPlaceholder('Last Name').fill('Meena');
await page.getByRole('button',{name:'Save',exact:true}).click();
await expect  (page.locator('(//span[@class="uiOutputText"])[1]')).toHaveText('Meena');
})