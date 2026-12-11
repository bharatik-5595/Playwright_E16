import {Page, Locator} from "@playwright/test"
class Gender {
page:Page;
gender:Locator;

constructor(page:Page){
    this.page=page
    this.gender=page.locator("#gender-radio-2")
   
}
async loginMethod(url:string,gender:string){
    await this.page.goto(url)
    await this.gender.fill("Female")
}
}
export default Gender;