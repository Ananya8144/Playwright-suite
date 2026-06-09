class MenuPage {
    constructor(page) {

        this.page = page;
        this.menuBtn = page.locator('#react-burger-menu-btn');
        this.aboutLink = page.locator('#about_sidebar_link');
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.resetAppState = page.locator('#reset_sidebar_link');
    }

    async openMenu(){

        await this.menuBtn.click();
    }

    async clickAbout(){
        
        await this.aboutLink.click();
    }

    async logout(){

        await this.logoutLink.click();

    }

    async resetApp(){
        await this.resetAppState.click();
    }
}

module.exports = MenuPage;