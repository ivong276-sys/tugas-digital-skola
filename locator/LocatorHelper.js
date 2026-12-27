// Mengubah locator { type, value } menjadi objek By milik Selenium
const { By } = require("selenium-webdriver");

class LocatorHelper {
  static toBy(locator) {
    switch (locator.type) {
      case "id":
        return By.id(locator.value);
      case "css":
        return By.css(locator.value);
      case "xpath":
        return By.xpath(locator.value);
      case "name":
        return By.name(locator.value);
      case "className":
        return By.className(locator.value);
      default:
        throw new Error(`Tipe locator tidak dikenal: ${locator.type}`);
    }
  }
}

module.exports = LocatorHelper;
