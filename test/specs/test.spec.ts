
import loginpage from '../pageobjects/login.page.ts';

describe('Login Page', () => {

    it('should login with valid credentials', async () => {

        await loginpage.login('standard_user', 'secret_sauce');

    });

});
