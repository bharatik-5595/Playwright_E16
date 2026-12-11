import { test, expect } from "@playwright/test";
import ExcelJS from "exceljs";
import path from 'path'
let totalRows = 4 
for (let row =2; row<=totalRows+1;row++){
test(`Login with excel row ${row}`, async({page})=>{
    // open excel file
    let book = new ExcelJS.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../Bharati/Demo.xlsx"))
    let sheet = book.getWorksheet("MultipleData")
    // read this row
    let url = sheet!.getRow(row).getCell(1).toString()
    let username = sheet!.getRow(row).getCell(2).toString()
    let email = sheet!.getRow(row).getCell(3).toString()
    let password = sheet!.getRow(row).getCell(4).toString()
    // enter the data in the application
    await page.goto(url)
    await page.locator("#name").fill(username)
    await page.locator("#email").fill(email)
    await page.locator("#password").fill(password)
    await page.locator("[type='submit']").click()
    // verify
   await expect(page).toHaveURL("https://demoapps.qspiders.com/ui/login")
})
}   

