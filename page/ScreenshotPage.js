// Mengambil screenshot halaman penuh (full) dan screenshot element (partial)
const fs = require("fs");
const path = require("path");
const { By } = require("selenium-webdriver");

class ScreenshotPage {
  constructor(driver) {
    this.driver = driver;
    this.screenshotDir = path.join(__dirname, "..", "screenshots");
  }

  savePath(filename) {
    const screenshotPath = path.join(this.screenshotDir, filename);
    fs.mkdirSync(path.dirname(screenshotPath), { recursive: true });
    return screenshotPath;
  }

  async takeFullScreenshot(filename) {
    const screenshotPath = this.savePath(filename);
    const screenshot = await this.driver.takeScreenshot();
    fs.writeFileSync(screenshotPath, screenshot, "base64");
    return screenshotPath;
  }

  async takeElementScreenshot(selector, filename) {
    const screenshotPath = this.savePath(filename);
    const element = await this.driver.findElement(By.css(selector));
    const screenshot = await element.takeScreenshot(true);
    fs.writeFileSync(screenshotPath, screenshot, "base64");
    return screenshotPath;
  }
}

module.exports = ScreenshotPage;
