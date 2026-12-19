// Homework Web UI Automation Advanced Part 1
// Nama    : Vontya Putri Aulia
// Website : https://belajar-bareng.onrender.com/ (halaman login)
//
// Materi yang dipakai:
// - Headed / Headless : default headed, headless jika HEADLESS=true atau dijalankan di CI
// - Cross-browser     : browser dipilih lewat variabel BROWSER (chrome, firefox, MicrosoftEdge)
// - Hook / Listener   : before, beforeEach, afterEach, after
// - Test Execution Selection : tag [Sanity] [Regression] [Negative] untuk --grep

const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const firefox = require("selenium-webdriver/firefox");
const edge = require("selenium-webdriver/edge");
const assert = require("assert");
const fs = require("fs");
const path = require("path");

const BASE_URL = "https://belajar-bareng.onrender.com/";
const BROWSER = process.env.BROWSER || "chrome";
const HEADLESS = process.env.HEADLESS === "true" || Boolean(process.env.CI);

// Locator element halaman login
const locator = {
  heading: By.xpath("//h3[normalize-space()='Sing In']"),
  inputUsername: By.xpath("//input[@placeholder='Username']"),
  inputPassword: By.xpath("//input[@placeholder='Password']"),
  buttonSignIn: By.xpath("//button[normalize-space()='Sign in']"),
  buttonShowHint: By.xpath("//button[normalize-space()='Show hint']"),
  buttonHideHint: By.xpath("//button[normalize-space()='Hide hint']"),
  hintUsername: By.xpath("//*[contains(text(),'Username:')]/strong"),
  hintPassword: By.xpath("//*[contains(text(),'Password:')]/strong"),
  headingListUsers: By.xpath("//h2[normalize-space()='List Users']"),
};

// Membuat driver sesuai browser dan mode (headed / headless)
async function buildDriver() {
  const chromeOptions = new chrome.Options();
  const firefoxOptions = new firefox.Options();
  const edgeOptions = new edge.Options();
  if (HEADLESS) {
    chromeOptions.addArguments("--headless=new", "--no-sandbox", "--window-size=1280,900");
    firefoxOptions.addArguments("-headless");
    edgeOptions.addArguments("--headless=new", "--window-size=1280,900");
  }
  return new Builder()
    .forBrowser(BROWSER)
    .setChromeOptions(chromeOptions)
    .setFirefoxOptions(firefoxOptions)
    .setEdgeOptions(edgeOptions)
    .build();
}

describe("Halaman Login - Belajar Bareng", function () {
  // Server gratis Render bisa lambat saat baru "bangun"
  this.timeout(90000);
  let driver;

  // Hook: berjalan 1x sebelum semua skenario
  before(async function () {
    console.log(`      Browser: ${BROWSER} | Mode: ${HEADLESS ? "headless" : "headed"}`);
    driver = await buildDriver();
  });

  // Hook: berjalan sebelum setiap skenario -> mulai dari halaman login yang bersih
  beforeEach(async function () {
    await driver.get(BASE_URL);
    await driver.manage().deleteAllCookies();
    await driver.executeScript("window.localStorage.clear(); window.sessionStorage.clear();");
    await driver.get(BASE_URL);
    await driver.wait(until.elementLocated(locator.inputUsername), 60000);
  });

  // Hook: berjalan setelah setiap skenario -> simpan screenshot jika skenario gagal
  afterEach(async function () {
    if (this.currentTest.state === "failed") {
      const folder = path.join(__dirname, "..", "screenshots");
      fs.mkdirSync(folder, { recursive: true });
      const namaFile = this.currentTest.title.replace(/[^a-zA-Z0-9]+/g, "_") + ".png";
      fs.writeFileSync(path.join(folder, namaFile), await driver.takeScreenshot(), "base64");
    }
  });

  // Hook: berjalan 1x setelah semua skenario
  after(async function () {
    if (driver) await driver.quit();
  });

  it("[Sanity] Halaman login menampilkan form login", async function () {
    assert.strictEqual(await driver.getTitle(), "User Management");
    assert.strictEqual(await driver.findElement(locator.heading).isDisplayed(), true);
    assert.strictEqual(await driver.findElement(locator.inputUsername).isDisplayed(), true);
    assert.strictEqual(await driver.findElement(locator.inputPassword).isDisplayed(), true);
    assert.strictEqual(await driver.findElement(locator.buttonSignIn).isDisplayed(), true);
  });

  it("[Regression] Tombol Show hint menampilkan kredensial default", async function () {
    await driver.findElement(locator.buttonShowHint).click();

    const buttonHideHint = await driver.wait(until.elementLocated(locator.buttonHideHint), 10000);
    assert.strictEqual(await buttonHideHint.isDisplayed(), true);

    const hintUsername = await driver.findElement(locator.hintUsername);
    const hintPassword = await driver.findElement(locator.hintPassword);
    assert.strictEqual(await hintUsername.isDisplayed(), true);
    assert.notStrictEqual(await hintUsername.getText(), "");
    assert.notStrictEqual(await hintPassword.getText(), "");
  });

  it("[Regression][Negative] Login dengan username dan password kosong tetap di halaman login", async function () {
    await driver.findElement(locator.buttonSignIn).click();
    await driver.sleep(2000);

    assert.strictEqual(await driver.getCurrentUrl(), BASE_URL);
    assert.strictEqual(await driver.findElement(locator.buttonSignIn).isDisplayed(), true);
    const halamanUsers = await driver.findElements(locator.headingListUsers);
    assert.strictEqual(halamanUsers.length, 0);
  });

  it("[Sanity][Regression] Login berhasil dengan kredensial dari hint", async function () {
    // Ambil kredensial default yang ditampilkan halaman (tidak perlu menulis password di script)
    await driver.findElement(locator.buttonShowHint).click();
    const username = await driver.wait(until.elementLocated(locator.hintUsername), 10000).getText();
    const password = await driver.findElement(locator.hintPassword).getText();

    await driver.findElement(locator.inputUsername).sendKeys(username);
    await driver.findElement(locator.inputPassword).sendKeys(password);
    await driver.findElement(locator.buttonSignIn).click();

    await driver.wait(until.urlContains("/users"), 30000);
    const headingListUsers = await driver.wait(until.elementLocated(locator.headingListUsers), 30000);
    assert.strictEqual(await headingListUsers.isDisplayed(), true);
    assert.strictEqual(await driver.getCurrentUrl(), BASE_URL + "users");
  });
});
