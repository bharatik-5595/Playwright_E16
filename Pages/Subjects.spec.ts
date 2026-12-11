import {Page, Locator} from "@playwright/test"
class Subjects {
page:Page;
subject:Locator;

constructor(page:Page){
    this.page=page
    this.subject=page.locator("[class='subjects-auto-complete__input-container css-19bb58m']")
   
}
async loginMethod(url:string,subject:string){
    await this.page.goto(url)
    await this.subject.fill("subject")
}
}
export default Subjects;