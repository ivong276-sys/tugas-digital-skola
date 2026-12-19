# Homework Web UI Automation Advanced - Part 1

Nama: **Vontya Putri Aulia**

Automation test halaman login [Belajar Bareng](https://belajar-bareng.onrender.com/) menggunakan **Selenium WebDriver** dan **Mocha**, dengan hook, mode headed/headless, cross-browser, dan test execution selection.

Script: [`test/login.test.js`](test/login.test.js)

## Skenario

| No | Skenario | Tag | Assertion |
| --- | --- | --- | --- |
| 1 | Halaman login menampilkan form login | Sanity | Judul `User Management`, heading, field Username, field Password, dan tombol Sign in tampil |
| 2 | Tombol Show hint menampilkan kredensial default | Regression | Tombol berubah menjadi **Hide hint**, username dan password default tampil |
| 3 | Login dengan username dan password kosong tetap di halaman login | Regression, Negative | URL tetap di halaman login dan halaman List Users tidak terbuka |
| 4 | Login berhasil dengan kredensial dari hint | Sanity, Regression | URL menjadi `/users` dan heading **List Users** tampil |

## Hook yang dipakai

| Hook | Fungsi |
| --- | --- |
| `before()` | Membuat driver browser 1x sebelum semua skenario |
| `beforeEach()` | Membuka halaman login dan menghapus cookie/localStorage supaya setiap skenario mulai dari kondisi bersih |
| `afterEach()` | Menyimpan screenshot ke folder `screenshots/` jika skenario gagal |
| `after()` | Menutup browser 1x setelah semua skenario |

## Cara menjalankan

Butuh Node.js dan browser yang dipakai (Chrome / Firefox / Edge).

```bash
git clone -b tugas/sesi10 https://github.com/ivong276-sys/tugas-digital-skola.git
cd tugas-digital-skola
npm install

npm test                    # semua skenario, Chrome headed (browser tampil)
npm run test:headless       # semua skenario, Chrome headless
npm run test:firefox        # cross-browser: Firefox
npm run test:edge           # cross-browser: Microsoft Edge
npm run test:sanity         # hanya skenario bertag Sanity   (--grep)
npm run test:regression     # hanya skenario bertag Regression (--grep)
npm run test:negative       # hanya skenario bertag Negative  (--grep)
npm run report-mochawesome  # semua skenario + report mochawesome
```

## Report Mochawesome

Report hasil run otomatis (GitHub Actions, Chrome headless) ada di folder [`mochawesome-report`](mochawesome-report). Buka `mochawesome.html` di browser.
