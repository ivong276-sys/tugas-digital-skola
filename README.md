# Homework Sesi 9 - Web UI Automation

Nama: **Vontya Putri Aulia**

Automation test UI website [Belajar Bareng](https://belajar-bareng.onrender.com/) menggunakan **Selenium WebDriver** dan **Mocha**, dengan report **Mochawesome**.

Script: [`test/belajarBareng.test.js`](test/belajarBareng.test.js)

| No | Test case | Action | Assertion |
| --- | --- | --- | --- |
| 1 | Login berhasil dengan akun yang valid | Isi username dan password, klik **Sign in** | Judul halaman `User Management` (strictEqual), heading **List Users** tampil (isDisplayed), URL menjadi `/users` |
| 2 | Add user berhasil dengan data yang valid | Klik **Add**, isi Username dan Age, klik **Submit** | Heading **Add Users** tampil, notifikasi `User successfully added, Hi <username>!` tampil dan teksnya sesuai |
| 3 | Add user tidak bisa disubmit jika form kosong | Form kosong setelah submit | Field kosong dan tombol **Submit** nonaktif |

## Report Mochawesome

Report hasil run ada di folder [`mochawesome-report`](mochawesome-report) (buka `mochawesome.html` di browser).

## Cara menjalankan

Butuh Node.js dan Google Chrome.

```bash
git clone -b tugas/sesi9 https://github.com/ivong276-sys/tugas-digital-skola.git
cd tugas-digital-skola
npm install
npm test                    # menjalankan test
npm run report-mochawesome  # menjalankan test + membuat report mochawesome
npm run report-simple-html  # menjalankan test + membuat report.html
```

Test juga dijalankan otomatis oleh GitHub Actions setiap ada perubahan script di branch ini (lihat tab **Actions**).
