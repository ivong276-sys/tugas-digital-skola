// Page Object halaman Products (muncul setelah login berhasil)
const { until } = require("selenium-webdriver");
const INVENTORY_LOCATORS = require("../locator/InventoryPage.locator");
const LocatorHelper = require("../locator/LocatorHelper");

const { selectors } = INVENTORY_LOCATORS;

class InventoryPage {
  constructor(driver) {
    this.driver = driver;
  }

  async waitUntilOpened() {
    await this.driver.wait(until.urlIs(INVENTORY_LOCATORS.url), 15000);
    await this.driver.wait(until.elementLocated(LocatorHelper.toBy(selectors.inventoryList)), 15000);
  }

  async getTitle() {
    const element = await this.driver.findElement(LocatorHelper.toBy(selectors.pageTitle));
    return element.getText();
  }

  async isCartDisplayed() {
    const element = await this.driver.findElement(LocatorHelper.toBy(selectors.cartIcon));
    return element.isDisplayed();
  }
}

module.exports = InventoryPage;
