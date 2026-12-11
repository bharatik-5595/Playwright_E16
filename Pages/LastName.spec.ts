import {Page, Locator} from "@playwright/test"
class LastName {
page:Page;
lastName:Locator

constructor(page:Page){
    this.page=page
    this.lastName=page.locator("#lastName")
   
}
async loginMethod(url:string,lastName:string){
    await this.page.goto(url)
    await this.lastName.fill("lastName")
}
}
export default LastName;