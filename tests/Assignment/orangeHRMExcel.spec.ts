import {test, expect} from "@playwright/test"
import excel from 'exceljs'
import path from 'path'
test("reading single data", async({})=>{
let book = new excel.Workbook()
await book.xlsx.readFile(path.join(__dirname,"../../Bharati/OHRMExcelData.xlsx"))
let sheet = book.getWorksheet("SingleData")
let data1 = sheet!.getRow(2).getCell(1).toString()
console.log(data1);
let data2 = sheet!.getRow(2).getCell(2).toString()
console.log(data2);
let data3 = sheet!.getRow(2).getCell(3).toString()
console.log(data3);
})
test.only("Login with single data excel", async({page})=>{
// read the excel file
let book = new excel.Workbook()
await book.xlsx.readFile(path.join(__dirname,"../../Bharati/OHRMExcelData.xlsx"))
let sheet = book.getWorksheet("SingleData")
// store the cell values in variable
let url = sheet!.getRow(2).getCell(1).toString()
let username = sheet!.getRow(2).getCell(2).toString()
let password = sheet!.getRow(2).getCell(3).toString()
// use the variables in the application
await page.goto(url)
await page.locator("[name='username']").fill(username)
await page.locator("[name='password']").fill(password)
await page.locator("[type='submit']").click()
// verify the login worked
await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
})