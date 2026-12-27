// Homework Web UI Automation Advanced Part 2 - Page Object Model + Visual Regression
// Nama    : Vontya Putri Aulia
// Website : https://www.saucedemo.com/ (halaman login)

const assert = require("assert");
const { Builder } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const LoginPage = require("../page/LoginPage");
const InventoryPage = require("../page/InventoryPage");
const ScreenshotPage = require("../page/ScreenshotPage");
const VisualRegressionHelper = require("../utilities/VisualRegressionHelper");

const ERROR_NOT_MATCH = "Epic sadface: Username and password do not match any user in this service";
const ERROR_LOCKED_OUT = "Epic sadface: Sorry, this user has been locked out.";

describe("Login Tests - Swag Labs (saucedemo)", function () {
  this.timeout(60000);

  let driver;
  let loginPage;
  let inventoryPage;
  let screenshotAction;
  let visualRegression;
  let password;

  // Ambil screenshot halaman, bandingkan dengan baseline, lalu assert hasilnya
  async function checkVisual(imageName) {
    await driver.sleep(500); // tunggu animasi/render selesai
    await screenshotAction.takeFullScreenshot(`current/${imageName}`);
    const result = await visualRegression.compareImages(imageName);

    if (!result.hasBaseline) {
      console.log(`      [visual] ${imageName}: baseline dibuat`);
    } else if (result.match) {
      console.log(`      [visual] ${imageName}: passed (${result.matchPercentage}% sama)`);
    } else {
      console.log(`      [visual] ${imageName}: berbeda (${result.message || result.matchPercentage + "% sama"})`);
    }

    assert.strictEqual(result.match, true, `Visual regression gagal untuk ${imageName}`);
  }

  before(async function () {
    const options = new chrome.Options();
    // Ukuran jendela tetap supaya screenshot selalu sama ukurannya
    options.addArguments("--window-size=1280,900", "--hide-scrollbars", "--force-device-scale-factor=1");
    if (process.env.CI || process.env.HEADLESS === "true") {
      options.addArguments("--headless=new", "--no-sandbox");
    }
    driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build();

    loginPage = new LoginPage(driver);
    inventoryPage = new InventoryPage(driver);
    screenshotAction = new ScreenshotPage(driver);
    visualRegression = new VisualRegressionHelper({ threshold: 0.1, maxDiffPercentage: 0.5 });

    // Password demo diambil dari teks "Password for all users" di halaman login
    await loginPage.open();
    password = await loginPage.getDemoPassword();
  });

  beforeEach(async function () {
    // Mulai setiap test dari halaman login dengan sesi bersih
    await driver.manage().deleteAllCookies();
    await loginPage.open();
  });

  after(async function () {
    if (driver) await driver.quit();
  });

  it("Positive - login success dengan standard_user", async function () {
    await loginPage.login("standard_user", password);
    await inventoryPage.waitUntilOpened();

    assert.strictEqual(await driver.getCurrentUrl(), "https://www.saucedemo.com/inventory.html");
    assert.strictEqual(await inventoryPage.getTitle(), "Products");
    assert.strictEqual(await inventoryPage.isCartDisplayed(), true);

    await checkVisual("login_success.png");
  });

  it("Negative - login dengan invalid username", async function () {
    await loginPage.login("invalid_user", password);

    assert.strictEqual(await loginPage.getErrorMessage(), ERROR_NOT_MATCH);
    assert.strictEqual(await driver.getCurrentUrl(), "https://www.saucedemo.com/");

    await checkVisual("login_invalid_username.png");
  });

  it("Negative - login dengan wrong password", async function () {
    await loginPage.login("standard_user", "wrong_password");

    assert.strictEqual(await loginPage.getErrorMessage(), ERROR_NOT_MATCH);
    assert.strictEqual(await driver.getCurrentUrl(), "https://www.saucedemo.com/");

    await checkVisual("login_wrong_password.png");
  });

  it("Negative - login dengan locked_out_user", async function () {
    await loginPage.login("locked_out_user", password);

    assert.strictEqual(await loginPage.getErrorMessage(), ERROR_LOCKED_OUT);
    assert.strictEqual(await driver.getCurrentUrl(), "https://www.saucedemo.com/");

    await checkVisual("login_locked_out_user.png");
  });
});
