import {test,expect} from "@playwright/test"
import path from 'path'
import fs from 'fs'
test("upload files", async({page})=>{
await page.goto("https://demoqa.com/upload-download")
await page.locator("#uploadFile").setInputFiles("C:/Users/Deepika Katyal/OneDrive/Documents/Bharati/Playwright/assertionE17.pdf")
await page.locator("#uploadFile").click()
await page.waitForTimeout(3000)
// remove upload files
await page.locator("#uploadFile").setInputFiles([])
await page.locator("#uploadFile").click()
await page.waitForTimeout(3000)
})
test("download files", async({page})=>{
await page.goto("https://demoqa.com/upload-download")
let [downloadfile] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('//a[text()="Download"]').click()
])
console.log(await downloadfile.path());
    console.log(downloadfile.suggestedFilename()); //filename suggested by the site
    let downloadedfolder = "C:/Users/Deepika Katyal/OneDrive/Desktop/Playwrightdownloadfiles1"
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
await page.goto("https://the-internet.herokuapp.com/download") 
let [downloadfile1] = await Promise.all([
page.waitForEvent('download'),
page.locator('//a[text()="Silent_Intimidation_in_Kerala_.pdf"]').click()  
])
console.log(await downloadfile1.path());
console.log(downloadfile1.suggestedFilename()); //filename suggested by the site
    let downloadedfolder1 = "C:/Users/Deepika Katyal/OneDrive/Desktop/Playwright/downloadfiles"
    // Get the downloaded file name
    let filename1 = downloadfile1.suggestedFilename()
    // Create the complete file path
    let filepath1 = path.join(downloadedfolder1,filename1)
    // Save the downloaded file
    await downloadfile1.saveAs(filepath1)
    // Read the downloaded file
    let data1 = fs.readFileSync(filepath1,'utf-8')
    // Verify the downloaded file count
    // await expect(data).toContain("My downloaded file")
})
test.only("download file2", async({page})=>{
await page.goto("https://the-internet.herokuapp.com/download") 
let [downloadfile2] = await Promise.all([
page.waitForEvent('download'),
page.locator('//a[text()="canary-evidence.png"]').click()  
])
console.log(await downloadfile2.path());
console.log(downloadfile2.suggestedFilename()); //filename suggested by the site
    let downloadedfolder2 = "C:/Users/Deepika Katyal/OneDrive/Desktop/Playwright/downloadfiles"
    // Get the downloaded file name
    let filename2 = downloadfile2.suggestedFilename()
    // Create the complete file path
    let filepath2 = path.join(downloadedfolder2,filename2)
    // Save the downloaded file
    await downloadfile2.saveAs(filepath2)
    // Read the downloaded file
    let data1 = fs.readFileSync(filepath2,'utf-8')
    // Verify the downloaded file count
    // await expect(data).toContain("My downloaded file")   
})