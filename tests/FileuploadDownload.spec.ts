import {test,expect} from "@playwright/test"
import path from 'path'
import fs from 'fs'
test("upload files", async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
await page.locator("#singleFileInput").setInputFiles("C:/Users/Deepika Katyal/OneDrive/Documents/Bharati Latest resume 9 AUG 2026/Bharati Resume.pdf")
await page.locator('//button[text()="Upload Single File"]').click()
// await expect(page.locator("#singleFileInput")).toContainText("Bharati Resume.pdf")
await page.waitForTimeout(3000)
// Multiple file
await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/Deepika Katyal/OneDrive/Documents/Bharati/Playwright/Playwright_MCQ_Assignment_Fillable.pdf", "C:/Users/Deepika Katyal/OneDrive/Documents/Bharati/Playwright/assertionE17.pdf"])
await page.locator('//button[text()="Upload Multiple Files"]').click()
// remove upload files
await page.locator("#multipleFilesInput").setInputFiles([])
await page.locator('//button[text()="Upload Multiple Files"]').click()
await page.waitForTimeout(3000)
})
test("download files", async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
await page.locator("#writeArea").fill("My downloaded file")
// Change the filename
await page.locator("#fileName").fill("newfile.txt")
let [downloadfile] = await Promise.all([
    page.waitForEvent('download'),
    page.locator("#downloadButton").click()
])
    console.log(await downloadfile.path());
    console.log(downloadfile.suggestedFilename()); //filename suggested by the site
    let downloadedfolder = "C:/Users/Deepika Katyal/OneDrive/Desktop/Playwright/downloadfiles"
    // Get the downloaded file name
    let filename = downloadfile.suggestedFilename()
    // Create the complete file path
    let filepath = path.join(downloadedfolder,filename)
    // Save the downloaded file
    await downloadfile.saveAs(filepath)
    // Read the downloaded file
    let data = fs.readFileSync(filepath,'utf-8')
    // Verify the downloaded file count
    await expect(data).toContain("My downloaded file")
})
test.only("download files1", async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
await page.locator("#writeArea").fill("My details file")
// Change the filename
await page.locator("#fileName").fill("bharatifile.txt")
let [downloadfile] = await Promise.all([
    page.waitForEvent('download'),
    page.locator("#downloadButton").click()
])
    console.log(await downloadfile.path());
    console.log(downloadfile.suggestedFilename()); //filename suggested by the site
    let downloadedfolder = "C:/Users/Deepika Katyal/OneDrive/Desktop/Playwright/Bharatifiles"
    // Get the downloaded file name
    let filename = downloadfile.suggestedFilename()
    // Create the complete file path
    let filepath = path.join(downloadedfolder,filename)
    // Save the downloaded file
    await downloadfile.saveAs(filepath)
    // Read the downloaded file
    let data = fs.readFileSync(filepath,'utf-8')
    // Verify the downloaded file count
    await expect(data).toContain("My details file")
})