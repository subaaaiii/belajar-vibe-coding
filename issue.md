# Issue: Implement DELETE /api/users/logout (Logout User)

## Deskripsi Tugas
Membuat endpoint API untuk logout user yang sedang login dengan menghapus sesi berdasarkan token autentikasi yang dikirimkan pada header request.

---

## Spesifikasi Teknis

- **Endpoint:** `DELETE /api/users/logout`
- **Headers:**
  - `Authorization: Bearer <token>` (di mana `<token>` disimpan di dalam tabel `sessions` di database).
- **Response Body (Success - 200 OK):**
  ```json
  {
      "data": "OK"
  }
  ```
  *Catatan:* Jika sukses logout, data session dengan token tersebut harus dihapus dari tabel `sessions`.
- **Response Body (Error - 401 Unauthorized):**
  ```json
  {
      "error": "Unauthorized"
  }
  ```

---

## Struktur Folder & File
- `src/routes/`: Berisi routing ElysiaJS (`src/routes/users-route.ts`).
- `src/services/`: Berisi logic bisnis aplikasi (`src/services/users-service.ts`).

---

## Tahapan Implementasi (Panduan untuk Junior Programmer / AI Model)

### Langkah 1: Implementasi Business Logic di Service (`src/services/users-service.ts`)
1. Buat fungsi baru di dalam `src/services/users-service.ts`, contoh: `logoutUser(token: string)`.
2. Di dalam fungsi tersebut:
   - Query tabel `sessions` untuk mencocokkan `token` yang diberikan.
   - Jika session tidak ditemukan, throw error dengan pesan `'Unauthorized'`.
   - Jika session ditemukan, lakukan operasi delete pada tabel `sessions` berdasarkan `token` tersebut.
   - Kembalikan response sukses `{ data: 'OK' }`.

### Langkah 2: Implementasi Routing di ElysiaJS (`src/routes/users-route.ts`)
1. Buka `src/routes/users-route.ts`.
2. Tambahkan route DELETE `/api/users/logout` pada instance Elysia `usersRoute`.
3. Pada handler endpoint:
   - Ambil header `authorization` dari request (menggunakan parameter `{ headers, set }` di Elysia).
   - Validasi keberadaan header `authorization` dan pastikan berformat `Bearer <token>`. Jika tidak valid, set status `401` dan kembalikan `{ error: "Unauthorized" }`.
   - Ekstrak token string dari header.
   - Panggil fungsi service `logoutUser(token)`.
   - Tangkap error (jika service melempar error atau token tidak valid), set status `401`, dan kembalikan `{ error: "Unauthorized" }`.
   - Jika sukses, kembalikan response `{ data: "OK" }` dengan status `200` (default).

### Langkah 3: Verifikasi & Testing
1. Jalankan aplikasi (`bun run dev`).
2. Lakukan uji coba menggunakan `curl` atau Postman:
   - Test tanpa header Authorization -> Harus mengembalikan status 401 dan `{"error": "Unauthorized"}`.
   - Test dengan token salah/tidak terdaftar -> Harus mengembalikan status 401 dan `{"error": "Unauthorized"}`.
   - Test dengan token valid di tabel `sessions` -> Harus menghapus session dari database dan mengembalikan status 200 dengan `{"data": "OK"}`.
