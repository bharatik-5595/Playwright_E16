import {Page, Locator} from "@playwright/test"
class City {
page:Page;
city:Locator;

constructor(page:Page){
    this.page=page
    this.city=page.locator("//div[text()='Karnal']")
   
}
async loginMethod(url:string,city:string){
    await this.page.goto(url)
    await this.city.fill("city")
}
}
export default City;