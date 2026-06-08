const {test , expect} = require('@playwright/test');

const LoginPage = require('../page/loginPage');
const ProductPage = require('../page/productPage');

const data = require('../Data/loginData.json');

test.describe('Product suite' , () => {

    let login;
    let product;

    test.beforeEach(async({page}) => {

        login = new LoginPage(page);
        product = new ProductPage(page);

        await login.navigate();

        await login.login(data.validUser.username , data.validUser.password);


    });

    test('@smoke verify product page loaded' , async({page}) => {

        await expect(product.productTitle).toHaveText('Products');
    });

    test('@santiy add product to  cart', async({page}) => {

        await product.addBackpack();
        await expect(product.cartBadge).toHaveText('1');
    });

    test('@regression remove product from cart', async({page}) => {

        await product.addBackpack();
        await product.removeproduct();
        await expect(product.cartBadge).toHaveCount(0);
    });

    test('@regression verify cart badge' , async({page}) => {

        await product.addBackpack();
        await product.addBikeLight();
        await expect(product.cartBadge).toHaveText('2');
    });

    test('@sanity add multiple products', async({page}) => {

        await product.addBackpack();
        await product.addBikeLight();
        await expect(product.cartBadge).toHaveText('2');
    });


});