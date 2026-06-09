const{test,expect} = require('@playwright/test');

const LoginPage = require('../page/loginPage');
const MenuPage = require('../page/menuPage');

const data = require('../Data/loginData.json');

test.describe('Menu Suite' , () => {

    let login;
    let menu;

    test.beforeEach(async({page}) => {

        login = new LoginPage(page);
        menu = new MenuPage(page);

        await login.navigate();

        await login.login(data.validUser.username , data.validUser.password);
    });

    test('@smoke open menu' , async({page}) => {

        await menu.openMenu();

        await expect(menu.aboutLink).toBeVisible();

        await expect(menu.logoutLink).toBeVisible();

        await expect(menu.resetAppState).toBeVisible();

    });

    test('@sanity logout from menu' , async({page}) => {

        await menu.openMenu();

        await menu.logout();

        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('@regression about navigation' , async({page}) => {

        await menu.openMenu();

        await menu.clickAbout();

        await expect(page).toHaveURL(/saucelabs/i);

    });
});