import SignupPage, {type AccountDetails} from "../pageobjects/Signup"


describe("auto.spec.ts", () => {
    it("should login user with correct email & password", async () => {
        await SignupPage.open()
        await expect(SignupPage.temitope).toBeDisplayed()
        
    });
});





await browser.pause(3000)