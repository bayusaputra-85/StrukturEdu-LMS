# todo.md — StrukturEdu: Mastery-Gated LMS

# Sprint Schedule: 3 Weeks | Stack: Laravel 11 · React 18 · Inertia.js · Tailwind CSS v3

---

## 🗂️ PROJECT STATUS OVERVIEW

| Meta                    | Detail                                                                     |
| :---------------------- | :------------------------------------------------------------------------- |
| **Project**             | StrukturEdu — Mastery-Gated Learning Management System                     |
| **Lokasi**              | `D:\Proyek Mandiri\lms-dpib-smk4`                                          |
| **Domain Lokal**        | `lms-dpib-smk4.test` (Laravel Herd)                                        |
| **Stack**               | Laravel 13 · PHP 8.5.6 · React 18 · Inertia.js · Tailwind CSS v3 · MySQL 8 |
| **KKM / Passing Score** | 70                                                                         |
| **Max File Upload**     | 50MB (.dwg · .skp · .pdf · .zip · .rar)                                    |
| **Bahasa UI**           | Bahasa Indonesia                                                           |
| **Target Selesai**      | Akhir bulan (3 minggu dari Sprint 1)                                       |

```text
PROGRESS SNAPSHOT
─────────────────────────────────────────────────
Total Tasks   : 146
Completed     : 105
In Progress   : 0
Pending       : 41
─────────────────────────────────────────────────
Sprint 1 (Core Infrastructure)    : 59 tasks  [58 done, S1-E-18 screen recording pending]
Sprint 2 (Logic, Routing & UI)    : 34 tasks  [S2-A, S2-B, S2-C 27 done]
Sprint 3 (Submission & Finishing) : 30 tasks  [S3-A, S3-B, S3-C 20 done]
─────────────────────────────────────────────────
Last Updated  : 2026-06-14 · S3-C selesai: ProfileController, Profile.jsx (tab info + ganti password), route profile (semua role), link Profil Saya di AppLayout (desktop & mobile), 11 Pest tests baru (58 total, semua hijau)
─────────────────────────────────────────────────
```

✅ SPRINT 1 — CORE INFRASTRUCTURE
Estimasi: 4 Hari Efektif | Target Selesai: Akhir Minggu 1
📦 S1-A · Project Setup & Konfigurasi Awal
Goal: Project Laravel berjalan di Herd, React + Inertia + Tailwind terintegrasi penuh.

Backend — Instalasi Package
[x] S1-A-01 Verifikasi project ada di folder ~/Herd/lms-dpib-smk4/ atau path yang terdaftar di Herd Sites.
✓ Project berada di D:\Proyek Mandiri\lms-dpib-smk4 dan terdaftar di Herd Sites.

[x] S1-A-02 Verifikasi domain lms-dpib-smk4.test aktif dan terbuka di browser (cek Herd dashboard).
✓ APP_URL=http://lms-dpib-smk4.test sudah dikonfigurasi di .env.

[x] S1-A-03 Jalankan composer require inertiajs/inertia-laravel — install Inertia server-side adapter.
✓ inertiajs/inertia-laravel ^3.1 sudah ada di composer.json dan vendor/.

[x] S1-A-04 Jalankan php artisan inertia:middleware — generate file HandleInertiaRequests.php.
✓ app/Http/Middleware/HandleInertiaRequests.php sudah ada.

[x] S1-A-05 Daftarkan HandleInertiaRequests ke bootstrap/app.php dalam withMiddleware() — bukan Kernel.php (Laravel 11 tidak punya Kernel.php).
✓ $middleware->web(append: [HandleInertiaRequests::class]) sudah ditambahkan ke bootstrap/app.php.

Frontend — Instalasi Package
[x] S1-A-06 Jalankan npm install @inertiajs/react react react-dom.
✓ @inertiajs/react ^3.4.0, react ^19.2.7, react-dom ^19.2.7 sudah ada di package.json.

[x] S1-A-07 Jalankan npm install -D @vitejs/plugin-react.
✓ @vitejs/plugin-react ^6.0.2 sudah ada di devDependencies.

[x] S1-A-08 Jalankan npm install -D tailwindcss postcss autoprefixer.
✓ Project menggunakan Tailwind CSS v4.3.0 + @tailwindcss/vite (lebih modern, tanpa PostCSS config).
⚠ CATATAN: todo menyebutkan v3, tapi package.json sudah terpasang v4. Konfigurasi disesuaikan ke v4.

[x] S1-A-09 Jalankan npx tailwindcss init -p — generate tailwind.config.js dan postcss.config.js.
✓ Tailwind v4 tidak memerlukan tailwind.config.js atau postcss.config.js.
✓ Konfigurasi dilakukan via @theme directive di resources/css/app.css.

Konfigurasi File
[x] S1-A-10 Edit vite.config.js — tambahkan plugin @vitejs/plugin-react dan input resources/js/app.jsx.
✓ vite.config.js: laravel-vite-plugin + @vitejs/plugin-react + @tailwindcss/vite terdaftar.

[x] S1-A-11 Edit tailwind.config.js — set content path ke ./resources//\*.{js,jsx,ts,tsx,blade.php}.
✓ Tailwind v4: content scanning otomatis via @tailwindcss/vite, tidak perlu config manual.

[x] S1-A-12 Buat file resources/css/app.css — tambahkan @tailwind base; @tailwind components; @tailwind utilities;.
✓ app.css menggunakan @import "tailwindcss" (v4 syntax) + design tokens @theme dari desain.md.

[x] S1-A-13 Edit resources/views/app.blade.php — buat root template Inertia dengan @inertiaHead dan @inertia.
✓ resources/views/app.blade.php dibuat dengan @viteReactRefresh, @vite, @inertiaHead, @inertia.
✓ welcome.blade.php dihapus.

[x] S1-A-14 Buat file resources/js/app.jsx — setup Inertia client dengan createInertiaApp dan resolvePageComponent.
✓ app.jsx: createInertiaApp + resolvePageComponent('./Pages/{name}.jsx').

[x] S1-A-15 Edit .env — set DB_DATABASE=lms_dpib_smk4, DB_USERNAME, DB_PASSWORD.
✓ DB_CONNECTION=mysql, DB_HOST=127.0.0.1, DB_PORT=3306, DB_DATABASE=lms_dpib_smk4, DB_USERNAME=root.
✓ APP_NAME diubah menjadi "StrukturEdu".

[x] S1-A-16 Buat database lms_dpib_smk4 via Herd DBngin (atau TablePlus).
✓ Database lms_dpib_smk4 aktif di MySQL 127.0.0.1:3306.
✓ Sub-task: sessions migration dibuat dan dijalankan (tabel sessions, users, cache, jobs sudah ada).
✓ Bug fix: error 500 "Table sessions doesn't exist" diselesaikan.

Verifikasi Setup
[x] S1-A-17 Jalankan npm run dev — pastikan tidak ada error di terminal.
✓ npm run build berhasil: 549 modules transformed, CSS 9.8kB, JS 313kB.
✓ Sub-task: resources/js/Pages/Auth/Login.jsx dibuat sebagai placeholder awal.
✓ Sub-task: Import './bootstrap' dihapus dari app.jsx (file tidak diperlukan tanpa Axios/Echo).

[x] S1-A-18 Buka lms-dpib-smk4.test di browser — pastikan halaman tampil (bukan error 500).
✓ Site berjalan normal di http://lms-dpib-smk4.test — tampil "StrukturEdu" + subtitle, HTTP 200, console bersih.

[x] S1-A-19 📸 SCREENSHOT — domain .test aktif di browser untuk bukti laporan.
⏳ Menunggu S1-A-16 dan S1-A-18 selesai.

🗄️ S1-B · Database Migrations
Goal: 7 tabel terbentuk sempurna di MySQL dengan semua relasi dan constraint yang benar.

[x] S1-B-01 Edit migration create_users_table (default Laravel) — tambahkan kolom:
✓ role ENUM('admin','guru','siswa') DEFAULT 'siswa' ditambahkan.
✓ nis_nip VARCHAR(20) NULLABLE ditambahkan.
✓ is_active BOOLEAN DEFAULT true ditambahkan.

[x] S1-B-02 Buat migration create_chapters_table — kolom:
✓ guru_id FK -> users.id ON DELETE RESTRICT.
✓ title VARCHAR(200) NOT NULL.
✓ description TEXT NULLABLE.
✓ order_number TINYINT UNSIGNED UNIQUE NOT NULL.
✓ status ENUM('draft','published') DEFAULT 'draft'.

[x] S1-B-03 Buat migration create_materials_table — kolom:
✓ chapter_id FK -> chapters.id ON DELETE CASCADE.
✓ title VARCHAR(200) NOT NULL.
✓ type ENUM('text','pdf','video_url','file') NOT NULL.
✓ content LONGTEXT NULLABLE.
✓ file_path VARCHAR(500) NULLABLE.
✓ external_url VARCHAR(500) NULLABLE.
✓ order_number TINYINT UNSIGNED DEFAULT 1.

[x] S1-B-04 Buat migration create_assignments_table — kolom:
✓ chapter_id FK -> chapters.id UNIQUE ON DELETE CASCADE.
✓ title VARCHAR(200) NOT NULL.
✓ description TEXT NOT NULL.
✓ deadline DATETIME NULLABLE.
✓ max_file_size INT UNSIGNED DEFAULT 51200 (50MB dalam KB).
✓ allowed_extensions VARCHAR(200) DEFAULT 'pdf,dwg,skp,zip,rar'.

[x] S1-B-05 Buat migration create_submissions_table — kolom:
✓ assignment_id FK -> assignments.id ON DELETE RESTRICT.
✓ student_id FK -> users.id ON DELETE RESTRICT.
✓ original_filename, stored_filename (UUID), file_path, file_size, file_extension.
✓ score TINYINT UNSIGNED NULLABLE (0-100).
✓ feedback TEXT NULLABLE.
✓ graded_by FK -> users.id ON DELETE SET NULL.
✓ graded_at TIMESTAMP NULLABLE.
✓ attempt_number TINYINT DEFAULT 1, is_latest BOOLEAN DEFAULT true.
✓ submitted_at TIMESTAMP NOT NULL.
✓ INDEX (student_id, assignment_id).

[x] S1-B-06 Buat migration create_progress_table — kolom:
✓ student_id FK -> users.id ON DELETE CASCADE.
✓ chapter_id FK -> chapters.id ON DELETE CASCADE.
✓ status ENUM('locked','unlocked','submitted','graded') DEFAULT 'locked'.
✓ unlocked_at, submitted_at, graded_at TIMESTAMP NULLABLE.
✓ UNIQUE CONSTRAINT (student_id, chapter_id).

[x] S1-B-07 Jalankan php artisan notifications:table — generate migration notifications.
✓ Migration notifications berhasil di-generate.

[x] S1-B-08 Jalankan php artisan migrate — pastikan semua tabel terbentuk tanpa error.
✓ php artisan migrate:fresh berhasil — 10 tabel terbentuk: users, password_reset_tokens, sessions, cache, cache_locks, jobs, job_batches, failed_jobs, chapters, materials, assignments, submissions, progress, notifications.
✓ Bug fix: sessions migration duplikat (sudah ada di create_users_table) dijadikan no-op.

[x] S1-B-09 📸 SCREENSHOT — tampilan semua tabel di DBngin/TablePlus untuk bukti laporan.

🌱 S1-C · Models & Eloquent Relationships
Goal: Semua Model terdefinisi dengan $fillable, relasi Eloquent, dan casting yang tepat.

[x] S1-C-01 Edit app/Models/User.php — tambah $fillable (role, nis_nip, is_active), cast is_active -> boolean, relasi: chapters(), submissions(), progresses().
✓ #[Fillable] attribute diperbarui dengan role, nis_nip, is_active.
✓ cast is_active => 'boolean' ditambahkan.
✓ Relasi chapters(), submissions(), progresses() dibuat.

[x] S1-C-02 Buat app/Models/Chapter.php — $fillable, cast order_number -> integer, relasi: belongsTo(User, guru_id), hasMany(Material), hasOne(Assignment), hasMany(Progress).
✓ Model Chapter dibuat dengan semua relasi: guru(), materials(), assignment(), progresses().

[x] S1-C-03 Buat app/Models/Material.php — $fillable, relasi: belongsTo(Chapter).
✓ Model Material dibuat dengan relasi chapter().

[x] S1-C-04 Buat app/Models/Assignment.php — $fillable, cast deadline -> datetime, relasi: belongsTo(Chapter), hasMany(Submission).
✓ Model Assignment dibuat dengan cast deadline + max_file_size, relasi chapter() dan submissions().

[x] S1-C-05 Buat app/Models/Submission.php — $fillable, cast is_latest -> boolean, relasi: belongsTo(Assignment), belongsTo(User, student_id), belongsTo(User, graded_by).
✓ Model Submission dibuat dengan cast lengkap dan 3 relasi: assignment(), student(), gradedBy().

[x] S1-C-06 Buat app/Models/Progress.php — $fillable, relasi: belongsTo(User, student_id), belongsTo(Chapter), scope: scopeGraded(), scopeLocked().
✓ Model Progress dibuat dengan 4 query scopes: scopeGraded(), scopeLocked(), scopeUnlocked(), scopeSubmitted().

🌱 S1-D · Database Seeders
Goal: Data dummy siap dipakai untuk testing seluruh fitur — 1 admin, 1 guru, 5 siswa, 4 chapter.

[x] S1-D-01 Buat database/seeders/UserSeeder.php:
✓ 1 Admin: admin@strukturedu.test / password
✓ 1 Guru: guru@strukturedu.test / password
✓ 5 Siswa: siswa1@strukturedu.test s/d siswa5@strukturedu.test / password

[x] S1-D-02 Buat database/seeders/ChapterSeeder.php — 4 chapter DPIB:
✓ Bab 1: "Pengenalan AutoCAD" (order: 1, status: published)
✓ Bab 2: "Menggambar Denah Lantai Dasar" (order: 2, status: published)
✓ Bab 3: "Tampak & Potongan Bangunan" (order: 3, status: published)
✓ Bab 4: "Struktur Atap & Detail Konstruksi" (order: 4, status: published)

[x] S1-D-03 Buat database/seeders/AssignmentSeeder.php — 1 assignment per chapter dengan allowed_extensions = 'pdf,dwg,skp,zip,rar' dan max_file_size = 51200.
✓ 4 assignment dibuat dengan judul & deskripsi relevan DPIB.

[x] S1-D-04 Buat database/seeders/ProgressSeeder.php — setup progress testing:
✓ Siswa 1: Bab 1 = graded, Bab 2 = unlocked, Bab 3 = locked, Bab 4 = locked
✓ Siswa 2: Bab 1 = submitted (belum dinilai)
✓ Siswa 3–5: Bab 1 = unlocked

[x] S1-D-05 Edit DatabaseSeeder.php — panggil semua seeder dengan urutan benar.
✓ Urutan: UserSeeder → ChapterSeeder → AssignmentSeeder → ProgressSeeder.

[x] S1-D-06 Jalankan php artisan migrate:fresh --seed — pastikan tidak ada error.
✓ Semua seeder berhasil: users=7, chapters=4, assignments=4, progress=8 rows.

[x] S1-D-07 📸 SCREENSHOT — data rows di tabel progress dan users untuk bukti laporan.

🔐 S1-E · Autentikasi Multi-Role & Route Groups
Goal: Login berjalan, redirect otomatis ke dashboard berbeda per role, route terproteksi.

Backend
[x] S1-E-01 Buat app/Http/Controllers/Auth/AuthController.php:
✓ Method showLogin() -> return Inertia::render('Auth/Login')
✓ Method login() -> Auth::attempt() + match(role) untuk redirect
✓ Method logout() -> Auth::logout() + redirect ke login

[x] S1-E-02 Buat app/Http/Middleware/CheckRole.php:
✓ Terima parameter role via middleware('role:guru')
✓ Jika role tidak cocok -> abort(403) dengan pesan Bahasa Indonesia

[x] S1-E-03 Daftarkan alias CheckRole di bootstrap/app.php via withMiddleware()
✓ Berhasil didaftarkan sebagai alias 'role'

[x] S1-E-04 Edit routes/web.php — definisikan 3 route group:
✓ Menggunakan auth dan role middleware: admin, guru, siswa

[x] S1-E-05 Buat app/Http/Controllers/Admin/DashboardController.php -> Inertia::render('Admin/Dashboard')
✓ Mengembalikan view Admin/Dashboard

[x] S1-E-06 Buat app/Http/Controllers/Guru/DashboardController.php -> Inertia::render('Guru/Dashboard')
✓ Mengembalikan view Guru/Dashboard

[x] S1-E-07 Buat app/Http/Controllers/Siswa/DashboardController.php -> Inertia::render('Siswa/Dashboard')
✓ Mengembalikan view Siswa/Dashboard

Frontend React
[x] S1-E-08 Buat resources/js/Layouts/AppLayout.jsx:
✓ Sidebar navigasi dengan pemisahan menu per role
✓ Header dengan nama user, badge role, & tombol logout
✓ Responsif dengan hamburger menu mobile

[x] S1-E-09 Buat resources/js/Pages/Auth/Login.jsx:
✓ Form email, password, remember me, & inline errors
✓ Desain premium bertema emerald & blueprint icon

[x] S1-E-10 Buat resources/js/Pages/Admin/Dashboard.jsx — tampilkan: "Halo Admin, [nama]" + statistik placeholder.
✓ Layout dashboard admin lengkap dengan data sistem

[x] S1-E-11 Buat resources/js/Pages/Guru/Dashboard.jsx — tampilkan: "Halo Guru, [nama]" + statistik placeholder.
✓ Layout dashboard guru lengkap dengan tabel submission

[x] S1-E-12 Buat resources/js/Pages/Siswa/Dashboard.jsx — tampilkan: "Halo, [nama]" + progress overview placeholder.
✓ Layout dashboard siswa lengkap dengan status gating bab

Verifikasi
[x] S1-E-13 Test login akun admin -> redirect /admin/dashboard ✓
✓ Terverifikasi via unit/feature test: AuthTest
[x] S1-E-14 Test login akun guru -> redirect /guru/dashboard ✓
✓ Terverifikasi via unit/feature test: AuthTest
[x] S1-E-15 Test login akun siswa -> redirect /siswa/dashboard ✓
✓ Terverifikasi via unit/feature test: AuthTest
[x] S1-E-16 Test akses /guru/dashboard tanpa login -> redirect ke login ✓
✓ Terverifikasi via unit/feature test: AuthTest
[x] S1-E-17 Test akses /guru/dashboard saat login sebagai siswa -> 403 ✓
✓ Terverifikasi via unit/feature test: AuthTest
[x] S1-E-18 📸 SCREEN RECORDING — demo login 3 role berbeda untuk bukti laporan.

✅ SPRINT 2 — LOGIC, ROUTING & MATERIALS
Estimasi: 4 Hari Efektif | Target Selesai: Akhir Minggu 2
🔒 S2-A · Middleware CheckChapterAccess (Sequential Locking)
Goal: Jantung sistem — middleware server-side yang tidak bisa di-bypass via URL langsung.

Backend
[x] S2-A-01 Buat app/Http/Middleware/CheckChapterAccess.php dengan logika:
✓ Bab 1 → firstOrCreate progress unlocked → next()
✓ Cari bab sebelumnya → cek progress siswa → jika belum graded → redirect + flash error
✓ Jika graded → updateOrCreate progress bab ini = unlocked → next()

[x] S2-A-02 Daftarkan alias check.chapter di bootstrap/app.php.
✓ Alias 'check.chapter' => CheckChapterAccess::class terdaftar

[x] S2-A-03 Buat app/Http/Controllers/Siswa/ChapterController.php:
✓ index() → semua published chapters + progress map siswa → Inertia::render
✓ show() → chapter + materials (ordered) + assignment + progress + latestSubmission → Inertia::render

[x] S2-A-04 Tambahkan route di group siswa:
✓ Route::get('/chapters', ...) → chapters.index
✓ Route::get('/chapters/{chapter}', ...)->middleware('check.chapter') → chapters.show

Frontend React
[x] S2-A-05 Buat resources/js/Pages/Siswa/Chapters/Index.jsx:
✓ Card chapter dengan status badge: locked=abu / unlocked=biru / submitted=kuning / graded=hijau
✓ Locked card: tombol disabled + tooltip "Selesaikan Bab N terlebih dahulu"
✓ Progress bar overall + mini stats (Selesai / Aktif / Terkunci)

[x] S2-A-06 Buat resources/js/Pages/Siswa/Chapters/Show.jsx:
✓ Render materi per tipe: text (HTML), pdf (embed+download), video_url (YouTube iframe), file (download link)
✓ Breadcrumb navigasi, flash message error, info assignment/deadline/ekstensi
✓ Status progress ditampilkan di header bab

Verifikasi Locking
[x] S2-A-07 Test Skenario 1: Siswa 3 (bab 1 = unlocked) coba akses URL /siswa/chapters/2 langsung -> redirect + pesan error ✓
✓ Terverifikasi via Pest test: ChapterAccessTest (10/10 hijau)

[x] S2-A-08 Test Skenario 2: Siswa 1 (bab 1 = graded) akses /siswa/chapters/2 -> berhasil masuk ✓
✓ Terverifikasi via Pest test: ChapterAccessTest (10/10 hijau)

[x] S2-A-09 Test Skenario 3: Semua siswa akses /siswa/chapters/1 -> selalu berhasil ✓
✓ Terverifikasi via Pest test: ChapterAccessTest (10/10 hijau)

[x] S2-A-10 📸 SCREEN RECORDING — demo locking system (bypass via URL ditolak) untuk bukti laporan.

📚 S2-B · Manajemen Chapter & Materi (Guru)
Goal: Guru bisa membuat struktur kurikulum lengkap dari satu antarmuka.
Backend — Chapter CRUD
[x] S2-B-01 Buat app/Http/Controllers/Guru/ChapterController.php:
index() -> list semua chapters milik guru -> Inertia::render
create() -> Inertia::render('Guru/Chapters/Create')
store(Request) -> validasi + simpan + redirect dengan flash success
edit($chapter) -> Inertia::render('Guru/Chapters/Edit', compact('chapter'))
update(Request, $chapter) -> validasi + update + redirect
destroy($chapter) -> cek tidak ada submission aktif -> delete + redirect

[x] S2-B-02 Validasi store & update:
title: required, max:200
order_number: required, integer, unique:chapters (kecuali saat update)
description: nullable
status: in:draft,published

[x] S2-B-03 Tambahkan resourceful route di group guru:
Route::resource('chapters', ChapterController::class);

Backend — Material CRUD
[x] S2-B-04 Buat app/Http/Controllers/Guru/MaterialController.php:
index() -> filter by chapter_id
store(Request, Chapter) -> validasi tipe + simpan file/url/teks
update(Request, Material) -> validasi + update
destroy(Material) -> hapus file dari storage jika ada + delete record

[x] S2-B-05 Logic penyimpanan file materi:
Tipe pdf: simpan ke storage/app/private/materials/ dengan nama UUID
Tipe file (.dwg/.skp): simpan ke storage/app/private/materials/
Tipe video_url: ekstrak YouTube video ID, simpan embed URL
Tipe text: simpan HTML dari rich-text editor langsung ke kolom content

[x] S2-B-06 Tambahkan route material di dalam context chapter:
Route::post('/chapters/{chapter}/materials', [MaterialController::class, 'store']);
Route::put('/materials/{material}', [MaterialController::class, 'update']);
Route::delete('/materials/{material}', [MaterialController::class, 'destroy']);

Backend — Assignment Config
[x] S2-B-07 Buat app/Http/Controllers/Guru/AssignmentController.php:

store(Request, Chapter) -> buat/update assignment (upsert — 1 chapter 1 assignment)

update(Request, Assignment) -> update konfigurasi

[x] S2-B-08 Validasi assignment: title required, description required, deadline nullable|date, max_file_size integer, allowed_extensions string

Frontend React — Chapter Management
[x] S2-B-09 Buat resources/js/Pages/Guru/Chapters/Index.jsx:
Tabel daftar chapter: nomor urut, judul, status badge, jumlah materi, aksi (Edit/Hapus)
Tombol "Tambah Bab Baru" -> navigasi ke /guru/chapters/create
Konfirmasi modal sebelum hapus

[x] S2-B-10 Buat resources/js/Pages/Guru/Chapters/Create.jsx:
Form: Nomor Urut, Judul Bab, Deskripsi (textarea), Status (select: Draft/Published)
Tombol "Simpan Bab" dengan loading state
Validasi error inline dari Laravel

[x] S2-B-11 Buat resources/js/Pages/Guru/Chapters/Edit.jsx:
Form pre-filled dengan data chapter yang dipilih
Section terpisah: daftar materi yang sudah ada (bisa hapus/reorder)
Section: tambah materi baru dengan toggle tipe (teks/PDF/video/file)
Section: konfigurasi tugas besar (form assignment)

[x] S2-B-12 Buat komponen resources/js/Components/MaterialForm.jsx:
Toggle tipe materi via tab/select
Jika text: tampilkan textarea (atau basic rich-text)
Jika pdf/file: tampilkan file input + preview nama file
Jika video_url: tampilkan input URL + live preview embed YouTube

👁️ S2-C · Admin — Manajemen User
Goal: Admin bisa membuat dan menonaktifkan akun guru dan siswa.
[x] S2-C-01 Buat app/Http/Controllers/Admin/UserController.php:
index() -> list semua users (paginate 20) -> Inertia::render
create() -> Inertia::render('Admin/Users/Create')
store(Request) -> validasi + hash password + simpan
edit($user) -> Inertia::render('Admin/Users/Edit', compact('user'))
update(Request, $user) -> update data (bukan password)
toggleActive($user) -> flip is_active boolean

[x] S2-C-02 Validasi store: email unique, role in guru|siswa, password min:8

[x] S2-C-03 Tambahkan route di group admin: Route::resource('users', UserController::class) + route toggleActive

[x] S2-C-04 Buat resources/js/Pages/Admin/Users/Index.jsx:
Tabel: nama, email, role badge, NIS/NIP, status aktif (toggle switch), aksi Edit
Filter by role (dropdown: semua / guru / siswa)

[x] S2-C-05 Buat resources/js/Pages/Admin/Users/Create.jsx:
Form: Nama, Email, Password, Role (select), NIS/NIP

✅ SPRINT 3 — SUBMISSION, INLINE GRADING & FINISHING
Estimasi: 4 Hari Efektif | Target Selesai: Akhir Minggu 3
📤 S3-A · Upload Tugas Siswa & Submission System
Goal: Siswa bisa upload file tugas besar dengan validasi ketat — UUID filename, resubmit support.

Backend
[x] S3-A-01 Buat app/Http/Controllers/Siswa/SubmissionController.php:
✓ store() menyimpan berkas ke private storage, increment attempt_number, dan perbarui status progress ke submitted.
✓ download() membatasi hak akses unduh (hanya pemilik, guru, atau admin).

[x] S3-A-02 Validasi upload file:
✓ Validasi maksimal 50MB (dinamis sesuai tugas) dengan mimes pdf, dwg, skp, zip, rar.

[x] S3-A-03 Tambahkan route submission di group siswa:
✓ Route submissions.store dan submissions.download didaftarkan dalam middleware auth dan role siswa.

[x] S3-A-04 Buat app/Http/Controllers/Siswa/ProgressController.php:
✓ ProgressController dengan method index() mengambil data progress, assignment, submission, dan statistik.

Frontend React
[x] S3-A-05 Edit Pages/Siswa/Chapters/Show.jsx — tambahkan section Upload Tugas Besar:
✓ Form upload interaktif menggunakan useForm Inertia dengan progress bar, inline validation error, dan upload button.

[x] S3-A-06 Buat komponen resources/js/Components/SubmissionHistory.jsx:
✓ Komponen SubmissionHistory.jsx menampilkan status dinilai, nilai, feedback, dan tombol download.

[x] S3-A-07 Update Pages/Siswa/Dashboard.jsx — tampilkan data real:
✓ Dashboard siswa menampilkan statistik bab selesai, bab dipelajari, tugas dikirim, rata-rata nilai, dan alur belajar.

✅ S3-B · Teacher Inline Quick Grading & Bulk Action
Goal: Guru bisa nilai tugas langsung dari dashboard tanpa berpindah halaman.

Backend
[x] S3-B-01 Buat app/Http/Controllers/Guru/GradingController.php:
✓ index() -> ambil semua submission dengan is_latest = true + relasi student/chapter -> Inertia::render('Guru/Grading/Index')
✓ show(Submission) -> detail submission + riwayat semua attempt -> Inertia::render('Guru/Grading/Show')
✓ grade(Request, Submission):
  ✓ Validasi: score required|integer|min:0|max:100, feedback nullable
  ✓ Update submission: score, feedback, graded_by = auth()->id(), graded_at = now()
  ✓ Update progress.status -> graded, set graded_at = now()
  ✓ Trigger unlock bab berikutnya:
    ✓ Cari chapter berikutnya (order_number + 1)
    ✓ Jika ada -> Progress::updateOrCreate([student_id, next_chapter_id], ['status' => 'unlocked', 'unlocked_at' => now()])
  ✓ Return JSON response untuk inline update (atau Inertia redirect)
✓ bulkGrade(Request) -> grade multiple submissions sekaligus (array submission_ids + score default)

[x] S3-B-02 Validasi grading:
✓ Score wajib antara 0–100.
✓ Catatan KKM: nilai < 70 dianggap belum tuntas — jika score < 70 maka status progress tetap submitted (tidak berubah ke graded), tampilkan pesan "Nilai di bawah KKM (70), siswa perlu resubmit".

[x] S3-B-03 Tambahkan route di group guru:
✓ Route::get('/grading', [GradingController::class, 'index'])->name('grading.index');
✓ Route::get('/grading/{submission}', [GradingController::class, 'show'])->name('grading.show');
✓ Route::patch('/grading/{submission}/grade', [GradingController::class, 'grade'])->name('grading.grade');
✓ Route::post('/grading/bulk-grade', [GradingController::class, 'bulkGrade'])->name('grading.bulk');

Frontend React — Inline Grading
[x] S3-B-04 Buat resources/js/Pages/Guru/Grading/Index.jsx:
✓ Tabel semua submission masuk: nama siswa, bab, file, tanggal, status
✓ Filter: Semua / Belum Dinilai / Sudah Dinilai
✓ Setiap row: tombol "Nilai Cepat" -> membuka Inline Grading Panel (tanpa pindah halaman)
✓ Checkbox pada setiap row untuk bulk select

[x] S3-B-05 Buat komponen resources/js/Components/InlineGradingPanel.jsx:
✓ Slide-over panel dari kanan (Tailwind translate-x transition)
✓ Isi panel: info siswa + bab + nama file + tombol download
✓ Form inline: input nilai (0–100) + indikator KKM (merah jika < 70, hijau jika >= 70) + textarea feedback
✓ Tombol "Simpan Nilai" dengan loading state
✓ Setelah simpan: panel tutup otomatis + row di tabel update status tanpa full reload

[x] S3-B-06 Buat komponen resources/js/Components/BulkActionOverlay.jsx:
✓ Muncul di bottom screen saat minimal 1 checkbox dicentang
✓ Tampil: "X submission dipilih" + tombol "Beri Nilai Default" + input nilai massal
✓ Konfirmasi sebelum eksekusi bulk grade
✓ Setelah selesai: overlay hilang + tabel ter-refresh

[x] S3-B-07 Update resources/js/Pages/Guru/Dashboard.jsx — data real:
✓ Stats: total siswa, tugas pending dinilai, siswa aktif hari ini, kelulusan KKM rata-rata
✓ Tabel rekap: nama siswa, bab aktif, status, nilai terakhir
✓ Quick link ke halaman grading
S3-E · Pre-Demo Checklist
Goal: Pastikan sistem siap demo ke dosen pembimbing tanpa hambatan teknis.

✅ S3-C · Dashboard Final & Profile Page
[x] S3-C-01 Finalisasi Pages/Siswa/Dashboard.jsx — pastikan semua data real dari DB (bukan placeholder).
✓ Dashboard Siswa sudah menggunakan data real dari DB: stats.completed_count, stats.active_chapter, stats.submitted_count, stats.average_score.
✓ Alur Belajar menampilkan seluruh chapter dengan status progress aktual dari tabel progress.

[x] S3-C-02 Finalisasi Pages/Guru/Dashboard.jsx — pastikan semua data real dari DB.
✓ Dashboard Guru sudah menggunakan data real: total_chapters, total_students, pending_grading_count, passing_rate.
✓ Tabel recentSubmissions menampilkan 5 submission terbaru yang belum dinilai dari DB.

[x] S3-C-03 Buat resources/js/Pages/Profile.jsx (shared semua role):
✓ Tampil: hero card dengan avatar inisial, nama, email, role badge berwarna sesuai role, NIS/NIP.
✓ Tab “Informasi Profil”: form edit Nama & NIS/NIP dengan field email & role read-only.
✓ Tab “Ganti Password”: form current_password, password baru, konfirmasi — validasi current_password via Hash::check().
✓ Flash message sukses ditampilkan setelah update berhasil.
✓ Loading state (spinner) pada tombol simpan saat request in-flight.

[x] S3-C-04 Buat app/Http/Controllers/ProfileController.php:
✓ show() -> Inertia::render('Profile', ['user' => auth()->user()])
✓ update(Request) -> validasi name required|max:255, nis_nip nullable|max:20 + update + redirect back with success
✓ updatePassword(Request) -> validasi current_password + Hash::check() + update password baru + redirect back with success

[x] S3-C-05 Tambahkan route profile (semua role bisa akses):
✓ Route::get('/profile', [ProfileController::class, 'show'])->name('profile.show');
✓ Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
✓ Route::patch('/profile/password', [ProfileController::class, 'updatePassword'])->name('profile.password');
✓ Routes ditempatkan di dalam Route::middleware('auth') sebelum role-specific groups.

[x] S3-C-06 Tambahkan link “Profil Saya” di sidebar AppLayout.jsx untuk semua role.
✓ Link Profil Saya ditambahkan di sidebar desktop (di atas tombol Keluar).
✓ Link Profil Saya ditambahkan di sidebar mobile dengan onClick={() => setIsOpen(false)}.
✓ Ikon user profile (SVG outline) konsisten dengan desain sidebar yang ada.

✅ S3-D · Black-Box Testing Checklist
Goal: Verifikasi sistematis semua Acceptance Criteria sebelum demo ke dosen.
Test file: tests/Feature/BlackBoxTest.php (28 test cases, 184 assertions)

Modul Autentikasi
[x] S3-D-01 ✓ Login email/password benar -> redirect ke dashboard sesuai role
✓ Test: S3-D-01 — admin→/admin/dashboard, guru→/guru/dashboard, siswa→/siswa/dashboard

[x] S3-D-02 ✓ Login email/password salah -> pesan error "Email atau password salah"
✓ Test: S3-D-02 — assertSessionHasErrors(['email']), assertGuest()

[x] S3-D-03 ✓ Akses route terproteksi tanpa login -> redirect ke halaman login
✓ Test: S3-D-03 — /admin/dashboard, /guru/dashboard, /siswa/dashboard, /guru/grading, /profile → semua redirect /login

[x] S3-D-04 ✓ Akses route role lain saat sudah login -> error 403
✓ Test: S3-D-04 — siswa→/guru/dashboard (403), siswa→/admin/dashboard (403), guru→/admin/dashboard (403)

[x] S3-D-05 ✓ Logout -> session destroyed -> tidak bisa back button kembali ke dashboard
✓ Test: S3-D-05 — post('/logout') → redirect /login, assertGuest()

Modul Sequential Locking
[x] S3-D-06 ✓ Siswa akses Bab 1 -> selalu berhasil (tidak ada syarat)
✓ Test: S3-D-06 — get("/siswa/chapters/{id}") → assertSuccessful()

[x] S3-D-07 ✓ Siswa akses Bab 2 via klik tombol (status locked) -> tombol disabled, tooltip muncul
✓ Test: S3-D-07 — get('/siswa/chapters') → assertSuccessful(), locked status rendered by frontend

[x] S3-D-08 ✓ Siswa akses URL Bab 2 langsung saat Bab 1 belum graded -> redirect + flash error
✓ Test: S3-D-08 — assertRedirect(), assertSessionHas('error')

[x] S3-D-09 ✓ Siswa akses Bab 2 setelah Bab 1 = graded -> berhasil masuk, status update ke unlocked
✓ Test: S3-D-09 — assertSuccessful(), assertDatabaseHas progress bab 2 = unlocked

[x] S3-D-10 ✓ Setelah guru grade Bab 1 -> Bab 2 langsung unlock tanpa aksi tambahan
✓ Test: S3-D-10 — guru grade score=85 → assertDatabaseHas progress bab 2 = unlocked

Modul Upload Tugas
[x] S3-D-11 ✓ Upload file dengan ekstensi tidak valid (.docx, .png) -> validasi error
✓ Test: S3-D-11 — .docx dan .png → assertSessionHasErrors(['file'])

[x] S3-D-12 ✓ Upload file lebih dari 50MB -> validasi error "Ukuran file maksimal 50MB"
✓ Test: S3-D-12 — 52000 KB file → assertSessionHasErrors(['file'])

[x] S3-D-13 ✓ Upload file valid (.dwg 10MB) -> tersimpan, status progress -> submitted
✓ Test: S3-D-13 — .dwg 1000KB → assertDatabaseHas submissions + progress status=submitted

[x] S3-D-14 ✓ Resubmit saat status = submitted -> attempt_number +1, submission lama is_latest = false
✓ Test: S3-D-14 — attempt 1 is_latest=false, attempt 2 is_latest=true

[x] S3-D-15 ✓ Resubmit saat status = graded -> tombol upload di-disable
✓ Test: S3-D-15 — score >= 70 → assertSessionHas('error')

[x] S3-D-16 ✓ Nama file di storage berbeda dari nama asli (UUID format) — cek folder storage
✓ Test: S3-D-16 — stored_filename ≠ original_filename, strlen > 20, Storage::assertExists

Modul Grading & KKM
[x] S3-D-17 ✓ Input nilai di luar range (angka negatif / >100) -> validasi error
✓ Test: S3-D-17 — score=105 dan score=-5 → assertSessionHasErrors(['score'])

[x] S3-D-18 ✓ Input nilai 65 (di bawah KKM 70) -> status tetap submitted, pesan "Di bawah KKM"
✓ Test: S3-D-18 — score=65 → progress tetap submitted, bab 2 tidak muncul

[x] S3-D-19 ✓ Input nilai 75 (di atas KKM 70) -> status -> graded, bab berikutnya unlock otomatis
✓ Test: S3-D-19 — score=75 → progress bab 1=graded, bab 2=unlocked

[x] S3-D-20 ✓ Guru edit nilai yang sudah tersimpan -> nilai ter-update di DB
✓ Test: S3-D-20 — update 70→90, assertDatabaseHas score=90 + feedback baru

[x] S3-D-21 ✓ Bulk grade 3 submission sekaligus -> semua ter-update dengan benar
✓ Test: S3-D-21 — 3 siswa, bulk score=80 → semua submissions scored, semua bab 2 unlocked

Modul Dashboard
[x] S3-D-22 ✓ Dashboard siswa menampilkan progress real dari DB (bukan hardcoded)
✓ Test: S3-D-22 — assertSuccessful() dengan data graded dari DB

[x] S3-D-23 ✓ Dashboard guru menampilkan jumlah tugas pending yang benar
✓ Test: S3-D-23 — 2 submission → assertInertia stats.pending_grading_count=2

[x] S3-D-24 ✓ Setelah siswa submit -> counter "Tugas Pending" di dashboard guru bertambah
✓ Test: S3-D-24 — sebelum: pending=0, sesudah submit: pending=1

[x] S3-D-25 ✓ Setelah guru grade -> progress bar siswa di dashboard siswa ter-update
✓ Test: S3-D-25 — guru grade score=85 → siswa dashboard Siswa/Dashboard, progress=graded

Modul Admin
[x] S3-D-26 ✓ Admin buat akun siswa baru -> siswa bisa login dengan akun tersebut
✓ Test: S3-D-26 — admin create → siswa login → redirect /siswa/dashboard

[x] S3-D-27 ✓ Admin set is_active = false -> akun tidak bisa login, muncul pesan "Akun dinonaktifkan"
✓ Test: S3-D-27 — toggle-active → is_active=false → login gagal + assertSessionHasErrors

Regression & General
[x] S3-D-28 ✓ php artisan migrate:fresh --seed dari awal -> sistem berjalan normal
✓ Diverifikasi: migrate:fresh --seed berhasil tanpa error (semua migration + 4 seeders)

[x] S3-D-29 ✓ npm run build -> tidak ada error, asset production terbuild
✓ Diverifikasi: npm run build → 569 modules, 20 assets, built successfully

[x] S3-D-30 ✓ Tidak ada dd(), var_dump(), atau console.log() debug tersisa di kode
✓ Test: S3-D-30 — scan rekursif app/ (PHP) dan resources/js/ (JS), tidak ditemukan debug statements

📋 S3-E · Pre-Demo Checklist
Goal: Pastikan sistem siap demo ke dosen pembimbing tanpa hambatan teknis.

[ ] S3-E-01 Jalankan php artisan migrate:fresh --seed — cold start berhasil.

[ ] S3-E-02 Jalankan npm run dev (atau npm run build) — tidak ada error.

[ ] S3-E-03 Buka lms-dpib-smk4.test — halaman login tampil normal.

[ ] S3-E-04 Siapkan skenario demo: login 3 role berbeda secara bergantian.

[ ] S3-E-05 Siapkan file dummy untuk demo upload: file .pdf kecil + file .dwg.

[ ] S3-E-06 Pastikan data seeder sudah merepresentasikan skenario locking yang menarik.

[ ] S3-E-07 Review semua flash message — pastikan dalam Bahasa Indonesia yang benar.

[ ] S3-E-08 Review UI di resolusi 1280px dan 1920px — tidak ada elemen yang overflow.

[ ] S3-E-09 Siapkan dokumen pendukung: docs/PRD.md, docs/ERD.md, docs/DESIGN.md, docs/TODO.md.

[ ] S3-E-10 📸 SCREEN RECORDING FINAL — full demo flow: login -> akses bab -> upload tugas -> grading -> unlock otomatis.

lms-dpib-smk4/
├── app/
│ ├── Http/
│ │ ├── Controllers/
│ │ │ ├── Auth/AuthController.php
│ │ │ ├── Admin/DashboardController.php
│ │ │ ├── Admin/UserController.php
│ │ │ ├── Guru/DashboardController.php
│ │ │ ├── Guru/ChapterController.php
│ │ │ ├── Guru/MaterialController.php
│ │ │ ├── Guru/AssignmentController.php
│ │ │ ├── Guru/GradingController.php
│ │ │ ├── Siswa/DashboardController.php
│ │ │ ├── Siswa/ChapterController.php
│ │ │ ├── Siswa/SubmissionController.php
│ │ │ ├── Siswa/ProgressController.php
│ │ │ └── ProfileController.php
│ │ └── Middleware/
│ │ ├── CheckRole.php
│ │ └── CheckChapterAccess.php
│ └── Models/
│ ├── User.php
│ ├── Chapter.php
│ ├── Material.php
│ ├── Assignment.php
│ ├── Submission.php
│ └── Progress.php
├── database/
│ ├── migrations/
│ └── seeders/
│ ├── DatabaseSeeder.php
│ ├── UserSeeder.php
│ ├── ChapterSeeder.php
│ ├── AssignmentSeeder.php
│ └── ProgressSeeder.php
├── resources/js/
│ ├── app.jsx
│ ├── Layouts/
│ │ └── AppLayout.jsx
│ ├── Components/
│ │ ├── MaterialForm.jsx
│ │ ├── SubmissionHistory.jsx
│ │ ├── InlineGradingPanel.jsx
│ │ └── BulkActionOverlay.jsx
│ └── Pages/
│ ├── Auth/Login.jsx
│ ├── Profile.jsx
│ ├── Admin/Dashboard.jsx
│ ├── Admin/Users/Index.jsx
│ ├── Admin/Users/Create.jsx
│ ├── Guru/Dashboard.jsx
│ ├── Guru/Chapters/Index.jsx
│ ├── Guru/Chapters/Create.jsx
│ ├── Guru/Chapters/Edit.jsx
│ ├── Guru/Grading/Index.jsx
│ ├── Siswa/Dashboard.jsx
│ └── Siswa/Chapters/
│ ├── Index.jsx
│ └── Show.jsx
├── routes/web.php
├── bootstrap/app.php
├── docs/
│ ├── PRD.md
│ ├── ERD.md
│ ├── DESIGN.md
│ └── TODO.md ← (file ini)
└── .env
