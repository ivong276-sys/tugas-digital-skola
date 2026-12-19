// Homework Sesi 9 - Web UI Automation (Selenium WebDriver + Mocha)
// Nama    : Vontya Putri Aulia
// Website : https://belajar-bareng.onrender.com/
// Fitur   : Login dan Add User

const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

const BASE_URL = "https://belajar-bareng.onrender.com/";

// Locator element (relative XPath berdasarkan atribut placeholder dan teks tombol)
const locator = {
  inputUsername: By.xpath("//input[@placeholder='Username']"),
  inputPassword: By.xpath("//input[@placeholder='Password']"),
  buttonSignIn: By.xpath("//button[normalize-space()='Sign in']"),
  headingListUsers: By.xpath("//h2[normalize-space()='List Users']"),
  buttonAdd: By.xpath("//button[contains(normalize-space(),'Add')]"),
  headingAddUsers: By.xpath("//h2[normalize-space()='Add Users']"),
  inputAge: By.xpath("//input[@placeholder='Age']"),
  buttonSubmit: By.xpath("//button[normalize-space()='Submit']"),
  notifikasi: By.xpath("//*[@role='alert'][contains(.,'User successfully added')]"),
};

// Username acak (huruf saja, 10 karakter) supaya data user baru selalu unik
const hurufAcak = Math.random().toString(36).replace(/[^a-z]/g, "").slice(0, 4).padEnd(4, "x");
const userBaru = { username: "vontya" + hurufAcak, age: "25" };

describe("Web UI Automation - Belajar Bareng", function () {
  // Server gratis Render bisa lambat saat baru "bangun"
  this.timeout(90000);
  let driver;

  before(async function () {
    const options = new chrome.Options();
    // Di GitHub Actions (CI) browser dijalankan tanpa tampilan (headless)
    if (process.env.CI) {
      options.addArguments("--headless=new", "--no-sandbox", "--window-size=1280,900");
    }
    driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build();
  });

  after(async function () {
    if (driver) await driver.quit();
  });

  it("Login berhasil dengan akun yang valid", async function () {
    await driver.get(BASE_URL);

    // Assert: judul halaman login
    const title = await driver.getTitle();
    assert.strictEqual(title, "User Management");

    // Action: isi username dan password, lalu klik Sign in
    const usernameInput = await driver.wait(until.elementLocated(locator.inputUsername), 60000);
    const passwordInput = await driver.findElement(locator.inputPassword);
    const loginButton = await driver.findElement(locator.buttonSignIn);
    await usernameInput.sendKeys("belajarbareng");
    await passwordInput.sendKeys("belajarbareng");
    await loginButton.click();

    // Assert: user masuk ke halaman List Users
    await driver.wait(until.urlContains("/users"), 30000);
    const headingListUsers = await driver.wait(until.elementLocated(locator.headingListUsers), 30000);
    assert.strictEqual(await headingListUsers.isDisplayed(), true);
    assert.strictEqual(await driver.getCurrentUrl(), BASE_URL + "users");
  });

  it("Add user berhasil dengan data yang valid", async function () {
    // Action: buka form Add Users
    await driver.findElement(locator.buttonAdd).click();
    await driver.wait(until.urlContains("/add"), 30000);
    const headingAddUsers = await driver.wait(until.elementLocated(locator.headingAddUsers), 30000);
    assert.strictEqual(await headingAddUsers.isDisplayed(), true);

    // Action: isi username dan age, lalu klik Submit
    await driver.findElement(locator.inputUsername).sendKeys(userBaru.username);
    await driver.findElement(locator.inputAge).sendKeys(userBaru.age);
    await driver.findElement(locator.buttonSubmit).click();

    // Assert: notifikasi sukses tampil dengan nama user yang ditambahkan
    const notifikasi = await driver.wait(until.elementLocated(locator.notifikasi), 30000);
    await driver.wait(until.elementIsVisible(notifikasi), 15000);
    assert.strictEqual(await notifikasi.isDisplayed(), true);
    assert.strictEqual((await notifikasi.getText()).trim(), "User successfully added, Hi " + userBaru.username + "!");
  });

  it("Add user tidak bisa disubmit jika form kosong", async function () {
    // Setelah submit berhasil, form kembali kosong
    const usernameInput = await driver.findElement(locator.inputUsername);
    const ageInput = await driver.findElement(locator.inputAge);
    assert.strictEqual(await usernameInput.getAttribute("value"), "");
    assert.strictEqual(await ageInput.getAttribute("value"), "");

    // Assert: tombol Submit nonaktif ketika form kosong
    const submitButton = await driver.findElement(locator.buttonSubmit);
    assert.strictEqual(await submitButton.isEnabled(), false);
  });
});
