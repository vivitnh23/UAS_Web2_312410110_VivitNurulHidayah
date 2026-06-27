# 📚 E-Library — Sistem Informasi Rental Buku & Komik Digital

**UAS Pemrograman Web 2**
**Nama:** Vivit Nurul Hidayah
**NIM:** 312410110

## Deskripsi Proyek

E-Library adalah sistem informasi berbasis web untuk mengelola data buku, kategori, penulis/penerbit, anggota, dan transaksi peminjaman. Aplikasi ini dibangun dengan **Decoupled Architecture**, memisahkan backend (REST API) dan frontend (SPA) secara penuh.

## Tech Stack

- **Backend:** PHP CodeIgniter 4 (RESTful API, Resource Controller)
- **Frontend:** Vue 3 (CDN) + Vue Router 4 (SPA)
- **UI:** TailwindCSS (CDN)
- **HTTP Client:** Axios (Request & Response Interceptors)
- **Database:** MySQL / MariaDB

## Struktur Folder

```
UAS_Web2_312410110_VivitNurulHidayah/
├── backend-api/     # CodeIgniter 4 REST API
├── frontend-spa/    # Vue 3 SPA + TailwindCSS
└── database.sql     # Skema database + data awal
```

## Fitur

### Backend (Bobot 35%)
- 6 tabel berelasi: `users`, `kategori`, `penulis`, `buku`, `anggota`, `peminjaman`
- RESTful Resource Controller: CRUD lengkap (GET, POST, PUT, DELETE)
- Server-Side Security: `AuthFilter` melindungi endpoint POST/PUT/DELETE dengan Bearer Token
- CORS Filter global di `Config/Filters.php`

### Frontend (Bobot 45%)
- Modul Login (Axios POST) → simpan `isLoggedIn` & `token` ke localStorage
- Tombol Logout dinamis → hapus session
- Komponen modular berbasis SPA (Home, Login, Dashboard, Buku, Kategori, Penulis, Anggota, Peminjaman)
- Vue Router — navigasi tanpa reload
- Navigation Guard (`router.beforeEach`) — redirect ke login jika belum auth
- Axios Request Interceptor — auto inject token
- Axios Response Interceptor — tangani 401, alert sesi habis, redirect ke login
- UI 100% TailwindCSS (form, tabel, modal, sidebar)

## Hak Akses

| Role | Akses |
|------|-------|
| Public (tanpa login) | Halaman Beranda — ringkasan data |
| Administrator (login) | Dashboard, CRUD semua data, logout |

## Screenshot

### 1. Skema Relasi Tabel Database (phpMyAdmin Designer)
![Skema Database](screenshots/skema-database.png)

### 2. Uji Coba API Gagal — Error 401 (Postman)
![Error 401](screenshots/error-401.png)

### 3. Halaman Login
![Login](screenshots/login.png)

### 4. Dashboard Admin
![Dashboard](screenshots/dashboard.png)

### 5. Modal Tambah/Edit Data
![Modal](screenshots/modal.png)

### 6. Tabel Data (TailwindCSS)
![Tabel Data](screenshots/tabel-data.png)

## Instalasi & Menjalankan Proyek Secara Lokal

### Backend (backend-api)

1. Masuk ke folder `backend-api/`
2. Install dependency:
   ```bash
   composer install
   ```
3. Copy file `env` menjadi `.env`, lalu sesuaikan konfigurasi database:
   ```
   database.default.hostname = localhost
   database.default.database = elibrary
   database.default.username = root
   database.default.password =
   ```
4. Import `database.sql` ke MySQL/phpMyAdmin (buat database `elibrary` dulu)
5. Jalankan server:
   ```bash
   php spark serve
   ```
   Backend berjalan di `http://localhost:8080`

### Frontend (frontend-spa)

1. Masuk ke folder `frontend-spa/`
2. Jalankan dengan Live Server (VS Code extension) atau:
   ```bash
   php -S localhost:5500
   ```
3. Buka `http://localhost:5500` di browser

### Login Default

```
Username: admin
Password: admin123
```

## Demo & Presentasi

- **Link Demo:** [isi link demo jika ada hosting, atau "Local (lihat instalasi)"]
- **Link Video Presentasi:** [isi link YouTube]

## API Endpoints

| Method | Endpoint | Auth | Keterangan |
|--------|----------|------|------------|
| POST | `/api/login` | - | Login, dapatkan token |
| GET | `/api/buku` | - | List semua buku |
| GET | `/api/buku/{id}` | - | Detail buku |
| POST | `/api/buku` | ✅ Bearer Token | Tambah buku |
| PUT | `/api/buku/{id}` | ✅ Bearer Token | Update buku |
| DELETE | `/api/buku/{id}` | ✅ Bearer Token | Hapus buku |
| GET/POST/PUT/DELETE | `/api/kategori[/{id}]` | sama seperti di atas | CRUD kategori |
| GET/POST/PUT/DELETE | `/api/penulis[/{id}]` | sama seperti di atas | CRUD penulis/penerbit |
| GET/POST/PUT/DELETE | `/api/anggota[/{id}]` | sama seperti di atas | CRUD anggota |
| GET/POST/PUT/DELETE | `/api/peminjaman[/{id}]` | sama seperti di atas | CRUD peminjaman |
