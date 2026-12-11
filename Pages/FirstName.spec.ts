import {Page, Locator} from "@playwright/test"
class FirstName {
page:Page;
firstName:Locator

constructor(page:Page){
    this.page=page
    this.firstName=page.locator("#firstName")
   
}
async loginMethod(url:string,firstName:string){
    await this.page.goto(url)
    await this.firstName.fill("firstName")
}
}
export default FirstName;