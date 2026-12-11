import {test, expect} from "@playwright/test"
import excel from 'exceljs'
import path from 'path'
test("Login with single data excel", async({page})=>{
// read the excel file
let book = new excel.Workbook()
await book.xlsx.readFile(path.join(__dirname, "../Bharati/Demo.xlsx"))
let sheet = book.getWorksheet("SingleData")
let url = sheet!.getRow(2).getCell(1).toString()
let username = sheet!.getRow(2).getCell(2).toString()
let password = sheet!.getRow(2).getCell(3).toString()
// use the variables in the application
await page.goto(url)
await page.locator("#name").fill("Bharati")
await page.locator("#email").fill("Bharati.Katyal@gmail.com")
await page.locator("#password").fill("Family@123")
await page.locator("[type='submit']").click()
// verify the login worked
await expect(page).toHaveURL("https://demoapps.qspiders.com/ui/login")
})