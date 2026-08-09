# Issue: Implementasi Fitur Registrasi User (ElysiaJS + Drizzle + MySQL + Bcrypt)

## 📌 Deskripsi Tugas
Menambahkan fitur registrasi user baru ke dalam aplikasi backend yang sudah ada. Tugas ini dirancang sebagai panduan langkah demi langkah (*step-by-step*) yang sangat jelas, sehingga dapat diimplementasikan dengan mudah oleh junior programmer atau AI model yang efisien/murah.

---

## 🛠 Tech Stack & Dependencies Tambahan
- **Runtime:** Bun
- **Framework:** ElysiaJS (`elysia`)
- **ORM & DB:** Drizzle ORM (`drizzle-orm`, `mysql2`)
- **Hashing Library:** `bcrypt` (atau `bun` native hashing / `bcryptjs`)

---

## 📋 Spesifikasi Fitur

### 1. Skema Database (`users`)
Update atau buat skema tabel `users` di Drizzle (`src/schema/user.ts`) dengan struktur:
- `id`: Integer, Auto Increment, Primary Key
- `name`: Varchar(255), Not Null
- `email`: Varchar(255), Not Null, Unique
- `password`: Varchar(255), Not Null (hasil hash dari bcrypt)
- `created_at`: Timestamp, Default Current Timestamp (`.defaultNow()`)

### 2. API Endpoint Registrasi
- **Endpoint:** `POST /api/users`
- **Request Body:**
  ```json
  {
      "name": "subairi",
      "email": "subairi689@gmail.com",
      "password": "rahasia"
  }
  ```
- **Response Body (Success):**
  ```json
  {
      "data": "OK"
  }
  ```
- **Response Body (Error - Email sudah terdaftar / validasi gagal):**
  ```json
  {
      "error": "email sudah terdaftar"
  }
  ```

---

## 📁 Struktur Folder Project dalam `src`
```text
src/
├── db/
│   └── index.ts            # Koneksi instance Drizzle ke MySQL
├── schema/
│   └── user.ts             # Definisi tabel users
├── services/
│   └── users-service.ts    # Business logic (hash password, cek duplikasi email, insert db)
├── routes/
│   └── users-route.ts      # ElysiaJS router untuk endpoint /api/users
└── index.ts                # Entry point utama (register routes)
```

---

## 🚀 Tahapan Implementasi (Panduan untuk Junior Programmer / AI)

### Langkah 1: Install Package Hashing Password
Jalankan perintah berikut untuk menginstall library `bcrypt` (atau `bcryptjs` / `Bun` compatible hash):
```bash
bun add bcrypt
bun add -d @types/bcrypt
```

### Langkah 2: Update Skema Database (`src/schema/user.ts`)
Tambahkan field `password` pada tabel `users`:
```ts
import { mysqlTable, serial, varchar, timestamp } from 'drizzle-orm/mysql-core';

export const users = mysqlTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
```

### Langkah 3: Buat Business Logic di Service (`src/services/users-service.ts`)
Buat file `src/services/users-service.ts` untuk menangani logika:
1. Menerima data input (`name`, `email`, `password`).
2. Mengecek apakah `email` sudah terdaftar di database (`db.select().from(users).where(...)`). Jika sudah ada, kembalikan error `"email sudah terdaftar"`.
3. Melakukan hashing pada `password` menggunakan `bcrypt.hash(password, 10)`.
4. Menyimpan user baru ke database (`db.insert(users).values(...)`).
5. Mengembalikan status sukses.

### Langkah 4: Buat Routing di Routes (`src/routes/users-route.ts`)
Buat file `src/routes/users-route.ts` menggunakan ElysiaJS:
1. Definisikan endpoint `POST /api/users`.
2. Validasi input request body (`name`, `email`, `password`).
3. Panggil fungsi dari `users-service.ts`.
4. Format response sukses `{ "data": "OK" }` atau response error `{ "error": "..." }`.

### Langkah 5: Daftarkan Route ke Entry Point (`src/index.ts`)
Import dan gunakan `usersRoute` di `src/index.ts`:
```ts
import { Elysia } from 'elysia';
import { usersRoute } from './routes/users-route';

const app = new Elysia()
  .use(usersRoute)
  .get('/', () => ({ message: 'API Running' }));

app.listen(3000);
console.log(`🦊 Server running at http://localhost:3000`);
```

### Langkah 6: Verifikasi & Testing
1. Jalankan migrasi / push database (`bun run db:push` atau `bun run db:migrate`).
2. Jalankan server development (`bun run dev`).
3. Uji endpoint menggunakan `curl` atau Postman:
   ```bash
   curl -X POST http://localhost:3000/api/users \
     -H "Content-Type: application/json" \
     -d '{"name": "subairi", "email": "subairi689@gmail.com", "password": "rahasia"}'
   ```
