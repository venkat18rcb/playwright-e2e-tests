import { test, expect } from "@playwright/test";

test.describe("login functionality", () => {
  test.beforeEach("login page", async ({page}) => {
    //navigating to url
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    //verifying page title
    await expect(page).toHaveTitle("CURA Healthcare Service");
    //verifying header
    await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");
    //click on make appointemnt
    await page.getByRole("link", { name: "Make Appointment" }).click();
  });
  test("Should login successfully", async ({ page }) => {
    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.locator("h2")).toContainText("Make Appointment");
  });

  test("Should prevent login with wrong creds", async ({ page }) => {
    await page.getByLabel("Username").fill("John smith");
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.locator("#login")).toContainText(
      "Login failed! Please ensure the username and password are valid.",
    );
  });
});
