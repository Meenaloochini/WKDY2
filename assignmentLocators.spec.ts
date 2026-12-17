import {test,expect} from '@playwright/test';

test("validate playwright locators", async({page})=>{

  await page.goto("https://parabank.parasoft.com/parabank/index.htm");

  await page.getByRole("link",{name:"Forgot login info?"}).click();
  await page.getByAltText("ParaBank").click();
  await page.getByText("Locations").first().click();
  await page.getByRole("link",{name:"Search"}).click();
  await page.getByRole("textbox",{name:"Search Keywords"}).fill("chennai");

 page.waitForTimeout(30000);
})