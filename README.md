# 🥐 SWEETTABLE — Smart QR Table Ordering & Bakery Service

**Dokumen Spesifikasi Perancangan Sistem, Arsitektur Layanan, & Pembagian Peran Tim**  
_Mata Kuliah: Pemrograman Web Berbasis Layanan (PWBL)_  
_Organisasi GitHub: `Project-Sweet-Table/app_sweetTabel`_

---

## 1. Ringkasan Eksekutif & Deskripsi Perancangan Sistem

**SweetTable** adalah platform _Service-Oriented Architecture_ (SOA) berbasis web modern yang dirancang untuk mengoptimalkan operasional kafe dan toko roti (_artisan bakery & coffee shop_) bertingkat (Ruko 3 Lantai — 12 Meja).

### Latar Belakang Masalah & Solusi Layanan

Pada kafe konvensional berlantai banyak, antrean pemesanan di kasir sering menumpuk dan pramusaji (_waiter_) kerap kesulitan melacak lokasi meja pemesan. **SweetTable** menyelesaikan masalah tersebut melalui **Smart QR Table Ordering**:

1. **Pengalaman Pelanggan (_Omnichannel Web_):** Pelanggan yang datang dapat memindai QR Code unik di setiap meja menggunakan kamera ponsel (untuk mengunci identitas meja otomatis) atau memesan melalui peramban desktop dengan memilih lokasi lantai dan nomor meja saat _checkout_.
2. **Integrasi Transaksi Atomik:** Setiap pesanan yang masuk diproses melalui RESTful API yang memvalidasi ketersediaan stok secara otomatis, mengurangi inventaris dengan transaksi basis data atomik (`prisma.$transaction`), dan menghasilkan simulasi pembayaran digital (`QRIS`, `E-Wallet`, `Virtual Account`).
3. **Operasional Staf _Real-Time_:** Tim dapur, kasir, dan pramusaji memantau pesanan masuk melalui panel khusus yang menyoroti **Nomor Meja**, **Zona Lantai**, dan **Nama Pemesan**, lengkap dengan kontrol transisi status hingga meja otomatis di-_reset_ menjadi kosong setelah layanan selesai.

---

## 2. Struktur Tim & Pembagian Peran (_Industry-Standard Engineering Roles_)

Dalam pengembangan proyek ini, ketiga anggota tim mengadopsi pembagian peran standar perusahaan teknologi (_Software Engineering Squad_) di dalam struktur _Monorepo_:

| Nama Anggota            | Peran (_Engineering Role_)                           | Wilayah Kerja (_Directory_)                | Branch Git Utama    | Tanggung Jawab Teknis & _Deliverables_                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| :---------------------- | :--------------------------------------------------- | :----------------------------------------- | :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Nuh Andika Haryanto** | **Tech Lead & Backend Service Engineer**             | `backend/`                                 | `main`              | • Merancang arsitektur RESTful API (NestJS + TypeScript, Port `3001`).<br>• Mendesain skema relasi PostgreSQL menggunakan Prisma 7 (`@prisma/adapter-pg`).<br>• Mengimplementasikan autentikasi staf (`bcrypt` + JWT), validasi token QR anti-pesanan fiktif, transaksi stok atomik, serta standarisasi _Global Exception Filter_.<br>• Mengelola tata kelola repositori GitHub, _Code Review_, dan _Pull Request_.                                                                             |
| **Gilang Avandi**       | **Frontend Customer Experience (End-User) Engineer** | `app/app/(customer)/`                      | `frontend-customer` | • Membangun antarmuka publik pelanggan (_customer-facing web_) berbasis Next.js App Router (Port `3000`).<br>• Mengimplementasikan desain _earth tone_ responsif (_mobile-first_ & desktop) menggunakan Tailwind CSS.<br>• Mengembangkan alur katalog _Signature_ & _Paket Hemat_, keranjang belanja dinamis, simulasi pemindai QR meja pada perangkat seluler, serta alur _checkout_ pembayaran digital.<br>• Menangani integrasi API publik (`GET /products`, `GET /tables`, `POST /orders`). |
| **Alfarabi**            | **Frontend Internal Operations & Admin Engineer**    | `app/app/admin/` & `app/components/admin/` | `frontend-admin`    | • Membangun portal internal staf, kasir, dan dapur yang terisolasi dari tata letak publik.<br>• Mengimplementasikan komponen antarmuka operasional menggunakan **Shadcn UI** dan sinkronisasi data _real-time_ menggunakan **SWR**.<br>• Mengembangkan halaman autentikasi staf (`/admin/login`), pemantauan antrean dapur (`/admin/dashboard`), manajemen inventaris menu (`/admin/products`), serta visualisasi denah meja ruko 3 lantai (`/admin/tables`).                                   |

---

## 3. Arsitektur Sistem & Alur Kerja (_System & Operational Flowcharts_)

### 3.1. Arsitektur Layanan (_Service-Oriented Architecture_)

```mermaid
flowchart LR
    subgraph Client_Layer ["Client Layer (Next.js Port 3000)"]
        EU["📱 End-User Web<br/>(Gilang Avandi)<br/>Rute: /(customer)"]
        AD["🖥️ Admin & Kitchen Panel<br/>(Alfarabi)<br/>Rute: /admin/*"]
    end

    subgraph API_Gateway ["Service Layer (NestJS Port 3001 /api)"]
        CTRL["REST Controllers & Guards<br/>(ValidationPipe + JWT)"]
        SVC["Business Logic Services<br/>(Products, Tables, Orders, Auth)"]
        ERR["AllExceptionsFilter<br/>(Standard JSON Error)"]
    end

    subgraph Data_Layer ["Data Persistence Layer"]
        PRISMA["Prisma 7 ORM<br/>(@prisma/adapter-pg)"]
        DB[("🐘 PostgreSQL<br/>db_sweettable")]
    end

    EU <-->|"JSON / REST API (CORS)"| CTRL
    AD <-->|"JSON / REST API + Bearer JWT"| CTRL
    CTRL --> SVC
    SVC -.->|"HttpException"| ERR
    SVC <--> PRISMA
    PRISMA <--> DB
```

---

### 3.2. Alur Pemesanan Pelanggan (_Customer Ordering Flow — Gilang_)

```mermaid
flowchart TD
    Start([Pelanggan Mengakses Web SweetTable]) --> DeviceCheck{Perangkat Pengguna?}

    DeviceCheck -->|"Mobile (Scan QR Meja)"| ScanQR["Klik 'Scan QR Meja' / Buka URL<br/>?table=X&token=Y"]
    ScanQR --> VerifyAPI["GET /api/tables/verify"]
    VerifyAPI --> ValidCheck{Token Valid?}
    ValidCheck -->|"Tidak (422)"| ShowErr["Tampilkan Peringatan QR Tidak Valid"]
    ValidCheck -->|"Ya (200)"| LockTable["Kunci Nomor Meja & Lantai Otomatis"]

    DeviceCheck -->|"Desktop / Umum"| BrowseFree["Jelajahi Paket Hemat & Katalog Menu"]
    LockTable --> BrowseFree

    BrowseFree --> AddCart["Pilih Menu & Atur Jumlah di Keranjang"]
    AddCart --> CheckoutForm["Isi Nama Pemesan + Pilih Meja/Lantai<br/>(Jika belum terkunci QR)"]
    CheckoutForm --> PaySelect["Pilih Metode Pembayaran:<br/>QRIS / E-Wallet / Virtual Account"]
    PaySelect --> PostOrder["Kirim Pesanan: POST /api/orders"]

    PostOrder --> StockCheck{Stok Mencukupi?}
    StockCheck -->|"Tidak (422)"| OutOfStock["Notifikasi Stok Tidak Cukup"]
    StockCheck -->|"Ya (201 Created)"| PayScreen["Tampilkan Layar Pembayaran Digital<br/>& Kode Pesanan (#SWT-...)"]
    PayScreen --> End([Pesanan Masuk ke Antrean Dapur])
```

---

### 3.3. Alur Operasional Staf & Dapur (_Admin & Kitchen Workflow — Alfarabi_)

```mermaid
sequenceDiagram
    autonumber
    actor Staf as Kasir / Koki (Alfarabi)
    participant AdminUI as Admin Panel (/admin)
    participant API as NestJS Backend (/api)
    participant DB as PostgreSQL

    Staf->>AdminUI: Login di /admin/login
    AdminUI->>API: POST /api/auth/login (username, password)
    API->>DB: Verifikasi hash bcrypt User
    DB-->>API: Data Staf Valid
    API-->>AdminUI: 200 OK (JWT Access Token)

    loop Polling Real-Time (SWR setiap 3 detik)
        AdminUI->>API: GET /api/orders & GET /api/tables
        API->>DB: Query pesanan aktif & status 12 meja
        DB-->>API: Daftar pesanan + relasi TableInfo
        API-->>AdminUI: 200 OK (Update Tabel & Denah 3 Lantai)
    end

    Note over Staf,AdminUI: Pesanan Baru Masuk (Status: PENDING)
    Staf->>AdminUI: Klik "Proses Dapur"
    AdminUI->>API: PATCH /api/orders/:id/status { status: "PROCESSING" }
    API->>DB: Update status pesanan
    API-->>AdminUI: 200 OK

    Staf->>AdminUI: Klik "Antar ke Meja"
    AdminUI->>API: PATCH /api/orders/:id/status { status: "DELIVERED" }
    API->>DB: Update status pesanan
    API-->>AdminUI: 200 OK

    Staf->>AdminUI: Klik "Selesai & Reset Meja"
    AdminUI->>API: PATCH /api/orders/:id/status { status: "COMPLETED" }
    API->>DB: Transaction: Order = COMPLETED & Table.isOccupied = false
    API-->>AdminUI: 200 OK (Meja Kembali Hijau / Kosong)
```

---

## 4. Kontrak Integrasi API (_API Contract_)

Seluruh komunikasi antara `app/` dan `backend/` menggunakan _base URL_ `http://localhost:3001/api` dengan standar respons error seragam:

```json
{
  "success": false,
  "statusCode": 404,
  "message": "Pesan kesalahan spesifik",
  "timestamp": "2026-12-14T07:30:00.000Z"
}
```

| Modul        | Method & Endpoint                        | Akses          | Fungsi Utama                                                       |
| :----------- | :--------------------------------------- | :------------- | :----------------------------------------------------------------- |
| **Auth**     | `POST /api/auth/login`                   | Publik (Staf)  | Autentikasi staf dan penerbitan token JWT.                         |
| **Products** | `GET /api/products?category=...`         | Publik         | Mengambil katalog 24 menu & paket (urut _Signature_ teratas).      |
| **Products** | `POST / PATCH / DELETE /api/products`    | Admin (JWT)    | Manajemen tambah, ubah harga/stok, dan hapus menu.                 |
| **Tables**   | `GET /api/tables?floor=1..3`             | Publik / Admin | Mengambil daftar 12 meja ruko 3 lantai beserta status okupansi.    |
| **Tables**   | `GET /api/tables/verify?table=X&token=Y` | Publik (QR)    | Validasi keaslian QR Code meja sebelum pemesanan.                  |
| **Orders**   | `POST /api/orders`                       | Publik         | Membuat pesanan baru, mengurangi stok otomatis, dan mengunci meja. |
| **Orders**   | `GET /api/orders`                        | Staf (JWT)     | Mengambil daftar pesanan masuk untuk dapur dan pramusaji.          |
| **Orders**   | `PATCH /api/orders/:id/status`           | Staf (JWT)     | Memperbarui siklus status pesanan hingga _reset_ meja otomatis.    |

---

## 5. Tata Kelola Git & Standar _Commit_ Tim (_Git Workflow_)

Seluruh anggota tim wajib mematuhi alur kolaborasi _branching_ pada repositori `Project-Sweet-Table/app_sweetTabel`:

1. **Isolasi Wilayah Kerja:**
   - **Andika** bekerja pada direktori `backend/` (`main`).
   - **Gilang** bekerja pada direktori `app/app/(customer)/` (`branch: frontend-customer`).
   - **Alfarabi** bekerja pada direktori `app/app/admin/` dan `app/components/admin/` (`branch: frontend-admin`).
2. **Konvensi Pesan _Commit_ (_Conventional Commits_):**
   - `feat(scope):` Menambahkan fitur atau halaman baru (contoh: `feat(products): menambahkan endpoint katalog produk`).
   - `fix(scope):` Memperbaiki _bug_ atau kesalahan logika (contoh: `fix(db): menambahkan driver adapter pg pada script seed`).
   - `refactor(scope):` Merapikan struktur folder/kode tanpa mengubah perilaku fitur.
   - `style(scope):` Penyesuaian tata letak, tema warna, atau tipografi.
   - `docs(scope):` Pembaruan dokumentasi proyek di folder `DOKUMENTASI/`.
   - `chore(scope):` Instalasi dependensi atau konfigurasi proyek.
3. **Penggabungan Kode (_Pull Request_):** Setiap anggota melakukan _push_ ke _branch_ masing-masing, lalu mengajukan **Pull Request (PR)** untuk ditinjau sebelum digabungkan ke `main`.

## 🔐 Akun Demo Panel Admin & Staf (Testing)

Untuk keperluan pengujian panel operasional (`/admin/login`), gunakan salah satu kredensial akun hasil *seeding* database (`backend/prisma/seed.ts`) berikut:

| Role | Username | Password | Hak Akses |
| :--- | :--- | :--- | :--- |
| **ADMIN** | `admin_sweet` | `sweettable123` | Akses penuh (Dashboard, Kelola Menu, Daftar Meja) |
| **STAFF** | `kasir_alfarabi` | `sweettable123` | Kasir & Dapur (Pantauan Pesanan & Status) |

> **Catatan:** Password di atas disimpan dalam bentuk *hash* **bcrypt** pada tabel `User` di PostgreSQL[cite: 14, 18]. Jika database lokal masih kosong, jalankan `npx prisma db seed` di dalam folder `backend/`[cite: 14, 15].

