# Test Case: Login dan Add Users

Aplikasi: Belajar Bareng (User Management), https://belajar-bareng.onrender.com/

Disusun dan dieksekusi oleh: Vontya Putri Aulia. Format: Test Driven Document (TDD).

Ringkasan: 26 test case, 16 Pass, 10 Fail. Detail bug ada di Bug Report: https://github.com/ivong276-sys/tugas-digital-skola/blob/tugas/sesi2/Bug_Report.md

## A. Login

| Test Case ID | Tipe | Test Case Title | Priority | Preconditions | Test Steps | Expected Result | Actual Result | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-LGN-01 | Positive | Login dengan username dan password valid | High | Belum login, berada di halaman login | 1) Isi Username "belajarbareng"<br>2) Isi Password sesuai hint<br>3) Klik Sign in | Login berhasil dan diarahkan ke halaman List Users | Login berhasil dan diarahkan ke halaman List Users (/users) | Pass | - |
| TC-LGN-02 | Negative | Login dengan password salah | High | Belum login, berada di halaman login | 1) Isi Username "belajarbareng"<br>2) Isi Password "salah123"<br>3) Klik Sign in | Login ditolak, muncul pesan error, dan tetap di halaman login | Login berhasil dan diarahkan ke halaman List Users | Fail | BUG-01 |
| TC-LGN-03 | Negative | Login dengan username yang tidak terdaftar | High | Belum login, berada di halaman login | 1) Isi Username "userpalsu"<br>2) Isi Password sesuai hint<br>3) Klik Sign in | Login ditolak dan muncul pesan error | Login berhasil dan diarahkan ke halaman List Users | Fail | BUG-01 |
| TC-LGN-04 | Negative | Login dengan kredensial contoh di dokumentasi API (admin / admin) | High | Belum login, berada di halaman login | 1) Isi Username "admin"<br>2) Isi Password "admin"<br>3) Klik Sign in | Login ditolak karena bukan akun uji yang diberikan | Login berhasil dan diarahkan ke halaman List Users | Fail | BUG-01 |
| TC-LGN-05 | Negative | Login dengan Username dan Password kosong | Medium | Belum login, berada di halaman login | 1) Kosongkan Username dan Password<br>2) Klik Sign in | Login ditolak dan muncul validasi pada field Username | Muncul pesan "Please fill in this field." pada field Username | Pass | - |
| TC-LGN-06 | Negative | Login dengan Password kosong | Medium | Belum login, berada di halaman login | 1) Isi Username "belajarbareng"<br>2) Kosongkan Password<br>3) Klik Sign in | Login ditolak dan muncul validasi pada field Password | Muncul pesan "Please fill in this field." pada field Password | Pass | - |
| TC-LGN-07 | Positive | Logout dari aplikasi | Medium | Sudah login | 1) Klik tombol Logout (ikon panah di kiri atas) | Sesi berakhir dan diarahkan ke halaman login | Diarahkan ke halaman login | Pass | - |
| TC-LGN-08 | Negative | Akses halaman List Users tanpa login | High | Sudah logout | 1) Buka https://belajar-bareng.onrender.com/users secara langsung | Diarahkan ke halaman login | Diarahkan ke halaman login | Pass | - |
| TC-LGN-09 | Negative | Akses halaman Add Users tanpa login | High | Sudah logout | 1) Buka https://belajar-bareng.onrender.com/add secara langsung | Diarahkan ke halaman login | Diarahkan ke halaman login | Pass | - |
| TC-LGN-10 | Positive | Tombol Show hint menampilkan akun latihan | Low | Belum login, berada di halaman login | 1) Klik Show hint | Muncul informasi username dan password latihan, tombol berubah menjadi Hide hint | Sesuai expected result | Pass | - |
| TC-LGN-11 | Positive | Teks judul form login sudah benar | Low | Belum login, berada di halaman login | 1) Perhatikan judul form login | Judul form tertulis "Sign In" | Judul form tertulis "Sing In" | Fail | BUG-06 |

## B. Add Users

Precondition semua test case: sudah login dan berada di halaman Add Users (https://belajar-bareng.onrender.com/add).

| Test Case ID | Tipe | Test Case Title | Priority | Preconditions | Test Steps | Expected Result | Actual Result | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-ADD-01 | Positive | Tambah user dengan username dan age valid | High | Halaman Add Users | 1) Isi Username "tesvalid"<br>2) Isi Age "30"<br>3) Klik Submit | Muncul pesan sukses dan user tersimpan | Muncul "User successfully added, Hi tesvalid!" dan user tersimpan | Pass | ID data 6b212f9b9113c7651bf8265b |
| TC-ADD-02 | Negative | Submit dengan Username dan Age kosong | Medium | Halaman Add Users | 1) Kosongkan semua field<br>2) Klik Submit | Data tidak tersimpan dan muncul validasi field wajib | Muncul pesan "Please fill in this field." pada Username | Pass | - |
| TC-ADD-03 | Negative | Submit dengan Username kosong | Medium | Halaman Add Users | 1) Kosongkan Username<br>2) Isi Age "25"<br>3) Klik Submit | Data tidak tersimpan dan muncul validasi pada Username | Muncul pesan "Please fill in this field." pada Username | Pass | - |
| TC-ADD-04 | Negative | Submit dengan Age kosong | Medium | Halaman Add Users | 1) Isi Username "testerempat"<br>2) Kosongkan Age<br>3) Klik Submit | Data tidak tersimpan dan muncul validasi pada Age | Muncul pesan "Please fill in this field." pada Age | Pass | Username terpotong menjadi "testerempa" (lihat BUG-05) |
| TC-ADD-05 | Negative | Age berisi huruf | High | Halaman Add Users | 1) Isi Username "tesalfa"<br>2) Isi Age "dua puluh"<br>3) Klik Submit | Data ditolak dan muncul pesan bahwa Age harus berupa angka | Muncul "User successfully added, Hi tesalfa!" dan data tersimpan dengan Age "dua puluh" | Fail | BUG-02, ID data 6b212db69113c7651bf82658 |
| TC-ADD-06 | Negative | Age bernilai negatif | Medium | Halaman Add Users | 1) Isi Username "tesminus"<br>2) Isi Age "-5"<br>3) Klik Submit | Data ditolak dengan pesan Age tidak boleh negatif | Muncul pesan "Age cannot be negative." dan data tidak tersimpan | Pass | - |
| TC-ADD-07 | Edge | Age bernilai 0 (batas bawah) | Medium | Halaman Add Users | 1) Isi Username "tesnol"<br>2) Isi Age "0"<br>3) Klik Submit | Data ditolak dengan pesan yang sesuai, misalnya Age harus lebih dari 0 | Data ditolak, tetapi pesan yang muncul "Age cannot be negative." Pada klik pertama tidak muncul pesan apa pun | Fail | BUG-04 |
| TC-ADD-08 | Edge | Age bernilai desimal | Medium | Halaman Add Users | 1) Isi Username "tesdesimal"<br>2) Isi Age "20.5"<br>3) Klik Submit | Data ditolak karena Age harus bilangan bulat | Muncul "User successfully added, Hi tesdesimal!" dan data tersimpan dengan Age 20.5 | Fail | BUG-03, ID data 6b212de29113c7651bf82659 |
| TC-ADD-09 | Edge | Age di atas batas wajar (150) | Medium | Halaman Add Users | 1) Isi Username "testua"<br>2) Isi Age "150"<br>3) Klik Submit | Data ditolak karena Age di luar rentang wajar (asumsi 1 sampai 120) | Muncul "User successfully added, Hi testua!" dan data tersimpan dengan Age 150 | Fail | BUG-03, ID data 6b212def9113c7651bf8265a. Batas maksimal perlu dikonfirmasi ke requirement |
| TC-ADD-10 | Negative | Username yang sudah terdaftar (duplikat) | Medium | Halaman Add Users, username "testertc" sudah ada | 1) Isi Username "testertc"<br>2) Isi Age "30"<br>3) Klik Submit | Data ditolak dengan pesan username sudah ada | Muncul pesan Username "testertc" already exists! dan data tidak tersimpan | Pass | - |
| TC-ADD-11 | Negative | Username berisi angka dan underscore | Medium | Halaman Add Users | 1) Isi Username "tester_tc01"<br>2) Isi Age "25"<br>3) Klik Submit | Username tersimpan sesuai input, atau ditolak dengan pesan aturan karakter yang jelas | Angka dan underscore terhapus otomatis, tersimpan sebagai "testertc" tanpa pemberitahuan | Fail | BUG-05, ID data 6b212d609113c7651bf82657 |
| TC-ADD-12 | Edge | Username lebih dari 10 karakter | Low | Halaman Add Users | 1) Ketik Username "abcdefghijklmnop" (16 karakter) | Muncul informasi atau validasi batas maksimal karakter | Input terpotong menjadi "abcdefghij" tanpa pemberitahuan | Fail | BUG-05 |
| TC-ADD-13 | Negative | Username berisi tag HTML | High | Halaman Add Users | 1) Ketik Username "&lt;b&gt;tes&lt;/b&gt;" | Karakter khusus ditolak atau di-escape sehingga tidak dijalankan sebagai HTML | Karakter tag terhapus otomatis menjadi "btesb", tidak ada HTML yang dijalankan | Pass | Aman, tetapi tanpa pesan (lihat BUG-05) |
| TC-ADD-14 | Positive | User baru tampil di halaman List Users | Medium | TC-ADD-01 sudah dijalankan | 1) Klik tombol List<br>2) Cari user "tesvalid" | User baru tampil dengan username dan age sesuai input | "tesvalid" dengan Age 30 tampil di urutan terakhir | Pass | - |
| TC-ADD-15 | Positive | Tombol List membuka halaman List Users | Low | Halaman Add Users | 1) Klik tombol List | Diarahkan ke halaman List Users | Diarahkan ke halaman List Users (/users) | Pass | - |
