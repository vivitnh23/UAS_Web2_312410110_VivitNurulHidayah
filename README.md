# 📚 E-Library — Sistem Informasi Rental Buku & Komik Digital

> **UAS Pemrograman Web 2** | Universitas Pelita Bangsa

| | |
|---|---|
| **Nama** | Vivit Nurul Hidayah |
| **NIM** | 312410110 |
| **Kelas** | TI.24.A1 |
| **GitHub** | [UAS_Web2_312410110_VivitNurulHidayah](https://github.com/vivitnh23/UAS_Web2_312410110_VivitNurulHidayah) |

---

## 📖 Deskripsi Proyek

**E-Library** adalah sistem informasi berbasis web untuk mengelola data buku, kategori, penulis/penerbit, anggota, dan transaksi peminjaman buku secara digital.

Aplikasi ini dibangun menggunakan **Decoupled Architecture** (arsitektur terpisah) yang memisahkan secara penuh antara:
- **Backend** → REST API Server menggunakan PHP CodeIgniter 4
- **Frontend** → Single Page Application (SPA) menggunakan Vue 3 via CDN

---

## 🛠️ Tech Stack

| Layer | Teknologi |
|---|---|
| Backend | PHP CodeIgniter 4 (RESTful API, Resource Controller) |
| Frontend | Vue 3 (CDN) + Vue Router 4 (SPA) |
| UI Framework | TailwindCSS via CDN |
| HTTP Client | Axios (Request & Response Interceptors) |
| Database | MySQL / MariaDB |

---

## 📁 Struktur Folder

```
UAS_Web2_312410110_VivitNurulHidayah/
├── backend-api/                    # CodeIgniter 4 REST API
│   ├── app/
│   │   ├── Config/
│   │   │   ├── Filters.php         # CORS Filter + Auth Filter
│   │   │   └── Routes.php          # API Routes
│   │   ├── Controllers/
│   │   │   └── Api/
│   │   │       ├── Auth.php        # Login endpoint
│   │   │       ├── Buku.php        # CRUD Buku
│   │   │       ├── Kategori.php    # CRUD Kategori
│   │   │       ├── Penulis.php     # CRUD Penulis
│   │   │       ├── Anggota.php     # CRUD Anggota
│   │   │       ├── Peminjaman.php  # CRUD Peminjaman
│   │   │       └── Upload.php      # Upload cover buku
│   │   ├── Filters/
│   │   │   ├── AuthFilter.php      # Bearer Token validation
│   │   │   └── CorsFilter.php      # CORS headers
│   │   └── Models/
│   │       ├── UserModel.php
│   │       ├── BukuModel.php
│   │       ├── KategoriModel.php
│   │       ├── PenulisModel.php
│   │       ├── AnggotaModel.php
│   │       └── PeminjamanModel.php
│   └── database.sql                # Skema + data awal
│
└── frontend-spa/                   # Vue 3 SPA
    ├── index.html
    └── js/
        ├── axios.js                # Axios instance + interceptors
        ├── router.js               # Vue Router + Navigation Guard
        ├── app.js                  # Vue app entry point
        └── views/
            ├── Home.js             # Landing page (public)
            ├── Login.js            # Halaman login admin
            ├── Dashboard.js        # Layout dashboard + sidebar
            ├── Buku.js             # CRUD Data Buku + upload cover
            ├── Kategori.js         # CRUD Kategori
            ├── Penulis.js          # CRUD Penulis/Penerbit
            ├── Anggota.js          # CRUD Anggota
            └── Peminjaman.js       # CRUD Peminjaman
```

---

## ✅ Fitur Aplikasi

### 🔧 Backend — Arsitektur Database & API (Bobot 35%)
- **6 tabel berelasi**: `users`, `kategori`, `penulis`, `buku`, `anggota`, `peminjaman`
- **RESTful Endpoints** lengkap: `GET`, `POST`, `PUT`, `DELETE` via Resource Controller CI4
- **Server-Side Security**: `AuthFilter` memproteksi endpoint `POST`, `PUT`, `DELETE` dengan Bearer Token
- **CORS Filter** global di `Config/Filters.php` agar API bisa diakses dari frontend
- **Upload gambar** cover buku via `POST /api/upload/cover`

### 🎨 Frontend — Vue SPA & TailwindCSS (Bobot 45%)
- **Modul Login**: Axios POST ke `/api/login`, simpan `isLoggedIn` & `token` ke localStorage
- **Logout** dinamis: hapus seluruh sesi dari localStorage
- **Komponen modular** berbasis SPA: Home, Login, Dashboard, Buku, Kategori, Penulis, Anggota, Peminjaman
- **Vue Router** navigasi tanpa reload (No Hard-Reload)
- **Navigation Guard** (`router.beforeEach`): redirect ke login jika belum autentikasi
- **Axios Request Interceptor**: auto inject Bearer Token di setiap request
- **Axios Response Interceptor**: tangkap error 401, alert sesi habis, redirect ke login
- **UI Modern**: TailwindCSS — tema Navy & Gold dengan efek Glassmorphism

### 👤 Hak Akses Pengguna

| Role | Akses |
|---|---|
| 🌐 Public (tanpa login) | Halaman Beranda — koleksi buku, statistik, filter kategori |
| 🔐 Administrator (login) | Dashboard CRUD semua data master + upload cover buku |

---

## 📸 Screenshot

### 1. Skema Relasi Tabel Database (phpMyAdmin Designer)
<img width="1170" height="555" alt="Screenshot 2026-06-13 133041" src="https://github.com/user-attachments/assets/fb6f6827-83ef-4196-adf1-c2b597d5a00b" />


### 2. Uji Coba API Gagal — Error 401 Unauthorized (Postman)
<img width="1022" height="294" alt="WhatsApp Image 2026-06-13 at 09 01 33" src="https://github.com/user-attachments/assets/aa9613c8-2482-4236-b525-3720dce8905d" />


### 3. Halaman Login
<img width="1365" height="676" alt="Screenshot 2026-06-19 154108" src="https://github.com/user-attachments/assets/1bfb7182-a5ea-462b-9220-4117cc5b73eb" />


### 4. Dashboard Admin — Data Buku
<img width="1365" height="674" alt="Screenshot 2026-06-19 154157" src="https://github.com/user-attachments/assets/bea3c71b-cefd-4139-aa9c-22debd9c958c" />


### 5. Modal Tambah / Edit Data
<img width="1365" height="677" alt="Screenshot 2026-06-19 154248" src="https://github.com/user-attachments/assets/22d9e502-b082-41f7-9052-f5282e60c7a4" />


### 6. Tabel Data TailwindCSS
<img width="1365" height="678" alt="Screenshot 2026-06-19 153817" src="https://github.com/user-attachments/assets/5a1c6714-3d24-4778-933f-6af622b39b8a" />


---

## 🚀 Cara Menjalankan Proyek

### Prasyarat
- **XAMPP** (PHP 8.1+, MySQL/MariaDB)
- **Composer** (untuk install dependency CI4)
- **Browser** modern (Chrome, Firefox, Edge)

---

### ⚙️ Backend (backend-api)

**1. Clone repo dan masuk ke folder backend:**
```bash
git clone https://github.com/vivitnh23/UAS_Web2_312410110_VivitNurulHidayah.git
cd UAS_Web2_312410110_VivitNurulHidayah/backend-api
```

**2. Install dependency CodeIgniter 4:**
```bash
composer install
```

**3. Copy file environment:**
```bash
cp env .env
```

**4. Edit file `.env`, sesuaikan konfigurasi database:**
```env
database.default.hostname = localhost
database.default.database = elibrary
database.default.username = root
database.default.password =
database.default.DBDriver = MySQLi
```

**5. Import database:**
- Buka phpMyAdmin → buat database baru bernama `elibrary`
- Import file `database.sql` (tab Import → pilih file → klik Go)

**6. Jalankan server:**
```bash
php spark serve
```
> Backend berjalan di `http://localhost:8080`

---

### 🖥️ Frontend (frontend-spa)

**1. Masuk ke folder frontend:**
```bash
cd ../frontend-spa
```

**2. Jalankan dengan Live Server (VS Code) atau:**
```bash
php -S localhost:5500
```

**3. Buka browser:**
```
http://localhost:5500
```

---

### 🔑 Login Default Admin
```
Username : admin
Password : password
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Auth | Keterangan |
|---|---|---|---|
| POST | `/api/login` | ❌ | Login, mendapatkan Bearer Token |

### Upload
| Method | Endpoint | Auth | Keterangan |
|---|---|---|---|
| POST | `/api/upload/cover` | ✅ | Upload gambar cover buku |

### Buku
| Method | Endpoint | Auth | Keterangan |
|---|---|---|---|
| GET | `/api/buku` | ❌ | Ambil semua buku (+ join kategori & penulis) |
| GET | `/api/buku/{id}` | ❌ | Ambil detail buku |
| POST | `/api/buku` | ✅ | Tambah buku baru |
| PUT | `/api/buku/{id}` | ✅ | Update data buku |
| DELETE | `/api/buku/{id}` | ✅ | Hapus buku |

### Kategori, Penulis, Anggota, Peminjaman
> Pola endpoint sama seperti Buku di atas, ganti `/buku` dengan `/kategori`, `/penulis`, `/anggota`, atau `/peminjaman`

---

### Contoh Request Login (Postman)
```
POST http://localhost:8080/api/login
Content-Type: application/json

{
  "username": "admin",
  "password": "password"
}
```

### Contoh Request dengan Token
```
POST http://localhost:8080/api/buku
Authorization: Bearer <token_dari_login>
Content-Type: application/json

{
  "judul": "Laskar Pelangi",
  "kategori_id": 1,
  "penulis_id": 1,
  "stok": 5,
  "status_peminjaman": "tersedia",
  "rating": 4.8
}
```

---

## 🎬 Demo & Presentasi

| | Link |
|---|---|
| 📺 Video Presentasi | [Tonton di YouTube](#) ← https://youtu.be/8SWm_37Dw0M?si=14fkCeFAYNKMnk6N|
| 🌐 Demo Aplikasi | Local | http://localhost/UAS_Web2_Vivit/frontend-spa/index.html#/
| 💻 GitHub Repository | [vivitnh23/UAS_Web2_312410110_VivitNurulHidayah](https://github.com/vivitnh23/UAS_Web2_312410110_VivitNurulHidayah) |

---

<div align="center">
  <p>© 2026 E-Library — UAS Pemrograman Web 2 | Universitas Pelita Bangsa</p>
  <p>Made with ❤️ by Vivit Nurul Hidayah</p>
</div>
