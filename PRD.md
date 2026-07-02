# Product Requirements Document (PRD)

# StrukturEdu — Mastery-Gated Learning Management System

**Versi:** 1.0.0
**Tanggal:** Juni 2026
**Status:** Active Development
**Lead Engineer:** Andika Bayu Saputra
**Dosen Pembimbing:** Pak Ryan & Pak Arif
**Institusi:** SMK Negeri 4 Sukoharjo — Kompetensi Keahlian DPIB

---

## Daftar Isi

1. [Ringkasan Eksekutif](#1-ringkasan-eksekutif)
2. [Latar Belakang & Permasalahan](#2-latar-belakang--permasalahan)
3. [Tujuan Produk](#3-tujuan-produk)
4. [Stakeholders](#4-stakeholders)
5. [Scope & Batasan](#5-scope--batasan)
6. [Tech Stack](#6-tech-stack)
7. [Arsitektur Sistem](#7-arsitektur-sistem)
8. [User Roles & Permissions](#8-user-roles--permissions)
9. [Fitur & User Stories](#9-fitur--user-stories)
10. [Non-Functional Requirements](#10-non-functional-requirements)
11. [Desain Database](#11-desain-database)
12. [Sprint Plan & Timeline](#12-sprint-plan--timeline)
13. [Definition of Done](#13-definition-of-done)
14. [Risiko & Mitigasi](#14-risiko--mitigasi)
15. [Fitur Excluded (Out of Scope)](#15-fitur-excluded-out-of-scope)

---

## 1. Ringkasan Eksekutif

**StrukturEdu** adalah platform e-learning berbasis web dengan arsitektur _Modern Monolith_ yang dirancang khusus untuk mendukung proses pembelajaran pada Kompetensi Keahlian **Desain Pemodelan dan Informasi Bangunan (DPIB)** di SMK Negeri 4 Sukoharjo.

Produk ini mengimplementasikan konsep **Mastery-Gated Learning** — sebuah mekanisme penguncian konten secara sekuensial yang terinspirasi dari teori _Mastery Learning_ (Bloom, 1968). Siswa tidak dapat mengakses bab lanjutan sebelum tugas besar di bab sebelumnya tuntas dinilai oleh guru. Sistem ini menggantikan alur pembelajaran yang sebelumnya terfragmentasi di WhatsApp Group dan Google Drive menjadi satu platform terpadu yang terstruktur dan terukur.

> **Nilai Utama:** Bukan sekadar tempat upload materi — melainkan sistem yang _memaksa_ siswa untuk benar-benar tuntas sebelum melanjutkan.

---

## 2. Latar Belakang & Permasalahan

### 2.1 Kondisi Saat Ini

Proses belajar mengajar di jurusan DPIB SMK Negeri 4 Sukoharjo saat ini belum memiliki platform e-learning mandiri. Distribusi materi dan pengumpulan tugas dilakukan melalui kombinasi:

- **WhatsApp Group** — untuk berbagi link, pengumuman, dan pengumpulan tugas
- **Google Drive** — untuk penyimpanan file modul dan hasil tugas siswa

### 2.2 Pain Points yang Teridentifikasi

| No  | Masalah                                                                                                                             | Dampak                                                                |
| --- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 1   | **Data Terfragmentasi** — materi, tugas, dan feedback berceceran di chat dan folder Drive yang tidak terstruktur                    | Siswa dan guru sulit melacak histori pembelajaran                     |
| 2   | **Tidak Ada Tracking Progres** — tidak ada visibilitas real-time tentang sejauh mana siswa menguasai materi                         | Guru tidak bisa intervensi tepat waktu pada siswa yang tertinggal     |
| 3   | **Siswa Bisa Skip Materi Dasar** — tidak ada mekanisme yang memastikan siswa tuntas di satu kompetensi sebelum lanjut ke berikutnya | Siswa menggambar atap tanpa memahami fondasi — kualitas output rendah |

### 2.3 Konteks Kurikulum DPIB

Kurikulum DPIB memiliki karakteristik **hierarkis dan sekuensial** — setiap tugas besar bersifat prasyarat bagi tugas berikutnya:

```
Bab 1: Pengenalan AutoCAD
    ↓ (wajib tuntas)
Bab 2: Menggambar Denah Lantai Dasar
    ↓ (wajib tuntas)
Bab 3: Tampak & Potongan Bangunan
    ↓ (wajib tuntas)
Bab 4: Struktur Atap & Detail Konstruksi
```

---

## 3. Tujuan Produk

### 3.1 Tujuan Utama

Merancang dan membangun sistem LMS berbasis web yang mengimplementasikan **Sequential Locking System** untuk mendukung pola pembelajaran tuntas (_Mastery Learning_) pada kompetensi keahlian DPIB di SMK Negeri 4 Sukoharjo.

### 3.2 Tujuan Spesifik

1. **Sentralisasi Pembelajaran** — Menyediakan satu platform terpadu yang menggantikan fragmentasi WhatsApp + Google Drive
2. **Sequential Locking** — Mengimplementasikan middleware server-side yang membatasi akses bab lanjutan secara otomatis berdasarkan status `graded` di tabel `progress`
3. **Transparansi Progres** — Menyediakan dashboard visual real-time bagi siswa (status per bab) dan guru (rekap progres seluruh kelas)
4. **Manajemen Konten Terpusat** — Memungkinkan guru membuat, mengedit, dan mempublikasikan materi dalam berbagai format dari satu antarmuka

### 3.3 Success Metrics

| Metrik                                              | Target   |
| --------------------------------------------------- | -------- |
| Semua fitur _must-have_ berjalan tanpa error kritis | 100%     |
| Demo ke dosen pembimbing disetujui                  | Lulus    |
| Semua skenario _black-box testing_ passed           | 100%     |
| Locking system memblokir akses tidak sah            | 0 bypass |

---

## 4. Stakeholders

| Stakeholder             | Peran                             | Kepentingan                                                  |
| ----------------------- | --------------------------------- | ------------------------------------------------------------ |
| **Siswa DPIB**          | End-user primer                   | Akses materi sekuensial, upload tugas teknik, pantau progres |
| **Guru Pengampu**       | End-user primer                   | Manajemen konten, inline grading, rekap progres kelas        |
| **Admin Sekolah**       | End-user sekunder                 | Manajemen akun user (input manual satu per satu)             |
| **SMK N 4 Sukoharjo**   | Validator kebutuhan               | Sistem harus sesuai alur pembelajaran sekolah                |
| **Pak Ryan & Pak Arif** | Pengawas proyek                   | Menilai kelayakan arsitektur dan implementasi                |
| **Andika Bayu Saputra** | Lead Engineer (eksekutor tunggal) | Membangun sistem dari nol hingga rilis                       |

---

## 5. Scope & Batasan

### 5.1 In Scope (Wajib Dikerjakan)

- ✅ Sistem autentikasi multi-role (Admin, Guru, Siswa)
- ✅ Sequential Locking System via Laravel Middleware
- ✅ CRUD chapter & materi oleh guru (teks, PDF, YouTube, file teknik)
- ✅ Upload tugas siswa dengan validasi ekstensi file DPIB-specific
- ✅ Grading & feedback oleh guru (nilai angka 0–100 + komentar teks)
- ✅ Dashboard progres siswa (progress bar + status lock per bab)
- ✅ Dashboard rekap kelas untuk guru (posisi bab + tugas pending)
- ✅ Manajemen akun user oleh Admin (input manual)

### 5.2 Out of Scope (Tidak Dikerjakan di Versi Ini)

- ❌ Notifikasi in-app real-time (Pusher/Reverb)
- ❌ Chat atau forum diskusi siswa-guru
- ❌ Gamifikasi (badge, poin, leaderboard)
- ❌ Video streaming internal (bukan embed YouTube)
- ❌ Import siswa via Excel/CSV
- ❌ Multi mata pelajaran (pilot = 1 mapel DPIB)
- ❌ Mobile app (iOS/Android)
- ❌ Deploy ke server publik/VPS

### 5.3 Batasan Teknis

- Environment: **Lokal only** via Laravel Herd (domain `.test`)
- Device target: **Prioritas desktop**, mobile tidak berantakan
- Bahasa UI: **Bahasa Indonesia penuh**
- Scope konten: **1 mata pelajaran** (pilot project)
- Admin: **Hanya 1 admin** (di-seed via DatabaseSeeder)

---

## 6. Tech Stack

| Layer           | Teknologi    | Versi  | Fungsi                                                   |
| --------------- | ------------ | ------ | -------------------------------------------------------- |
| **Backend**     | Laravel      | 11.x   | Core engine, routing, middleware, ORM                    |
| **Runtime**     | PHP          | 8.5.6  | Server-side execution via Herd                           |
| **Frontend**    | React.js     | 18.x   | UI interaktif, component-based                           |
| **Bridge**      | Inertia.js   | latest | SPA tanpa REST API — data dari Controller ke React props |
| **Database**    | MySQL        | 8.0    | RDBMS relasional, diakses via Herd DBngin                |
| **Styling**     | Tailwind CSS | v3     | Utility-first CSS, responsif                             |
| **Build Tool**  | Vite         | latest | Asset bundler, HMR development                           |
| **Environment** | Laravel Herd | Free   | Local server PHP 8.5, domain `.test` otomatis            |
| **Editor**      | Antigravity  | —      | Code editor utama                                        |

---

## 7. Arsitektur Sistem

### 7.1 Pola Arsitektur: Modern Monolith

```
┌─────────────────────────────────────────────────────────┐
│                    BROWSER (Client)                      │
│                  React.js Components                     │
└──────────────────────────┬──────────────────────────────┘
                           │ Inertia.js
                           │ (bukan REST API — bukan JSON fetch biasa)
                           │ Data dikirim sebagai props langsung
┌──────────────────────────▼──────────────────────────────┐
│                  LARAVEL 13 (Server)                     │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────┐  │
│  │   Router    │  │  Middleware  │  │   Controller   │  │
│  │  web.php    │→ │  CheckRole   │→ │  Inertia::     │  │
│  │             │  │  CheckChapter│  │  render()      │  │
│  └─────────────┘  └──────────────┘  └───────┬────────┘  │
│                                             │            │
│  ┌──────────────────────────────────────────▼──────────┐ │
│  │              Eloquent ORM (Models)                  │ │
│  │  User │ Chapter │ Material │ Assignment │ Progress  │ │
│  └──────────────────────────────────────────┬──────────┘ │
└─────────────────────────────────────────────┼────────────┘
                                              │
┌─────────────────────────────────────────────▼────────────┐
│                  MySQL 8.0 (Database)                    │
│  users │ chapters │ materials │ assignments │ submissions │
│  progress │ notifications                               │
└──────────────────────────────────────────────────────────┘
```

### 7.2 Alur Sequential Locking

```
Siswa request akses Bab N
         │
         ▼
[Middleware: CheckChapterAccess]
         │
         ├─ Bab N = order_number 1? ──YA──→ Izinkan akses
         │
         ▼ TIDAK
         │
[Query tabel progress]
WHERE student_id = {id} AND chapter_id = {bab_N-1}
         │
         ├─ status = 'graded'? ──YA──→ Update status Bab N = 'unlocked'
         │                                      │
         │                                      ▼
         │                              Izinkan akses Bab N
         │
         └─ status ≠ 'graded' ──────→ Redirect + flash error
                                      "Selesaikan Bab {N-1} dulu"
```

---

## 8. User Roles & Permissions

### 8.1 Matriks Permissions

| Fitur                                                       | Admin | Guru | Siswa |
| ----------------------------------------------------------- | :---: | :--: | :---: |
| Login / Logout                                              |  ✅   |  ✅  |  ✅   |
| Kelola akun user (CRUD)                                     |  ✅   |  ❌  |  ❌   |
| Buat / edit / hapus chapter                                 |  ❌   |  ✅  |  ❌   |
| Upload materi (teks/PDF/video/file)                         |  ❌   |  ✅  |  ❌   |
| Konfigurasi tugas besar per chapter                         |  ❌   |  ✅  |  ❌   |
| Lihat daftar chapter (semua, tapi locked tidak bisa diklik) |  ❌   |  ❌  |  ✅   |
| Akses konten chapter (jika unlocked)                        |  ❌   |  ❌  |  ✅   |
| Upload tugas besar                                          |  ❌   |  ❌  |  ✅   |
| Resubmit tugas (selama belum dinilai)                       |  ❌   |  ❌  |  ✅   |
| Review & nilai submission                                   |  ❌   |  ✅  |  ❌   |
| Lihat dashboard progres pribadi                             |  ❌   |  ❌  |  ✅   |
| Lihat dashboard rekap kelas                                 |  ❌   |  ✅  |  ❌   |
| Monitor log sistem                                          |  ✅   |  ❌  |  ❌   |

### 8.2 Pembuatan Akun

- **Admin:** Di-seed via `DatabaseSeeder` (hardcoded, 1 akun)
- **Guru & Siswa:** Dibuat manual oleh Admin melalui panel manajemen user
- Tidak ada fitur self-registration

---

## 9. Fitur & User Stories

### 9.1 Modul Autentikasi

**US-01 — Login Multi-Role**

> Sebagai pengguna, saya ingin login dengan email dan password, sehingga sistem mengarahkan saya ke dashboard yang sesuai dengan role saya.

**Acceptance Criteria:**

- [ ] Form login menampilkan field email + password + tombol masuk
- [ ] Jika kredensial salah → tampil pesan error inline "Email atau password salah"
- [ ] Login sebagai Admin → redirect ke `/admin/dashboard`
- [ ] Login sebagai Guru → redirect ke `/guru/dashboard`
- [ ] Login sebagai Siswa → redirect ke `/siswa/dashboard`
- [ ] Akses route tanpa login → redirect ke halaman login
- [ ] Akses route role lain → redirect dengan pesan "Akses ditolak"

---

### 9.2 Modul Sequential Locking ⭐

**US-02 — Lihat Daftar Bab**

> Sebagai siswa, saya ingin melihat semua bab sekaligus beserta statusnya, sehingga saya tahu bab mana yang sudah bisa saya akses dan bab mana yang masih terkunci.

**Acceptance Criteria:**

- [ ] Semua chapter ditampilkan dalam satu halaman daftar
- [ ] Chapter dengan status `locked` → tampil ikon gembok 🔒, tombol tidak bisa diklik
- [ ] Chapter dengan status `unlocked` / `submitted` / `graded` → tombol aktif, bisa diklik
- [ ] Chapter pertama (order_number = 1) selalu dalam status unlocked

**US-03 — Akses Konten Bab**

> Sebagai siswa, saya ingin mengakses konten bab yang sudah terbuka, sehingga saya dapat membaca materi dan mengerjakan tugas.

**Acceptance Criteria:**

- [ ] Middleware memblokir akses URL bab secara langsung jika status bab sebelumnya bukan `graded`
- [ ] Redirect disertai flash message: _"Selesaikan dan tunggu penilaian Bab [N] terlebih dahulu"_
- [ ] Setelah bab N-1 di-grade → bab N otomatis bisa diakses tanpa perlu refresh manual

---

### 9.3 Modul Manajemen Konten (Guru)

**US-04 — Buat Chapter Baru**

> Sebagai guru, saya ingin membuat chapter baru dengan nomor urut, judul, dan deskripsi, sehingga struktur kurikulum tersusun dengan benar.

**Acceptance Criteria:**

- [ ] Form buat chapter: judul (required), deskripsi (opsional), order_number (required, unik)
- [ ] Jika order_number sudah dipakai → validasi error "Nomor urut sudah digunakan"
- [ ] Chapter baru tersimpan dengan status `draft` secara default
- [ ] Guru bisa ubah status dari `draft` → `published`

**US-05 — Upload Materi**

> Sebagai guru, saya ingin menambahkan materi ke dalam chapter dalam berbagai format, sehingga siswa mendapat konten belajar yang lengkap.

**Acceptance Criteria:**

- [ ] Tipe materi yang didukung: `text` (rich-text editor), `pdf` (upload file), `video_url` (embed YouTube), `file` (file teknik .dwg/.skp)
- [ ] Validasi: tipe `pdf` hanya menerima ekstensi `.pdf`
- [ ] Validasi: tipe `file` menerima `.dwg`, `.skp`
- [ ] Materi bisa diurutkan dalam satu chapter

**US-06 — Konfigurasi Tugas Besar**

> Sebagai guru, saya ingin mengatur instruksi dan batas waktu tugas besar per chapter, sehingga siswa tahu apa yang harus dikerjakan.

**Acceptance Criteria:**

- [ ] Form tugas: judul, deskripsi/instruksi (required), deadline (opsional), ekstensi file yang diizinkan
- [ ] 1 chapter hanya boleh punya 1 tugas besar
- [ ] Ekstensi default yang diizinkan: `.pdf`, `.dwg`, `.skp`, `.zip`, `.rar`

---

### 9.4 Modul Submission & Penilaian

**US-07 — Upload Tugas Besar**

> Sebagai siswa, saya ingin mengunggah file tugas besar ke sistem, sehingga guru dapat memeriksa dan menilai hasil pekerjaan saya.

**Acceptance Criteria:**

- [ ] Tombol upload hanya muncul jika status chapter = `unlocked`
- [ ] Validasi ekstensi: hanya file yang sesuai `allowed_extensions` diterima
- [ ] Validasi ukuran: maksimal 50MB per file
- [ ] File disimpan dengan nama UUID-based (bukan nama asli) untuk keamanan
- [ ] Setelah upload berhasil → status progress chapter berubah ke `submitted`
- [ ] Siswa bisa upload ulang (resubmit) **selama status masih `submitted`** (belum dinilai)
- [ ] Setiap resubmit: `attempt_number` bertambah, submission lama → `is_latest = false`

**US-08 — Grading & Feedback**

> Sebagai guru, saya ingin memberikan nilai dan komentar pada tugas yang dikumpulkan siswa, sehingga siswa mendapat umpan balik yang jelas.

**Acceptance Criteria:**

- [ ] Guru bisa download/preview file tugas dari halaman grading
- [ ] Form penilaian: input nilai angka 0–100 (required) + textarea feedback (opsional)
- [ ] Validasi: nilai tidak boleh di luar range 0–100
- [ ] Setelah guru klik **Simpan Nilai** → status progress chapter siswa berubah ke `graded`
- [ ] Bab berikutnya **langsung otomatis unlock** (tanpa perlu aksi tambahan dari guru)
- [ ] Nilai yang sudah tersimpan bisa diedit oleh guru

---

### 9.5 Modul Dashboard

**US-09 — Dashboard Siswa**

> Sebagai siswa, saya ingin melihat ringkasan progres belajar saya secara visual, sehingga saya tahu posisi saya dalam kurikulum.

**Acceptance Criteria:**

- [ ] Tampil progress bar per chapter (persentase berdasarkan status)
- [ ] Tampil status tiap bab: 🔒 Terkunci / 📖 Sedang Belajar / 📤 Menunggu Nilai / ✅ Selesai
- [ ] Tampil nilai yang sudah masuk per chapter
- [ ] Tampil statistik ringkas: total bab selesai, bab aktif, bab terkunci

**US-10 — Dashboard Guru**

> Sebagai guru, saya ingin melihat rekap progres seluruh siswa dalam satu tampilan, sehingga saya dapat mengidentifikasi siswa yang perlu perhatian lebih.

**Acceptance Criteria:**

- [ ] Tabel rekap semua siswa: nama, bab aktif saat ini, status, nilai terakhir
- [ ] Indikator tugas pending: berapa submission yang belum dinilai
- [ ] Bisa filter/sort berdasarkan status atau nama siswa

---

### 9.6 Modul Admin

**US-11 — Manajemen User**

> Sebagai admin, saya ingin menambah, mengedit, dan menonaktifkan akun guru dan siswa, sehingga hanya pengguna yang sah yang bisa mengakses sistem.

**Acceptance Criteria:**

- [ ] Form tambah user: nama, email, password, role, NIS/NIP
- [ ] Admin bisa edit data user (kecuali password — reset via form terpisah)
- [ ] Admin bisa set `is_active = false` untuk nonaktifkan akun (bukan hapus permanen)
- [ ] User yang `is_active = false` tidak bisa login

---

## 10. Non-Functional Requirements

### 10.1 Performa

- Halaman utama (dashboard) harus load dalam < 3 detik di environment lokal
- Query locking middleware tidak boleh lebih dari 2 query database per request

### 10.2 Keamanan

- Semua route dilindungi middleware `auth` + `role`
- File tugas siswa disimpan di luar folder `public/` (di `storage/app/private/`)
- Nama file di server menggunakan UUID (tidak expose nama asli)
- Validasi input di sisi server (Laravel Validation), tidak hanya client-side

### 10.3 Usability

- Bahasa antarmuka: **Bahasa Indonesia penuh**
- Pesan error dan validasi dalam Bahasa Indonesia
- Prioritas tampilan: **desktop** (min. 1280px width)
- Mobile: tidak berantakan (Tailwind responsive utilities)

### 10.4 Maintainability

- Kode mengikuti konvensi Laravel (PSR-4, Eloquent relationships)
- Setiap Model memiliki `$fillable` yang didefinisikan eksplisit
- Tidak ada _raw SQL query_ — semua melalui Eloquent ORM
- Struktur folder mengikuti konvensi yang didefinisikan di `DESIGN.md`

---

## 11. Desain Database

### 11.1 Daftar Tabel

| Tabel           | Fungsi                                                 |
| --------------- | ------------------------------------------------------ |
| `users`         | Kredensial + role semua aktor sistem                   |
| `chapters`      | Bab pembelajaran dengan nomor urut                     |
| `materials`     | Konten materi (teks/PDF/video/file) per chapter        |
| `assignments`   | Definisi tugas besar per chapter (1:1 dengan chapters) |
| `submissions`   | Log pengumpulan tugas siswa + histori resubmit         |
| `progress`      | **Tabel kunci** — status 4-state per siswa per chapter |
| `notifications` | Notifikasi in-app (generated via Laravel)              |

### 11.2 Tabel `progress` — Tabel Kunci Locking System

```sql
CREATE TABLE progress (
    id              BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    student_id      BIGINT UNSIGNED NOT NULL,
    chapter_id      BIGINT UNSIGNED NOT NULL,
    status          ENUM('locked','unlocked','submitted','graded')
                    NOT NULL DEFAULT 'locked',
    unlocked_at     TIMESTAMP NULL,
    submitted_at    TIMESTAMP NULL,
    graded_at       TIMESTAMP NULL,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE,
    UNIQUE KEY unique_student_chapter (student_id, chapter_id)
);
```

### 11.3 Lifecycle Status Progress

```
[locked] → [unlocked] → [submitted] → [graded]
   │             │             │            │
Belum ada    Bab N-1       Siswa sudah   Guru sudah
syarat       = graded      upload tugas  beri nilai
                                         ↓
                                   Bab N+1 unlock
```

### 11.4 Relasi Antar Tabel

```
users (1) ──────────────────< chapters (M)      via guru_id
chapters (1) ───────────────< materials (M)     via chapter_id
chapters (1) ─────────────── assignments (1)    via chapter_id [ONE-TO-ONE]
assignments (1) ─────────────< submissions (M)  via assignment_id
users/siswa (1) ──────────────< submissions (M) via student_id
users/siswa (1) ──────────────< progress (M)    via student_id
chapters (1) ────────────────< progress (M)     via chapter_id
```

---

## 12. Sprint Plan & Timeline

**Total waktu:** 3 minggu | **Hari efektif coding:** ~3–4 hari/minggu

### Minggu 1 — Fondasi (Setup + DB + Auth)

| Hari   | Target                                                  | Output                                  |
| ------ | ------------------------------------------------------- | --------------------------------------- |
| Hari 1 | Setup project: Inertia + React + Tailwind + Vite config | Domain `.test` aktif, npm run dev jalan |
| Hari 2 | Semua migration + DatabaseSeeder                        | 7 tabel terbentuk, data dummy siap      |
| Hari 3 | AuthController + Middleware CheckRole + route groups    | Login 3 role berjalan + redirect benar  |
| Hari 4 | AppLayout.jsx + halaman Dashboard 3 role                | UI Tailwind dasar tampil                |

### Minggu 2 — Core Features (Locking + CRUD + Materi)

| Hari   | Target                                                    | Output                                 |
| ------ | --------------------------------------------------------- | -------------------------------------- |
| Hari 1 | Middleware CheckChapterAccess + ChapterController (siswa) | Locking system aktif dan terverifikasi |
| Hari 2 | CRUD Chapter oleh guru (form + validasi)                  | Guru bisa buat/edit/hapus chapter      |
| Hari 3 | Upload materi multi-tipe (teks/PDF/YouTube/file teknik)   | Materi tampil di halaman chapter siswa |
| Hari 4 | Konfigurasi tugas besar per chapter                       | Form tugas tersimpan ke DB             |

### Minggu 3 — Submission + Grading + Dashboard + Testing

| Hari   | Target                                                        | Output                                           |
| ------ | ------------------------------------------------------------- | ------------------------------------------------ |
| Hari 1 | Form upload tugas siswa + validasi file DPIB                  | File tersimpan UUID, status → submitted          |
| Hari 2 | Halaman grading guru + form nilai + trigger unlock            | Setelah dinilai → bab berikutnya unlock otomatis |
| Hari 3 | Dashboard siswa (progress bar) + Dashboard guru (rekap kelas) | Semua dashboard tampil data real                 |
| Hari 4 | Black-box testing semua skenario + bugfix + dokumentasi       | Semua AC passed, sistem siap demo                |

---

## 13. Definition of Done

Proyek dianggap **selesai** apabila seluruh kriteria berikut terpenuhi:

### ✅ Fungsional

- [ ] Semua fitur _must-have_ di Section 9 berjalan tanpa error kritis
- [ ] Sequential locking tidak bisa di-bypass melalui URL langsung
- [ ] Upload file siswa berhasil disimpan dan bisa didownload guru
- [ ] Nilai yang disimpan guru langsung memicu unlock bab berikutnya

### ✅ Teknis

- [ ] `php artisan migrate:fresh --seed` berjalan tanpa error
- [ ] `npm run build` menghasilkan asset production tanpa error
- [ ] Tidak ada `dd()` atau `var_dump()` tertinggal di kode
- [ ] Semua route terproteksi middleware yang sesuai

### ✅ Pengujian

- [ ] Black-box testing: semua skenario di _Acceptance Criteria_ passed
- [ ] Skenario locking diuji dari 3 kondisi: locked / unlocked / graded

### ✅ Demo

- [ ] Demo ke dosen pembimbing (Pak Ryan & Pak Arif) disetujui
- [ ] Sistem bisa dijalankan dari cold-start (fresh migrate + seed + npm run dev)

---

## 14. Risiko & Mitigasi

| Risiko                                                  | Probabilitas | Dampak | Mitigasi                                                                 |
| ------------------------------------------------------- | :----------: | :----: | ------------------------------------------------------------------------ |
| Konfigurasi Inertia + React di Herd bermasalah          |    Sedang    | Tinggi | Ikuti dokumentasi resmi Inertia.js; siapkan fallback Blade murni         |
| Waktu tidak cukup untuk semua fitur                     |    Tinggi    | Tinggi | Prioritaskan locking system di Minggu 2 — fitur terpenting untuk skripsi |
| Bug di middleware locking saat demo                     |    Rendah    | Tinggi | Test 3 skenario secara menyeluruh di Hari 4 Minggu 3                     |
| Ukuran file .dwg/.skp terlalu besar untuk storage lokal |    Sedang    | Sedang | Set max_file_size = 50MB; test upload file AutoCAD nyata                 |
| Scope creep (fitur terus bertambah)                     |    Tinggi    | Sedang | Selalu rujuk Section 5 (Out of Scope) sebelum menambah fitur             |

---

## 15. Fitur Excluded (Out of Scope)

Fitur-fitur berikut **secara eksplisit tidak dikerjakan** pada versi ini dan bisa menjadi saran pengembangan lanjutan di Bab 5 skripsi:

| Fitur                         | Alasan Ditunda                                      |
| ----------------------------- | --------------------------------------------------- |
| Notifikasi real-time (Pusher) | Butuh setup tambahan, tidak kritis untuk MVP        |
| Forum diskusi / chat          | Kompleksitas tinggi, di luar scope Mastery Learning |
| Gamifikasi (badge, poin)      | Nice-to-have, bukan kebutuhan inti                  |
| Import user via Excel         | Admin cukup input manual untuk pilot project        |
| Multi mata pelajaran          | Pilot 1 mapel sudah cukup untuk validasi konsep     |
| Deploy ke server publik       | Lokal sudah cukup untuk kebutuhan demo & skripsi    |

---

_Dokumen ini merupakan living document — dapat diperbarui seiring perkembangan proyek._

**Dibuat oleh:** Andika Bayu Saputra
**Diawasi oleh:** Pak Ryan & Pak Arif (Dosen Pembimbing)
**Terakhir diperbarui:** Juni 2026
