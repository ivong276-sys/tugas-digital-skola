// Homework Sesi 7 - API Automation (Mocha + Chai)
// Nama : Vontya Putri Aulia
// API  : https://belajar-bareng.onrender.com (dokumentasi: /documentation)
//
// Urutan test:
// 1. POST /api/login       -> token dari response disimpan ke variabel `token`
// 2. GET  /api/users       -> memakai token di header Authorization
// 3. POST /api/add-user    -> positive case (data valid + token)
// 4. POST /api/add-user    -> negative case (tanpa token, harus ditolak)
// Setiap request punya 2 assert: status code dan response body.

const { expect } = require("chai");

const BASE_URL = process.env.BASE_URL || "https://belajar-bareng.onrender.com";

// Variabel untuk menyimpan token dari request Login
let token = "";

// Username acak (huruf saja, maksimal 10 karakter) supaya tidak bentrok dengan data lain
const hurufAcak = Math.random().toString(36).replace(/[^a-z]/g, "").slice(0, 4).padEnd(4, "x");
const userBaru = { username: "Vontya" + hurufAcak, age: 25 };

describe("API Automation - Belajar Bareng", function () {
  // Server gratis di Render bisa lambat saat baru "bangun"
  this.timeout(60000);

  it("POST Login - berhasil login dan menyimpan token", async function () {
    const response = await fetch(`${BASE_URL}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "belajarbareng", password: "belajarbareng" }),
    });
    const body = await response.json();

    // Assert 1: status code
    expect(response.status).to.equal(200);
    // Assert 2: response body berisi token
    expect(body).to.have.property("token").that.is.a("string").and.is.not.empty;

    // Simpan token untuk request selanjutnya
    token = body.token;
  });

  it("GET Users - menampilkan daftar user dengan token", async function () {
    const response = await fetch(`${BASE_URL}/api/users`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    });
    const body = await response.json();

    // Assert 1: status code
    expect(response.status).to.equal(200);
    // Assert 2: response body berisi daftar users
    expect(body.users).to.be.an("array").that.is.not.empty;
    expect(body.users[0]).to.have.property("username");
  });

  it("POST Add User (positive) - berhasil menambah user dengan data valid", async function () {
    const response = await fetch(`${BASE_URL}/api/add-user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(userBaru),
    });
    const body = await response.json();

    // Assert 1: status code
    expect(response.status).to.equal(201);
    // Assert 2: response body berisi data user baru dan pesan sukses
    expect(body.username).to.equal(userBaru.username);
    expect(body.message).to.include("User successfully added");
  });

  it("POST Add User (negative) - ditolak jika tanpa token", async function () {
    const response = await fetch(`${BASE_URL}/api/add-user`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userBaru),
    });
    const body = await response.json();

    // Assert 1: status code
    expect(response.status).to.equal(401);
    // Assert 2: response body berisi pesan error
    expect(body.message).to.equal("Token required!");
  });
});
