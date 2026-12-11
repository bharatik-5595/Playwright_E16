import{test} from "@playwright/test"
test("practice exercises",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('//span[.="Shopping cart"]').click()
let title= await page.title()
if (title==="Demo Web Shop. Shopping Cart"){
console.log("Shopping Cart is visible");
}
else{ 
console.log("Shopping Cart is not visible"); 
}
let url= await page.url()
if (url==="https://demowebshop.tricentis.com/cart"){
console.log("Shopping Cart page is visible");
}
else{
console.log("Shopping Cart page is not visible"); 
}
})