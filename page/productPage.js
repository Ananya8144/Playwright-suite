class ProductPage {
    constructor(page){

        this.page = page;
        this.backPack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.bikeLight = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.removeBackpack = page.getByRole('button' , {name : "Remove"});
        this.productTitle = page.locator('.title');
    }

    async addBackpack() {
        await this.backPack.click();
     

    }

    async addBikeLight(){
        await this.bikeLight.click();
    }

    

    async removeproduct() {
        await this.removeBackpack.click();

    }
}

module.exports = ProductPage;