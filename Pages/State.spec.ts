import {Page, Locator} from "@playwright/test"
class State {
page:Page;
state:Locator;

constructor(page:Page){
    this.page=page
    this.state=page.locator("[class='css-19bb58m']")
   
}
async loginMethod(url:string,state:string){
    await this.page.goto(url)
    await this.state.fill("state")
}
}
export default State;