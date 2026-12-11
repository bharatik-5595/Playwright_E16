import {test} from "@playwright/test"
test("is editable method", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let ref= await page.locator('input#small-searchterms').isEditable()
console.log(ref);
})