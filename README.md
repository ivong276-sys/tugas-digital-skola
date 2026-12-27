# Homework Web UI Automation Advanced - Part 2

Nama: **Vontya Putri Aulia**

Automation test halaman login [Swag Labs](https://www.saucedemo.com/) menggunakan **Selenium WebDriver** dan **Mocha** dengan pola **Page Object Model (POM)**, ditambah **visual regression** (pixelmatch + pngjs) di setiap test case.

## Struktur project (POM)

```
locator/
  LoginPage.locator.js       selector halaman login
  InventoryPage.locator.js   selector halaman Products
  LocatorHelper.js           mengubah { type, value } menjadi By
page/
  LoginPage.js               getter element dan action halaman login
  InventoryPage.js           getter dan action halaman Products
  ScreenshotPage.js          full screenshot dan element screenshot
specs/
  Login.spec.js              test case dan assertion
utilities/
  VisualRegressionHelper.js  membandingkan screenshot current dengan baseline
screenshots/
  baseline/                  gambar acuan
  current/                   screenshot hasil run terbaru
  diff/                      perbedaan baseline dan current
```

Alur: **specs -> page -> locator**

## Test case

| No | Jenis | Test case | Assertion | Visual regression |
| --- | --- | --- | --- | --- |
| 1 | Positive | Login success dengan `standard_user` | URL `inventory.html`, judul halaman **Products**, ikon keranjang tampil | `login_success.png` |
| 2 | Negative | Login dengan invalid username | Pesan error *Username and password do not match any user in this service*, tetap di halaman login | `login_invalid_username.png` |
| 3 | Negative | Login dengan wrong password | Pesan error *Username and password do not match any user in this service*, tetap di halaman login | `login_wrong_password.png` |
| 4 | Negative | Login dengan `locked_out_user` | Pesan error *Sorry, this user has been locked out.*, tetap di halaman login | `login_locked_out_user.png` |

Password demo diambil langsung dari teks **Password for all users** di halaman login, jadi tidak ditulis di dalam script.

## Visual regression

Setiap test mengambil full screenshot ke `screenshots/current/`, lalu `VisualRegressionHelper` membandingkannya dengan `screenshots/baseline/`:

- Jika baseline belum ada, screenshot current disimpan sebagai baseline baru.
- Jika baseline ada, pixelmatch menghitung pixel yang berbeda (threshold 0.1) dan menyimpan gambar perbedaannya di `screenshots/diff/`.
- Test lulus jika pixel yang berbeda maksimal 0.5% dan ukuran gambar sama. Jika lebih, assertion visual gagal.

Baseline di repository dibuat oleh GitHub Actions (Chrome headless, ukuran jendela 1280x900).

## Cara menjalankan

Butuh Node.js dan Google Chrome.

```bash
git clone -b tugas/sesi11 https://github.com/ivong276-sys/tugas-digital-skola.git
cd tugas-digital-skola
npm install

npm test                      # Chrome tampil (headed)
npm run test:headless         # Chrome headless
npm run test:update-baseline  # membuat ulang baseline dari screenshot saat ini
npm run report-mochawesome    # menjalankan test + report mochawesome
```

Catatan: tampilan font di Windows/Mac bisa sedikit berbeda dengan Linux. Jika menjalankan di laptop sendiri untuk pertama kali, jalankan `npm run test:update-baseline` dulu supaya baseline sesuai dengan komputer tersebut.

## Hasil run

Report mochawesome ada di folder [`mochawesome-report`](mochawesome-report) dan riwayat run ada di tab **Actions**.
