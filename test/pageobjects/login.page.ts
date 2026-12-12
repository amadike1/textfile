
import { $, browser } from '@wdio/globals';

class LoginPage {

    // Username field
    get username() {
        return $('#user-name');
    }

    // Password field
    get password() {
        return $('#password');
    }

    // Login button
    get loginButton() {
        return $('#login-button');
    }

    // Open login page
    async open() {
        await browser.url('https://www.saucedemo.com/');
    }

    // Perform login
    async login(username: string, password: string) {
        await this.open();
        await this.username.setValue(username);
        await this.password.setValue(password);
        await this.loginButton.click();
    }
}

export default new LoginPage();
