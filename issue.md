# Issue: Setup Project Baru (ElysiaJS + Drizzle + MySQL + Bun)

## 📌 Deskripsi Tugas
Membuat struktur dan konfigurasi awal project backend baru menggunakan **Bun** sebagai runtime, **ElysiaJS** sebagai web framework, **Drizzle ORM** sebagai ORM, dan **MySQL** sebagai database relational.

Dokumen ini dirancang secara *high-level* sebagai panduan bagi programmer atau AI agent untuk melakukan implementasi.

---

## 🛠 Tech Stack
- **Runtime:** Bun
- **Framework:** ElysiaJS (`elysia`)
- **ORM:** Drizzle ORM (`drizzle-orm`, `mysql2`)
- **Database:** MySQL
- **Migration Tool:** Drizzle Kit (`drizzle-kit`)

---

## 📋 Langkah-Langkah Implementasi (High-Level)

### 1. Inisialisasi Project
- Inisialisasi project Bun baru di folder root (`bun init`).
- Pastikan konfigurasi `package.json` bersih dan siap.

### 2. Install Dependencies
Install paket-paket yang dibutuhkan:
- **Dependencies Utama:**
  - `elysia`
  - `drizzle-orm`
  - `mysql2`
  - `dotenv` (opsional, jika butuh load env manual)
- **Dev Dependencies:**
  - `drizzle-kit`
  - `bun-types`

### 3. Konfigurasi Environment & Database (`.env` & `drizzle.config.ts`)
- Buat file `.env` untuk menyimpan konfigurasi koneksi database MySQL (`DATABASE_URL`).
- Buat file `drizzle.config.ts` untuk konfigurasi Drizzle Kit (schema path, output migration, driver `mysql2`, credentials dari env).

### 4. Struktur Folder Project
Buat struktur folder standar yang bersih, contoh:
```text
├── src/
│   ├── db/
│   │   └── index.ts        # Koneksi instance Drizzle ke MySQL
│   ├── schema/
│   │   └── user.ts         # Contoh definisi tabel Drizzle (misal: users)
│   └── index.ts            # Entry point server ElysiaJS
├── .env
├── drizzle.config.ts
└── package.json
```

### 5. Implementasi Kode Dasar
- **`src/db/index.ts`**: Inisialisasi koneksi `mysql2` dan bungkus dengan `drizzle()`.
- **`src/schema/user.ts`**: Buat contoh skema tabel sederhana (misal: `users` dengan field `id`, `name`, `email`).
- **`src/index.ts`**: Buat server ElysiaJS dasar dengan minimal satu endpoint health check (`GET /`) dan contoh endpoint CRUD sederhana yang berinteraksi dengan database menggunakan Drizzle.

### 6. Setup Script Migration di `package.json`
Tambahkan script untuk migrasi database:
- `db:generate`: `drizzle-kit generate`
- `db:migrate`: Script untuk menjalankan migrasi Drizzle ke MySQL
- `dev`: `bun --watch src/index.ts`

### 7. Verifikasi & Testing
- Jalankan migrasi database.
- Jalankan server development (`bun run dev`).
- Uji endpoint menggunakan `curl` atau browser untuk memastikan ElysiaJS dan koneksi database berjalan lancar.
