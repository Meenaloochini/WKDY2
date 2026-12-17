import {  chromium, test, webkit, expect } from '@playwright/test';

test('Test to launch the browser' , async () => {

const edgebrowser = await chromium.launch({headless:false, channel: 'msedge'});
const edgecontext = await edgebrowser.newContext();
const edgepage = await edgecontext.newPage();

await edgepage.goto("https://www.flipkart.in/");
await edgepage.waitForTimeout(3000);

console.log(await edgepage.title());
console.log(edgepage.url());

// Close Edge browser
await edgebrowser.close();


})
