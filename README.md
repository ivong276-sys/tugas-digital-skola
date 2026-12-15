# Homework Sesi 7 - API Automation (Mocha)

Nama: **Vontya Putri Aulia**

Automation test API [Belajar Bareng](https://belajar-bareng.onrender.com/documentation) menggunakan **Mocha** dan **Chai**. Semua test ada di satu file: [`tests/api.test.js`](tests/api.test.js).

| No | Request | Endpoint | Assert status code | Assert response body |
| --- | --- | --- | --- | --- |
| 1 | POST Login | `/api/login` | 200 | ada `token` (token disimpan ke variabel `token`) |
| 2 | GET Users | `/api/users` (header `Authorization: Bearer <token>`) | 200 | `users` berupa array dan berisi `username` |
| 3 | POST Add User (positive case) | `/api/add-user` dengan token dan data valid | 201 | `username` sesuai data yang dikirim, pesan "User successfully added" |
| 4 | POST Add User (negative case) | `/api/add-user` tanpa token | 401 | pesan "Token required!" |

## Cara menjalankan

Butuh Node.js versi 18 ke atas (sudah ada `fetch` bawaan).

```bash
git clone -b tugas/sesi7 https://github.com/ivong276-sys/tugas-digital-skola.git
cd tugas-digital-skola
npm install
npm test
```

Untuk membuat test report HTML (mochawesome):

```bash
npm run test:report
```

Report tersimpan di `mochawesome-report/mochawesome.html`.

Test ini juga dijalankan otomatis oleh GitHub Actions setiap ada push ke branch ini (lihat tab **Actions**).
