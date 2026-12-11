import {test,expect} from  "@playwright/test"
import excel from 'exceljs'
import path from 'path'
test("print mutiple data from excel", ()=>{
let totalRows = 3 // number of data rows in excel (rows 2,3,4)
for (let row =2; row<=totalRows+1;row++){
test(`print Excel row ${row}`, async()=>{
    // open excel file
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../Bharati/OHRMExcelData(1).xlsx"))
    let sheet = book.getWorksheet("MultipleData")
    // read this row, column by column
  for (let column = 1; column<=sheet!.actualColumnCount;column++){
  let data = sheet!.getRow(row).getCell(column).toString()
  console.log(data);
}
})
}
})
test.describe("Login with multiple data with excel",()=>{
let totalRows = 3 // number of data rows in excel (rows 2,3,4)
for (let row =2; row<=totalRows+1;row++){
test(`Login with excel row ${row}`, async({page})=>{
    // open excel file
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../Bharati/OHRMExcelData(1).xlsx"))
    let sheet = book.getWorksheet("MultipleData")
    // read this row
    let url = sheet!.getRow(row).getCell(1).toString()
    let username = sheet!.getRow(row).getCell(2).toString()
    let password = sheet!.getRow(row).getCell(3).toString()
    // enter the data in the application
    await page.goto(url)
    await page.locator("[name='username']").fill(username)
    await page.locator("[name='password']").fill(password)
    await page.locator("[type='submit']").click()
    // verify
   await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
})
}
})