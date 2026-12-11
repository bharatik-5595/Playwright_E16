import {test} from "@playwright/test"
test("getbytitle method", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.getByTitle("Show details for Build your own expensive computer").first().click()
let title=await page.title()
if (title==="Demo Web Shop. Build your own expensive computer"){
console.log("Product page is visible");
}
else{
console.log("Product page is not visible");
}
})