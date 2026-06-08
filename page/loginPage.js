const {expect} = require('@playwright/test');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginBtn = page.locator('[data-test="login-button"]');

        this.errorMsg = page.locator('[data-test="error"]');

        this.menuBtn = page.locator('#react-burger-menu-btn');
        this.logoutBtn = page.locator('#logout_sidebar_link');

    }

    async navigate() {
        await this.page.goto("https://www.saucedemo.com/");
    }

    async login(user,pass) {
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginBtn.click();
        await this.page.waitForTimeout(1000);
    }

    async logout() {
        await this.menuBtn.click();
        await this.logoutBtn.click();
        await this.page.waitForTimeout(1000);
    }
}

module.exports = LoginPage;