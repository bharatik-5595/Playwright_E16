import {test} from "@playwright/test"
import excel from "exceljs"
import path from 'path'
test("writing data in excel", async()=>{
// full path to the excel
let filepath = path.join(__dirname, "../ExcelTestData/SingleData.xlsx")
// create a empty workbook object in the memory
let book = new excel.Workbook()
// Load the existing excel file inti that workbook
await book.xlsx.readFile(filepath)
// Try to get the sheet; It returns undefined if doesn't exist
let sheet = book.getWorksheet("Sheet4")
// If the sheet was not found, create it
if(!sheet){
    sheet = book.addWorksheet("Sheet4")
}
// write "Playwright" in row 1, column 1
sheet.getRow(1).getCell(1).value="Playwright"
// save all changes back to the same file
await book.xlsx.writeFile(filepath)
})
test.only("from application", async({page})=>{
// full path to the excel
let filepath = path.join(__dirname, "../ExcelTestData/SingleData.xlsx")
// create a empty workbook object in the memory
let book = new excel.Workbook()
// Load the existing excel file inti that workbook
await book.xlsx.readFile(filepath)
// Try to get the sheet; It returns undefined if doesn't exist
let sheet = book.getWorksheet("Sheet2")
// If the sheet was not found, create it
if(!sheet){
    sheet = book.addWorksheet("Sheet2")
}
// open the amazon application
await page.goto("https://www.amazon.in/")
// type books into if
await page.locator("#twotabsearchtextbox").fill("books")
// wait until the first suggestion is dropped
await page.locator("[class='s-suggestion-container']").first().waitFor()
// Read the text of all suggestions into an array of string
let alldata = await page.locator("[class='s-suggestion-container']").allTextContents()
// Loop through the suggestions; i is the position (0,1,2)
for (let i = 0; i < alldata.length;i++){
    // excel rows starts with 1, so row = i+1; column =1 = column A
    sheet.getRow(i+1).getCell(1).value = alldata[i]
}
// Save the changes back to the excelfile
// (nothing is written to disk until this line runs)
await book.xlsx.writeFile(filepath)
})
