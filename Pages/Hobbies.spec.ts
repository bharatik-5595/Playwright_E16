import {Page, Locator} from "@playwright/test"
class Hobbies {
page:Page;
hobbies:Locator;

constructor(page:Page){
    this.page=page
    this.hobbies=page.locator("#hobbies-checkbox-2")
   
}
async loginMethod(url:string,hobbies:string){
    await this.page.goto(url)
    await this.hobbies.fill("hobbies")
}
}
export default Hobbies;