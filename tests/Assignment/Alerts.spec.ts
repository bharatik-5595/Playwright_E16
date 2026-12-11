import {test,expect} from "@playwright/test"
test("dialogs", async({page})=>{
await page.goto("https://demoqa.com/alerts")
// Register one dialog handler(page.on handles all dialogs in this test)
page.on("dialog", async(dialog)=>{
if(dialog.type() === "alert"){
expect(dialog.message()).toContain("You clicked a button") // Verify the alert message
await dialog.accept()                                     // Close dialog by accepting
}else if(dialog.type() ==="confirm"){
expect(dialog.message()).toContain("Do you confirm action?")    // Verify confirm message
await dialog.accept()                                   // Close dialog by accepting  
// await dialog.dismiss()                               // Close dialog by dismissing
}else if(dialog.type() ==="prompt"){
// expect(dialog.message()).toContain("Please enter your name:") // Verify prompt message
// expect(dialog.defaultValue()).toContain("Harry Potter")       // Checks default value of the prompt
await dialog.accept("Bharati") 
}
})
// alert
await page.locator("#alertButton").click()  // Open alert dialog
// confirm
await page.locator("#confirmButton").click() // Open confirmation dialog
// prompt
await page.locator("#promtButton").click()  // Open prompt dialog
// await expect(page.locator("#Click me")).toHaveText("Bharati") // to verify entered
})
test("Handling browser notifications", async({browser})=>{
// step 1: create browser context with notification permission
let context = await browser.newContext({
permissions : ['notifications']
});
// step 2 : create a new page
let page = await context.newPage()
await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")
// step 3: check notification permission
let permission = await page.evaluate(()=>{
return Notification.permission
})
expect(permission).toBe('granted')
console.log("Notification permission", permission);
await context.close()
})
test("alerts", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")   
// Register one dialog handler(page.on handles all dialogs in this test)
page.on("dialog", async(dialog)=>{
if(dialog.type()==="alert"){
expect(dialog.message()).toContain("Please enter some search keyword") // Verify the alert message
await dialog.accept()  
}
})
// alert
await page.locator("[type='submit']").click()  // Open alert dialog
})
test.only("alerts and dialogs", async({page})=>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts?")
// Register one dialog handler(page.on handles all dialogs in this test)
page.on("dialog", async(dialog)=>{
if(dialog.type() === "alert"){
expect(dialog.message()).toContain("I am a JS Alert") // Verify the alert message
await dialog.accept()                                     // Close dialog by accepting
}else if(dialog.type() ==="confirm"){
expect(dialog.message()).toContain("I am a JS Confirm")    // Verify confirm message
await dialog.accept()                                   // Close dialog by accepting  
// await dialog.dismiss()                               // Close dialog by dismissing
}else if(dialog.type() ==="prompt"){
expect(dialog.message()).toContain("I am a JS prompt")           // Verify prompt message
// expect(dialog.defaultValue()).toContain("Harry Potter")       // Checks default value of the prompt
await dialog.accept("Bharati") 
}
})
// alert
await page.locator("[onclick='jsAlert()']").click()  // Open alert dialog
// confirm
await page.locator("[onclick='jsConfirm()']").click() // Open confirmation dialog
// prompt
await page.locator("[onclick='jsPrompt()']").click()  // Open prompt dialog
// await expect(page.locator("#Click me")).toHaveText("Bharati") // to verify entered   
})