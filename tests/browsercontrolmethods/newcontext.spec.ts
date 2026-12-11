import {test} from "@playwright/test"
test("newcontext", async({browser})=>{
let context=await browser.newContext()
})