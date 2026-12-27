// Page Object halaman login: berisi getter element dan action
const { until } = require("selenium-webdriver");
const LOGIN_LOCATORS = require("../locator/LoginPage.locator");
const LocatorHelper = require("../locator/LocatorHelper");

const { selectors } = LOGIN_LOCATORS;

class LoginPage {
  constructor(driver) {
    this.driver = driver;
  }

  // ===== Getters =====
  async findElement(locator) {
    const by = LocatorHelper.toBy(locator);
    return this.driver.wait(until.elementLocated(by), 15000);
  }

  usernameInput() {
    return this.findElement(selectors.usernameInput);
  }

  passwordInput() {
    return this.findElement(selectors.passwordInput);
  }

  loginButton() {
    return this.findElement(selectors.loginButton);
  }

  errorMessage() {
    return this.findElement(selectors.errorMessage);
  }

  // ===== Actions =====
  async open() {
    await this.driver.get(LOGIN_LOCATORS.url);
    await this.usernameInput();
  }

  async enterUsername(username) {
    const element = await this.usernameInput();
    await element.clear();
    await element.sendKeys(username);
  }

  async enterPassword(password) {
    const element = await this.passwordInput();
    await element.clear();
    await element.sendKeys(password);
  }

  async clickLogin() {
    const element = await this.loginButton();
    await element.click();
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async getErrorMessage() {
    const element = await this.errorMessage();
    return element.getText();
  }

  // Password demo yang ditampilkan di halaman login ("Password for all users")
  async getDemoPassword() {
    const element = await this.findElement(selectors.passwordInfo);
    const text = await element.getText();
    return text.split("\n").pop().trim();
  }
}

module.exports = LoginPage;
