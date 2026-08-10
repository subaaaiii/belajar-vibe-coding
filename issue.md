# Issue: Implement Comprehensive Unit Tests for All APIs

## 📋 Latar Belakang & Ringkasan Tugas
Dibutuhkan pembuatan unit test/integration test menyeluruh untuk seluruh endpoint API yang tersedia pada aplikasi ini. Skenario pengujian harus mencakup jalur sukses (*success path*) maupun penanganan error (*error handling / validation*).

---

## 📂 Struktur & Aturan Pengujian
- **Direktori Test:** Simpan seluruh file test di dalam folder `tests/` (contoh: `tests/users.test.ts`).
- **Test Runner:** Gunakan framework pengujian bawaan Bun (`bun test`).
- **Konsistensi Data:** Setiap skenario test harus melakukan pembersihan data (*cleanup / delete test data*) terlebih dahulu sebelum pengujian dijalankan agar state database konsisten.

---

## 🎯 Daftar API & Skenario Pengujian

### 1. Root Endpoint (`GET /`)
* **Success Scenario:**
  - Mengakses root endpoint (`GET /`) harus mengembalikan status `200` dan pesan sambutan yang sesuai.

### 2. Get All Users (`GET /users`)
* **Success Scenario:**
  - Mengambil daftar user (`GET /users`) mengembalikan daftar user tanpa mengekspos hash password.
* **Error / Edge Case:**
  - Pastikan kolom password tidak ada di dalam response object setiap user.

### 3. Register User (`POST /api/users`)
* **Success Scenario:**
  - Registrasi user baru dengan data valid (`name`, `email` unik, `password` >= 6 karakter) berhasil dan mengembalikan `{ data: 'OK' }`.
* **Validation & Error Scenarios:**
  - Gagal jika mendaftarkan email yang sudah terdaftar sebelumnya (duplicate email).
  - Gagal jika format email tidak valid (validasi TypeBox / Elysia mengembalikan error 422).
  - Gagal jika panjang password kurang dari batas minimum (6 karakter).
  - Gagal jika field wajib kosong atau melebihi batas `maxLength`.

### 4. Login User (`POST /api/users/login`)
* **Success Scenario:**
  - Login dengan email dan password yang benar mengembalikan token sesi (`{ data: token }`).
* **Error Scenarios:**
  - Gagal jika email tidak terdaftar.
  - Gagal jika password salah.
  - Gagal jika format email tidak valid.

### 5. Get Current User (`GET /api/users/current`)
* **Success Scenario:**
  - Mengirim header `Authorization: Bearer <token>` yang valid mengembalikan profil user yang sedang login.
* **Error Scenarios:**
  - Gagal (Unauthorized / 401) jika header `Authorization` tidak disertakan atau format salah.
  - Gagal (Unauthorized / 401) jika token tidak valid atau sudah kedaluwarsa (`expiresAt`).

### 6. Logout User (`DELETE /api/users/logout`)
* **Success Scenario:**
  - Mengirim header `Authorization: Bearer <token>` yang valid berhasil menghapus sesi dari database dan mengembalikan `{ data: 'OK' }`.
* **Error Scenarios:**
  - Gagal (Unauthorized / 401) jika token tidak disertakan, salah, atau sudah dihapus.

---

## 🛠️ Panduan Implementasi untuk Junior Programmer / AI Model
1. Buat folder `tests/` di root project jika belum ada.
2. Buat file test (misal `tests/api.test.ts`).
3. Manfaatkan Elysia `app.handle(new Request(...))` atau mock/koneksi database uji coba.
4. Pastikan sebelum menjalankan setiap test block (`beforeEach` atau setup awal), data test di database dibersihkan (cleanup users & sessions).
5. Jalankan test menggunakan perintah `bun test`.
