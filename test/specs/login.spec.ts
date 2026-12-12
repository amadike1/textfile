describe('SauceDemo Navigation Test', () => {

    it('should login and navigate to Products page', async () => {

        // Navigate to Login Page
        await browser.url('https://www.saucedemo.com/');
        await browser.pause(10000);
        // Login
        await $('#user-name').setValue('standard_user');
        await $('#password').setValue('secret_sauce');
        await $('#login-button').click();
        await browser.pause(10000);

        // Validate Products Page is visible
        const productsTitle = await $('.title');
        await expect(productsTitle).toBeDisplayed();
        await expect(productsTitle).toHaveText('Products');
        await browser.pause(10000);

    });

});