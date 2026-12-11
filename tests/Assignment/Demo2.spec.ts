import { test, expect } from "@playwright/test";

test("fill the input in the nested iframe", async ({ page }) => {
  await page.goto("https://demo.automationtesting.in/Frames.html");

  // Open the nested-iframe demo
  await page.locator('a[href="#Multiple"]').click();

  // Enter the outer iframe, then its child iframe
  let parentFrame = page.frameLocator(
    'iframe[src="MultipleFrames.html"]'
  );
  let innerFrame = parentFrame.frameLocator(
    'iframe[src="SingleFrame.html"]'
  );

  let textField = innerFrame.locator('input[type="text"]');

  await expect(textField).toHaveCount(1);
  await textField.fill("Anand");
  await expect(textField).toHaveValue("Anand");
});