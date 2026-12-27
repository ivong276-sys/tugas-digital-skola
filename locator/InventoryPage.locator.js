// Locator halaman Products (inventory) setelah login berhasil
const INVENTORY_LOCATORS = {
  url: "https://www.saucedemo.com/inventory.html",
  selectors: {
    pageTitle: { type: "css", value: '[data-test="title"]' },
    inventoryList: { type: "css", value: '[data-test="inventory-list"]' },
    cartIcon: { type: "css", value: '[data-test="shopping-cart-link"]' },
  },
};

module.exports = INVENTORY_LOCATORS;
