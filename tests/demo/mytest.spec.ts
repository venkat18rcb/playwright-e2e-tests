import { test , expect } from '@playwright/test'

test('page should have proper title and header',{tag: "@smoke"},async({page}) =>{

    //navigate too url
     await page.goto("https://katalon-demo-cura.herokuapp.com/");
     //verify title
     await expect(page).toHaveTitle("CURA Healthcare Service");
     //verify header
     await expect(page.locator("//div/h1")).toHaveText("CURA Healthcare Service")
     await expect( page.getByRole('heading', { name: 'We Care About Your Health' })).toBeVisible

});