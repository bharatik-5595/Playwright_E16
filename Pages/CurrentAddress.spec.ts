import {Page, Locator} from "@playwright/test"
class CurrentAddress {
page:Page;
currentAddress:Locator;

constructor(page:Page){
    this.page=page
    this.currentAddress=page.locator("[id='currentAddress']")
   
}
async loginMethod(url:string,currentAddress:string){
    await this.page.goto(url)
    await this.currentAddress.fill("currentAddress")
}
}
export default CurrentAddress;