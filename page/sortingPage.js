class SortingPage {
    constructor(page) {
        this.page = page;
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.productPrices = page.locator('.inventory_item_price');
        this.productNames = page.locator('.inventory_item_name');
    }

    async selectSort(value) {
        await this.sortDropdown.selectOption(value);
    }
}

module.exports = SortingPage;