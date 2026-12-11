import {Page, Locator} from "@playwright/test"
class UrlPage {
page:Page;

constructor(page:Page){
    this.page=page
   
}
async loginMethod(url:string){
    await this.page.goto(url)
   
}
}
export default UrlPage;