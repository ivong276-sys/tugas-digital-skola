# Bug Report: Login dan Add Users

Aplikasi: Belajar Bareng (User Management), https://belajar-bareng.onrender.com/

Dilaporkan oleh: Vontya Putri Aulia. Test Case terkait: https://github.com/ivong276-sys/tugas-digital-skola/blob/tugas/sesi2/Test_Case.md

## Ringkasan

| Bug ID | Judul bug | Severity | Priority | Status |
| --- | --- | --- | --- | --- |
| BUG-01 | Login berhasil walaupun password salah atau username tidak terdaftar | Critical | High | OPEN |
| BUG-02 | Field Age menerima teks non-angka dan data tetap tersimpan | Major | High | OPEN |
| BUG-03 | Field Age menerima nilai desimal dan nilai di luar batas wajar | Medium | Medium | OPEN |
| BUG-04 | Pesan error tidak sesuai saat Age diisi 0 | Minor | Low | OPEN |
| BUG-05 | Username menghapus karakter dan terpotong 10 karakter tanpa pemberitahuan | Minor | Medium | OPEN |
| BUG-06 | Typo judul form login: "Sing In" | Minor | Low | OPEN |

Environment semua bug: Production/demo (https://belajar-bareng.onrender.com/). Platform: Web desktop, browser berbasis Chromium.

## BUG-01: Login berhasil walaupun password salah atau username tidak terdaftar

| Field | Detail |
| --- | --- |
| Environment | Production/demo |
| Platform | Web |
| Priority | High |
| Severity | Critical |
| Step to reproduce | 1) Buka https://belajar-bareng.onrender.com/<br>2) Isi Username "belajarbareng" dan Password "salah123"<br>3) Klik Sign in |
| Test data | belajarbareng / salah123; userpalsu / password sesuai hint; admin / admin |
| Expected result | Login ditolak, muncul pesan error, dan pengguna tetap di halaman login |
| Actual result | Login berhasil dan diarahkan ke halaman List Users untuk ketiga kombinasi kredensial di atas |
| Impact | Siapa pun bisa masuk tanpa kredensial yang benar lalu melihat, menambah, mengubah, dan menghapus data user. Fitur login tidak memberi perlindungan sama sekali |
| Attachment | Halaman List Users langsung terbuka setelah Sign in dengan kredensial salah (dapat direproduksi dengan langkah di atas) |
| Assignee | Tim Developer Backend |
| Status | OPEN |
| Test case terkait | TC-LGN-02, TC-LGN-03, TC-LGN-04 |

## BUG-02: Field Age menerima teks non-angka dan data tetap tersimpan

| Field | Detail |
| --- | --- |
| Environment | Production/demo |
| Platform | Web |
| Priority | High |
| Severity | Major |
| Step to reproduce | 1) Login lalu buka halaman Add Users<br>2) Isi Username "tesalfa" dan Age "dua puluh"<br>3) Klik Submit |
| Test data | Username: tesalfa, Age: dua puluh |
| Expected result | Data ditolak dan muncul pesan bahwa Age harus berupa angka |
| Actual result | Muncul pesan "User successfully added, Hi tesalfa!" dan di halaman List Users tampil user tesalfa dengan Age "dua puluh" |
| Impact | Data umur yang tidak valid tersimpan di database dan bisa menimbulkan error pada fitur lain yang mengolah data umur |
| Attachment | Data user tesalfa di halaman List Users, ID 6b212db69113c7651bf82658 |
| Assignee | Tim Developer Frontend dan Backend |
| Status | OPEN |
| Test case terkait | TC-ADD-05 |

## BUG-03: Field Age menerima nilai desimal dan nilai di luar batas wajar

| Field | Detail |
| --- | --- |
| Environment | Production/demo |
| Platform | Web |
| Priority | Medium |
| Severity | Medium |
| Step to reproduce | 1) Login lalu buka halaman Add Users<br>2) Isi Username "tesdesimal" dan Age "20.5", klik Submit<br>3) Isi Username "testua" dan Age "150", klik Submit |
| Test data | tesdesimal / 20.5; testua / 150 |
| Expected result | Data ditolak karena Age harus bilangan bulat dalam rentang wajar (asumsi 1 sampai 120, perlu dikonfirmasi ke requirement) |
| Actual result | Kedua data berhasil disimpan dengan Age 20.5 dan Age 150 |
| Impact | Data umur tidak realistis masuk ke sistem |
| Attachment | Data user tesdesimal (ID 6b212de29113c7651bf82659) dan testua (ID 6b212def9113c7651bf8265a) di halaman List Users |
| Assignee | Tim Developer Frontend dan Backend |
| Status | OPEN |
| Test case terkait | TC-ADD-08, TC-ADD-09 |

## BUG-04: Pesan error tidak sesuai saat Age diisi 0

| Field | Detail |
| --- | --- |
| Environment | Production/demo |
| Platform | Web |
| Priority | Low |
| Severity | Minor |
| Step to reproduce | 1) Login lalu buka halaman Add Users<br>2) Isi Username "tesnol" dan Age "0"<br>3) Klik Submit, lalu klik Submit sekali lagi |
| Test data | Username: tesnol, Age: 0 |
| Expected result | Data ditolak dengan pesan yang sesuai, misalnya Age harus lebih dari 0 |
| Actual result | Data ditolak, tetapi pesan yang muncul "Age cannot be negative." padahal 0 bukan bilangan negatif. Pada klik pertama tidak muncul pesan apa pun |
| Attachment | Pesan "Age cannot be negative." muncul di bagian bawah halaman Add Users |
| Assignee | Tim Developer Frontend |
| Status | OPEN |
| Test case terkait | TC-ADD-07 |

## BUG-05: Username menghapus karakter dan terpotong 10 karakter tanpa pemberitahuan

| Field | Detail |
| --- | --- |
| Environment | Production/demo |
| Platform | Web |
| Priority | Medium |
| Severity | Minor |
| Step to reproduce | 1) Login lalu buka halaman Add Users<br>2) Isi Username "tester_tc01" dan Age "25"<br>3) Klik Submit<br>4) Ketik Username "abcdefghijklmnop" |
| Test data | tester_tc01 / 25; abcdefghijklmnop |
| Expected result | Username tersimpan sesuai input, atau ditolak dengan pesan aturan karakter dan panjang maksimal yang jelas |
| Actual result | Angka, underscore, dan spasi terhapus otomatis sehingga tersimpan sebagai "testertc" dengan pesan "Hi testertc!". Input 16 karakter terpotong menjadi "abcdefghij". Tidak ada pesan apa pun, padahal di daftar sudah ada user lain yang memakai underscore dan angka (joshua_vincent, dirfasa1797306407858) |
| Impact | Pengguna tidak tahu bahwa username yang tersimpan berbeda dari yang diketik |
| Attachment | Data user testertc di halaman List Users, ID 6b212d609113c7651bf82657 |
| Assignee | Tim Developer Frontend |
| Status | OPEN |
| Test case terkait | TC-ADD-11, TC-ADD-12 |

## BUG-06: Typo judul form login "Sing In"

| Field | Detail |
| --- | --- |
| Environment | Production/demo |
| Platform | Web |
| Priority | Low |
| Severity | Minor |
| Step to reproduce | 1) Buka https://belajar-bareng.onrender.com/<br>2) Perhatikan judul form login |
| Expected result | Judul form tertulis "Sign In" |
| Actual result | Judul form tertulis "Sing In" |
| Attachment | Judul "Sing In" di halaman login |
| Assignee | Tim Developer Frontend |
| Status | OPEN |
| Test case terkait | TC-LGN-11 |
