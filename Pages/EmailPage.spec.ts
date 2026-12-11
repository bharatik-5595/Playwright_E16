import {Page, Locator} from "@playwright/test"
class EmailPage {
page:Page;
emailTextbox:Locator

constructor(page:Page){
    this.page=page
    this.emailTextbox=page.locator("#userEmail")
   
}
async loginMethod(url:string,email:string){
    await this.page.goto(url)
    await this.emailTextbox.fill("email")
}
}
export default EmailPage;