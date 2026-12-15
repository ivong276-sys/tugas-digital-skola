# Test Plan: Login dan Add Users

Aplikasi: Belajar Bareng (User Management), https://belajar-bareng.onrender.com/

Disusun oleh: Vontya Putri Aulia

## 1. Tujuan

Memastikan fitur Login dan Add Users berjalan sesuai requirement, menolak input yang tidak valid, dan aman digunakan, serta menemukan bug sebelum aplikasi dipakai pengguna.

## 2. Scope Testing

| Fitur | Yang diuji (dalam scope) |
| --- | --- |
| Login | Login dengan kredensial valid dan tidak valid, validasi field wajib, tombol Show hint, logout, proteksi halaman saat belum login, teks pada form login |
| Add Users | Tambah user dengan data valid, validasi field Username dan Age, username duplikat, karakter khusus, batas nilai Age, data baru tampil di halaman List Users |

Di luar scope: fitur Update Users, Delete Users, Checkout, Join Room, Shopping, Dark mode, serta performance testing dan security testing yang mendalam.

## 3. Jenis dan Teknik Testing

| Jenis / Teknik | Penerapan |
| --- | --- |
| Functional testing (black-box) | Menguji fitur Login dan Add Users dari sisi pengguna melalui UI website |
| Positive, negative, dan edge case | Input valid, input tidak valid, dan nilai batas pada setiap field |
| Equivalence Partitioning | Membagi input menjadi kelompok valid dan tidak valid (contoh: Age berupa angka vs huruf) |
| Boundary Value Analysis | Menguji nilai batas Age: -5, 0, desimal 20.5, dan 150 |
| Security sederhana | Akses halaman tanpa login, login dengan kredensial salah, dan input berisi tag HTML |

## 4. Acuan Requirement

| Sumber | Isi yang dipakai |
| --- | --- |
| Halaman login (Show hint) | Akun uji yang diberikan instruktur |
| Halaman Documentation (API) | POST /api/login (username, password) dan POST /api/add-user (username, age) dengan respons sukses "User successfully added, Hi (username)!" |
| Asumsi umum (perlu dikonfirmasi ke PO/instruktur) | Login hanya berhasil dengan kredensial yang benar; username unik; Age berupa bilangan bulat dalam rentang wajar (1 sampai 120) |

## 5. Test Environment

| Item | Detail |
| --- | --- |
| URL aplikasi | https://belajar-bareng.onrender.com/ (environment production/demo) |
| Platform | Web desktop |
| Browser | Browser berbasis Chromium |
| Akun uji | Kredensial latihan dari tombol Show hint di halaman login |
| Data uji | Username dummy berawalan "tes" (contoh: tesvalid, tesalfa) agar mudah dibedakan dari data pengguna lain |

## 6. Entry dan Exit Criteria

| Entry criteria | Exit criteria |
| --- | --- |
| Website dapat diakses, akun uji tersedia, dan test case sudah disusun | Semua test case dalam scope sudah dieksekusi, semua bug tercatat di Bug Report, dan hasil testing sudah dirangkum. Rekomendasi rilis: tidak ada bug Critical yang masih terbuka |

## 7. Estimasi Effort, Jadwal, dan Resource

| Aktivitas | Estimasi | PIC |
| --- | --- | --- |
| Requirement analysis dan test planning | 1 jam | Vontya Putri Aulia |
| Test case design | 1 jam | Vontya Putri Aulia |
| Test environment setup (akses website dan akun uji) | 15 menit | Vontya Putri Aulia |
| Test execution | 1 jam | Vontya Putri Aulia |
| Bug report dan test closure | 30 menit | Vontya Putri Aulia |

Tools: browser web, GitHub (penyimpanan dokumen Test Plan, Test Case, dan Bug Report).

## 8. Risiko dan Mitigasi

| Risiko | Mitigasi |
| --- | --- |
| Website latihan dipakai bersama sehingga data uji bercampur dengan data pengguna lain | Memakai username dummy dengan awalan khusus |
| Aturan validasi tidak tertulis lengkap di dokumentasi | Memakai asumsi umum dan menandainya untuk dikonfirmasi ke PO/instruktur |
| Server gratis (onrender) lambat saat pertama diakses | Menunggu server aktif lalu mengulang langkah pengujian |

## 9. Deliverables

| Dokumen | Link |
| --- | --- |
| Test Case | https://github.com/ivong276-sys/tugas-digital-skola/blob/tugas/sesi2/Test_Case.md |
| Bug Report | https://github.com/ivong276-sys/tugas-digital-skola/blob/tugas/sesi2/Bug_Report.md |

## 10. Ringkasan Hasil (Test Closure)

| Fitur | Jumlah test case | Pass | Fail | Bug |
| --- | --- | --- | --- | --- |
| Login | 11 | 7 | 4 | BUG-01, BUG-06 |
| Add Users | 15 | 9 | 6 | BUG-02, BUG-03, BUG-04, BUG-05 |
| Total | 26 | 16 | 10 | 6 bug (1 Critical, 1 Major, 1 Medium, 3 Minor) |

Kesimpulan: fitur belum layak rilis karena ada bug Critical pada Login (BUG-01) dan bug Major pada validasi Age (BUG-02). Kedua bug tersebut perlu diperbaiki dan diuji ulang (retest dan regression) sebelum rilis.
