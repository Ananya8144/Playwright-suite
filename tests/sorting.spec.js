const {test,expect} = require('@playwright/test');

const login = require('../page/loginPage');
const sorting = require('../page/sortingPage');

const data = require('../Data/loginData.json');
const LoginPage = require('../page/loginPage');
const SortingPage = require('../page/sortingPage');

test.describe('Sorting Suite' , () => {

    let login;
    let sorting ;

    test.beforeEach(async({page}) => {

        login = new LoginPage(page);
        sorting = new SortingPage(page);

        await login.navigate();
        await login.login(data.validUser.username , data.validUser.password);

    });

    test('@smoke sort A-Z' , async({page}) => {

        await sorting.selectSort('az');

        await expect(sorting.productNames.first()).toContainText('Sauce Labs Backpack');
    });

    test('@sanity sort Z-A' , async({page}) => {

        await sorting.selectSort('za');

        await expect(sorting.productNames.first()).toContainText('Test.allTheThings() T-Shirt (Red)');
    });

    test('@regression sort Low to High' , async({page}) => {

        await sorting.selectSort('lohi');

        await expect(sorting.productPrices.first()).toHaveText('$7.99');
    });

    test('@regression sort High to Low' , async({page}) => {

        await sorting.selectSort('hilo');

        await expect(sorting.productPrices.first()).toHaveText('$49.99');
    });
});