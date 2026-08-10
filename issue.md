# Issue: Implementasi Swagger API Documentation

## 📋 Latar Belakang & Tujuan
Agar pengguna, frontend developer, atau pihak ketiga lebih mudah memahami, mencoba, dan menggunakan seluruh endpoint API yang tersedia pada aplikasi ini, diperlukan dokumentasi API interaktif menggunakan **Swagger UI**.

---

## 🛠️ Tech Stack & Dependencies yang Digunakan
- **Framework:** ElysiaJS
- **Plugin Dokumentasi:** `@elysiajs/swagger` (Plugin resmi Elysia untuk integrasi Swagger / OpenAPI)
- **Runtime:** Bun

---

## 🗺️ Tahapan Implementasi (Panduan Detail untuk Junior Programmer / AI Model)

Ikuti langkah-langkah di bawah ini secara berurutan untuk mengimplementasikan fitur Swagger di project:

### Langkah 1: Install Package `@elysiajs/swagger`
1. Buka terminal di root direktori project.
2. Jalankan perintah berikut menggunakan Bun untuk menginstal plugin `@elysiajs/swagger`:
   ```bash
   bun add @elysiajs/swagger
   ```

### Langkah 2: Integrasikan Plugin Swagger ke Instance Elysia
1. Buka file entry point aplikasi, yaitu `src/index.ts`.
2. Import fungsi `swagger` dari package `@elysiajs/swagger`:
   ```ts
   import { swagger } from '@elysiajs/swagger';
   ```
3. Tambahkan `.use(swagger())` pada instance Elysia `app`:
   ```ts
   const app = new Elysia()
     .use(swagger())
     .use(usersRoute)
     .get('/', () => ({ message: 'Hello ElysiaJS & Drizzle with MySQL!' }))
     // ... endpoint lainnya
   ```

### Langkah 3: Kustomisasi Konfigurasi Swagger (Opsional / Direkomendasikan)
Agar dokumentasi terlihat profesional dan informatif, berikan opsi konfigurasi pada pemanggilan `swagger()`:
```ts
.use(
  swagger({
    documentation: {
      info: {
        title: 'Belajar Vibe Coding API Documentation',
        version: '1.0.0',
        description: 'Dokumentasi API lengkap untuk autentikasi user, manajemen sesi, dan operasi backend dengan ElysiaJS dan Drizzle ORM.',
      },
      tags: [
        { name: 'Users', description: 'Endpoint manajemen dan autentikasi pengguna' },
      ],
    },
  })
)
```

### Langkah 4: Verifikasi & Uji Coba Manual
1. Jalankan server dalam mode development:
   ```bash
   bun run dev
   ```
2. Buka browser dan akses URL:
   `http://localhost:3000/swagger` (atau path default yang disediakan oleh plugin).
3. Pastikan halaman Swagger UI terbuka dengan baik, menampilkan seluruh endpoint (`GET /`, `GET /users`, `POST /api/users`, `POST /api/users/login`, `GET /api/users/current`, `DELETE /api/users/logout`), serta dapat digunakan untuk mencoba request.

### Langkah 5: Jalankan Unit Test
1. Pastikan penambahan plugin Swagger tidak memengaruhi atau merusak test suite yang sudah ada.
2. Jalankan perintah test:
   ```bash
   bun test
   ```
3. Pastikan seluruh test (`10 passed`) berhasil tanpa error.
