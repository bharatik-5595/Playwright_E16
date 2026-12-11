import { test } from "@playwright/test";

test("Difference between fill and type method", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");
  let textfield = page.locator('input#small-searchterms');

  await page.waitForTimeout(2000);

  // fill method
  await textfield.fill("Books");
  await page.waitForTimeout(5000);
  await textfield.fill("Computers");
  await page.waitForTimeout(5000);

  // type method
  await textfield.type("Books");
  await page.waitForTimeout(5000);
  await textfield.type("Computers");
  await page.waitForTimeout(5000);
});
