import {Page, Locator} from "@playwright/test"

class LoginPage{
    page:Page;
    username:Locator;
    password:Locator;
    loginButton:Locator;

constructor(page:Page){
     this.page=page
     this.username=page.locator("#user-name")
     this.password=page.locator("#password")
     this.loginButton=page.locator("#login-button")
}
async loginMethod(url:string,Username:string, Password:string){
    await this.page.goto(url)
    await this.username.fill(Username)
    await this.password.fill(Password)
    await this.loginButton.click()
}
}
export default LoginPage;