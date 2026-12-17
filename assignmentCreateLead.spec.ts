import{test,expect} from "@playwright/test"

test.use({
    storageState:'Data/sflogin.json'
})

test("createLead", async({page}) => {

    await page.goto("https://orgfarm-453db8ef83-dev-ed.develop.lightning.force.com/lightning/n/devedapp__Welcome")

    await page.getByText('App Launcher').click()

    await page.locator('//button[contains(text(),"View All")]').click()
    
    await page.getByPlaceholder('Search apps or items...').last().fill('Sales')

    await page.getByTitle('Sales', {exact:true}).click()

    await page.getByRole('link',{name:'Leads'}).click();

    await page.getByRole('button',{name:'New'}).click()

    await page.locator('button[name="salutation"]').click()

    await page.getByRole('option', {name: 'Mr.', exact: true}).click()

    await page.getByPlaceholder('Last Name').fill('Meenaloochini')

    await page.locator('input[name="Company"]').fill("TestLeaf")

    await page.locator('button[name="SaveEdit"]').click()

    await expect(page.locator('slot[name="primaryField"]').first()).toBeVisible()


})