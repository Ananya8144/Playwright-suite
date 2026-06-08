const {test , expect} = require('@playwright/test');

const LoginPage = require('../page/loginPage');
const data = require('../Data/loginData.json');


test.describe('Login Suite' , () => {

    let login;

    test.beforeEach(async ({page}) => {

        login = new LoginPage(page);
        await login.navigate();
    });

    test('@smoke valid login' , async ({page}) => {

        await login.login(data.validUser.username , data.validUser.password);

        await expect(page).toHaveURL(/inventory/);
        
    });

    test('@santiy Invalid login' , async({page}) => {

        await login.login(data.invalidUser.username , data.invalidUser.password);

        await expect(login.errorMsg).toContainText(" Username and password do not match ");
    });

    test('@regression locked user' , async({page}) => {

        await login.login(data.lockedUser.username , data.lockedUser.password);

        await expect(login.errorMsg).toContainText("Sorry, this user has been locked out.");
    });

    test('@regression empty user' , async ({page}) => {

        await login.login(data.emptyUser.username , data.emptyPassword.password);

        await expect(login.errorMsg).toContainText("Username is required");
    });

    test('@regression empty password' , async({page}) => {

        await login.login(data.emptyPassword.username , data.emptyPassword.password);

        await expect(login.errorMsg).toContainText("Password is required");
    });

    test('@smoke logout' , async({page}) => {

        await login.login(data.validUser.username , data.validUser.password);

        await login.logout();

        await expect(page).toHaveURL("https://www.saucedemo.com/");
    });


});