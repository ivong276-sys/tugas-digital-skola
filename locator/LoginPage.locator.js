// Locator halaman login Swag Labs (https://www.saucedemo.com/)
const LOGIN_LOCATORS = {
  url: "https://www.saucedemo.com/",
  selectors: {
    usernameInput: { type: "id", value: "user-name" },
    passwordInput: { type: "id", value: "password" },
    loginButton: { type: "id", value: "login-button" },
    errorMessage: { type: "css", value: '[data-test="error"]' },
    passwordInfo: { type: "css", value: '[data-test="login-password"]' },
  },
};

module.exports = LOGIN_LOCATORS;
