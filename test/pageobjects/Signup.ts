/** 
 * ========================================================
 * file location: tests/pageobjects/Signup.ts
 * 
 * 
 */
export interface AccountDetails{
    password:string
    dayIndex:number
    monthIndex:number
    yearIndex:number
    firstName:string
    lastName: string
    company: string
    adress1:string
    address2: string
    country: string
    state: string
    city: string
    zipcode: string
    mobileNumber: string
}




class SignupPage  {

    // verify user is on the homePage

    get temitope(){
        return $("//img[@src='/static/images/home/logo.png']")
    }
    //click on login/signup

    get Akinola(){
        return $("//a[@href='/login']")
    }
    // verify user is on the signup/login page
    get newUserSignupText(){
        return $("//h2[text()='Login to your account']")
    }

    //input the username and email
    get signupName(){
        return $("//input[@data-qa='signup-name']")
    }
    get signupEmail(){
        return $("//input[@data-qa='signup-email']")
    }


    get signupBtn(){
        return $("//button[@data-qa='signup-button']")
    }

    // enter account information
    get enterAccountInfoHeader(){
        return $("//b[text()='Enter Account Information']")
    }

    get gender(){
        return $("#id_gender1")
    }

    get passwordInput(){
        return $("#password") 
    }

    get day(){
        return $("#days")
    }
    get month(){
        return $("#months")
    }

    get year(){
        return $("#years")
    }


    get newsletter(){
        return $("#newsletter")
    }

    get optin(){
        return $("#optin")
    }

    get firstName() {
        return $("#first_name")
    }

    get lastName() {
        return $("#last_name")
    }

    get companyName(){
        return $("#company")
    }
    get address1input(){
        return $("#address1")
    }
    get address2input(){
        return $("#address2")
    }
    get countrySelect(){
        return $("#country")
    }
    get stateInput(){
        return $("#state")
    }
    get cityInput(){
        return $("//input[@id='city']")
    }
    get zipcodeInput(){
        return $("#zipcode")
    }
    get mobileNumberInput(){
        return $("#mobile_number")
    }
    get createAccountBtn(){
        return $("//button[@data-qa='create-account']")
    }
    get accountCreatedText(){
        return $("//b[text()='Account Created!']")
    }
    get continueBtn(){
        return $("//a[@data-qa='continue-button']")
    }





    // delacare methods to perform actions on the page

    async open(){
        await browser.url("https://automationexercise.com/");
    }

    async goToSignupPage(){
        await this.signupLink.click();
    }

    async startSignup(name:string,email:string){
        await this.signupName.setValue(name);
        await this.signupEmail.setValue(email);
        await this.signupBtn.click();
    }

    async fillAccountInfo(details:AccountDetails){
        await this.gender.click()
        await this.passwordInput.setValue(details.password)
        await this.day.selectByIndex(details.dayIndex)
        await this.month.selectByIndex(details.monthIndex)
        await this.year.selectByIndex(details.yearIndex)
    }


}

export default new SignupPage()



