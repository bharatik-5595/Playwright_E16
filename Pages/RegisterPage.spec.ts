import { Page, Locator } from "@playwright/test";

class RegisterPage {

    page: Page;
    firstName: Locator;
    lastName: Locator;
    email: Locator;
    maleRadio: Locator;
    femaleRadio: Locator;
    otherRadio: Locator;
    mobile: Locator;
    dobInput: Locator;
    monthSelect: Locator;
    yearSelect: Locator;
    subjectsInput: Locator;
    sportsCheckbox: Locator;
    readingCheckbox: Locator;
    musicCheckbox: Locator;
    uploadfile: Locator;
    currentAddress: Locator;
    stateDropdown: Locator;
    cityDropdown: Locator;
    submitButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.firstName = page.locator("#firstName");
        this.lastName = page.locator("#lastName");
        this.email = page.locator("#userEmail");

        this.maleRadio = page.locator("label[for='gender-radio-1']");
        this.femaleRadio = page.locator("label[for='gender-radio-2']");
        this.otherRadio = page.locator("label[for='gender-radio-3']");

        this.mobile = page.locator("#userNumber");

        this.dobInput = page.locator("#dateOfBirthInput");
        this.monthSelect = page.locator(".react-datepicker__month-select");
        this.yearSelect = page.locator(".react-datepicker__year-select");

        this.subjectsInput = page.locator("#subjectsInput");

        this.sportsCheckbox = page.locator("label[for='hobbies-checkbox-1']");
        this.readingCheckbox = page.locator("label[for='hobbies-checkbox-2']");
        this.musicCheckbox = page.locator("label[for='hobbies-checkbox-3']");

        this.uploadfile = page.locator("#uploadPicture");

        this.currentAddress = page.locator("#currentAddress");

        this.stateDropdown = page.locator("#state");
        this.cityDropdown = page.locator("#city");

        this.submitButton = page.locator("#submit");
    }

    async launchURL(url: string) {
        await this.page.goto(url);
    }

    async enterDetails(
        firstName: string,
        lastName: string,
        email: string
    ) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.email.fill(email);
    }

    async selectGender(gender: string) {

        if (gender === "Male") {
            await this.maleRadio.click();
        }

        else if (gender === "Female") {
            await this.femaleRadio.click();
        }

        else {
            await this.otherRadio.click();
        }
    }

    async enterMobile(mobile: string) {
        await this.mobile.fill(mobile);
    }

    async selectDOB(year: string, month: string, day: string) {

        await this.dobInput.click();

        await this.yearSelect.selectOption(year);
        await this.monthSelect.selectOption(month);

        await this.page.locator(
            `.react-datepicker__day--0${day.padStart(2, "0")}`
        ).first().click();
    }

    async selectSubject(subject: string) {

        await this.subjectsInput.fill(subject);
        await this.page.keyboard.press("Enter");
    }

    async selectHobbies(hobbies: string[]) {

        for (const hobby of hobbies) {

            if (hobby === "Sports") {
                await this.sportsCheckbox.click();
            }

            if (hobby === "Reading") {
                await this.readingCheckbox.click();
            }

            if (hobby === "Music") {
                await this.musicCheckbox.click();
            }
        }
    }

    async uploadPicture(path: string) {
        await this.uploadfile.setInputFiles(path);
    }

    async enterAddress(address: string) {
        await this.currentAddress.fill(address);
    }

    async selectStateAndCity(state: string, city: string) {

        await this.stateDropdown.click();
        await this.page.getByText(state, { exact: true }).click();

        await this.cityDropdown.click();
        await this.page.getByText(city, { exact: true }).click();
    }

    async clickSubmit() {
        await this.submitButton.click();
    }
}

export default RegisterPage;