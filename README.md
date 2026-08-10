# Belajar Vibe Coding - Backend API

Aplikasi backend modern berkinerja tinggi yang dibangun menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**. Proyek ini menerapkan praktik terbaik arsitektur backend, manajemen sesi aman dengan token, hashing password menggunakan Bcrypt, validasi input ketat dengan TypeBox, serta pengujian terintegrasi (*integration & unit testing*).

---

## 🚀 Technology Stack & Libraries

- **Runtime:** [Bun](https://bun.com) (v1.3.14+) - Fast all-in-one JavaScript/TypeScript runtime.
- **Framework Web:** [ElysiaJS](https://elysiajs.com) - Fast and ergonomic TypeScript web framework for Bun (dengan validasi TypeBox).
- **ORM:** [Drizzle ORM](https://orm.drizzle.team) - Lightweight and type-safe TypeScript ORM.
- **Database Driver:** `mysql2` - MySQL database driver.
- **Keamanan & Enkripsi:** `bcrypt` - Hashing password aman.
- **Environment:** `dotenv` - Manajemen variabel lingkungan.
- **Migration/Tooling:** `drizzle-kit` - Migrasi dan push schema database.
- **Testing:** `bun test` - Built-in test runner dari Bun.

---

## 📂 Arsitektur & Struktur Folder

Struktur direktori proyek dirancang bersih dan modular:

```text
belajar-vibe-coding/
├── src/
│   ├── db/
│   │   └── index.ts          # Konfigurasi koneksi Drizzle ORM & MySQL
│   ├── routes/
│   │   └── users-route.ts    # Routing API endpoints menggunakan Elysia & TypeBox
│   ├── schema/
│   │   ├── session.ts        # Skema tabel database `sessions` (Drizzle)
│   │   └── user.ts           # Skema tabel database `users` (Drizzle)
│   ├── services/
│   │   └── users-service.ts  # Business logic & operasi database (register, login, logout, etc.)
│   └── index.ts              # Entry point aplikasi & inisialisasi server Elysia
├── tests/
│   └── api.test.ts           # Integration & Unit test suite untuk seluruh API
├── .env                      # Variabel lingkungan (DATABASE_URL, PORT)
├── drizzle.config.ts         # Konfigurasi Drizzle Kit
├── package.json              # Konfigurasi dependensi dan script npm/bun
└── tsconfig.json             # Konfigurasi TypeScript
```

### Konvensi Penamaan File & Modul:
- **`*.ts`**: File TypeScript standar.
- **`*-route.ts`**: Menangani routing HTTP dan validasi payload request menggunakan Elysia.
- **`*-service.ts`**: Menangani logika bisnis (*business logic*) dan interaksi langsung dengan database melalui Drizzle ORM.
- **`*.schema.ts` / file di `schema/`**: Definisi struktur tabel database relasional menggunakan Drizzle ORM.
- **`*.test.ts`**: File pengujian unit / integrasi yang dijalankan dengan `bun test`.

---

## 🗄️ Schema Database

Aplikasi menggunakan dua tabel utama di MySQL dengan relasi Foreign Key (Cascade Delete):

### 1. Tabel `users`
Menyimpan informasi pengguna aplikasi.
- `id`: `bigint` (Primary Key, Unsigned, Auto Increment)
- `name`: `varchar(255)` (Not Null)
- `email`: `varchar(255)` (Not Null, Unique)
- `password`: `varchar(255)` (Not Null - Hash bcrypt)
- `created_at`: `timestamp` (Default Current Timestamp)

### 2. Tabel `sessions`
Menyimpan token sesi aktif pengguna yang terautentikasi.
- `id`: `serial` (Primary Key)
- `user_id`: `bigint` (Foreign Key -> `users.id`, On Delete Cascade)
- `token`: `varchar(255)` (Not Null, Unique)
- `expires_at`: `timestamp` (Not Null - Waktu kedaluwarsa sesi)
- `created_at`: `timestamp` (Default Current Timestamp)

---

## 🔌 Daftar API yang Tersedia

| Method | Endpoint | Deskripsi | Autentikasi |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Health check & welcome message | Publik |
| `GET` | `/users` | Mengambil daftar seluruh user (tanpa password) | Publik |
| `POST` | `/api/users` | Registrasi user baru | Publik |
| `POST` | `/api/users/login` | Login user (mengembalikan token sesi) | Publik |
| `GET` | `/api/users/current` | Mengambil profil user yang sedang login | Bearer Token |
| `DELETE` | `/api/users/logout` | Logout user (menghapus sesi) | Bearer Token |

---

## ⚙️ Cara Setup Project

1. **Clone Repository:**
   ```bash
   git clone https://github.com/subaaaiii/belajar-vibe-coding.git
   cd belajar-vibe-coding
   ```

2. **Install Dependencies:**
   ```bash
   bun install
   ```

3. **Setup Environment Variables:**
   Buat file `.env` di root folder project, lalu sesuaikan koneksi database Anda:
   ```env
   DATABASE_URL=mysql://root:@localhost:3306/belajar_vibe_db
   PORT=3000
   ```

4. **Push Database Schema ke MySQL:**
   ```bash
   bun run db:push
   ```

---

## ▶️ Cara Run Aplikasi

- **Development Mode (dengan Hot Reload):**
  ```bash
  bun run dev
  ```

- **Production Mode:**
  ```bash
  bun run src/index.ts
  ```

Server akan berjalan di `http://localhost:3000`.

---

## 🧪 Cara Test Aplikasi

Proyek ini dilengkapi dengan unit & integration test suite di folder `tests/` yang menggunakan runner `bun test`. Setiap skenario test otomatis membersihkan data (*cleanup*) sebelum pengujian dijalankan.

Jalankan seluruh pengujian dengan perintah:
```bash
bun test
```
