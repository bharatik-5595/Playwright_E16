import {test, expect} from "@playwright/test"
test("dialogs", async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
// Register one dialog handler(page.on handles all dialogs in this test)
page.on("dialog", async(dialog)=>{
if(dialog.type() === "alert"){
expect(dialog.message()).toContain("I am an alert box") // Verify the alert message
await dialog.accept()                                   // Close dialog by accepting
}else if(dialog.type() ==="confirm"){
expect(dialog.message()).toContain("Press a button")    // Verify confirm message
await dialog.accept()                                   // Close dialog by accepting  
// await dialog.dismiss()                               // Close dialog by dismissing
}else if(dialog.type() ==="prompt"){
expect(dialog.message()).toContain("Please enter your name:") // Verify prompt message
expect(dialog.defaultValue()).toContain("Harry Potter")       // Checks default value of the prompt
await dialog.accept("John") 
}
})
// alert
await page.locator("#alertBtn").click()  // Open alert dialog
// confirm
await page.locator("#confirmBtn").click() // Open confirmation dialog
// prompt
await page.locator("#promptBtn").click()  // Open prompt dialog
await expect(page.locator("#demo")).toHaveText("Hello John! How are you today?") // to verify entered
})
test.only("Handling browser notifications", async({browser})=>{
// step 1: create browser context with notification permission
let context = await browser.newContext({
permissions : ['notifications']
});
// step 2 : create a new page
let page = await context.newPage()
await page.goto("https://mdn.github.io/dom-examples/to-do-notifications/")
// step 3: check notification permission
let permission = await page.evaluate(()=>{
return Notification.permission;   
})
expect (permission).toBe('granted')
console.log("Notification permission", permission);
await context.close()
})
