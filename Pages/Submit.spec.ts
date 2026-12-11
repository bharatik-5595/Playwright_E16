import {Page, Locator} from "@playwright/test"
class Submit {
page:Page;
submit:Locator;

constructor(page:Page){
    this.page=page
    this.submit=page.locator("#submit")
   
}
async loginMethod(url:string,submit:string){
    await this.page.goto(url)
    await this.submit.click()
}
}
export default Submit;