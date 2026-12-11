import {Page, Locator} from "@playwright/test"
class Picture {
page:Page;
picture:Locator;

constructor(page:Page){
    this.page=page
    this.picture=page.locator("#uploadPicture")
   
}
async loginMethod(url:string,picture:string){
    await this.page.goto(url)
    await this.picture.fill("picture")
}
}
export default Picture;