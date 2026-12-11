import { Page, Locator } from "@playwright/test";
class MobileNo {
    page: Page;
    mobileno: Locator;

    constructor(page: Page) {
        this.page = page;
        this.mobileno = page.locator("#userNumber");
    }

    async loginMethod(url: string, mobileNo: string) {
        await this.page.goto(url);
        await this.mobileno.fill(mobileNo);
    }
}
export default MobileNo;