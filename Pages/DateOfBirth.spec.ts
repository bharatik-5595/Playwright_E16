import {Page, Locator} from "@playwright/test"
class BirthDate {
page:Page;
dob:Locator;

constructor(page:Page){
    this.page=page
    this.dob=page.locator("[value='30 Nov 2026']")
   
}
async loginMethod(url:string,dob:string){
    await this.page.goto(url)
    await this.dob.fill("BirthDate")
}
}
export default BirthDate;