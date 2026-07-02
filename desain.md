# Spesifikasi Desain StrukturEdu - Vocational Mastery LMS

## 1. Ringkasan Proyek
**Nama Proyek:** StrukturEdu
**Visi:** Sistem Manajemen Pembelajaran (LMS) berbasis Mastery-Gated untuk sekolah menengah kejuruan (SMK) fokus pada kompetensi Teknik Konstruksi dan Perumahan / Desain Pemodelan dan Informasi Bangunan (DPIB) di SMK Negeri 4 Sukoharjo.
**Estetika:** Modern SaaS, Profesional, Engineering-focused, Bersih.

---

## 2. Identitas Visual (Design Tokens)w
- **Primary Color:** `#065f46` (Dark Emerald Green) - Digunakan untuk brand identity, primary actions, dan success states.
- **Background:** `#f8fafc` (Slate 100) - Memberikan kesan bersih, luas, dan fokus pada konten pembelajaran.
- **Typography:** Inter (Sans-serif) - Dipilih karena keterbacaannya yang tinggi pada diagram teknis, teks modul, dan data tabel analitik.
- **Border Radius:** `ROUND_EIGHT` (8px) - Konsisten diterapkan pada komponen kartu (cards), field input, dan tombol aksi.

---

## 3. Arsitektur Antarmuka (Screens)

### 3.1. Halaman Login (Authentication)
- **Tujuan:** Akses masuk tunggal terpusat untuk multi-role (Siswa, Guru, Admin).
- **Komponen Utama:**
  - Card container terpusat dengan efek soft shadow di atas background Slate.
  - Logo resmi StrukturEdu dengan sub-teks nama institusi (SMK N 4 Sukoharjo).
  - Fitur "Show/Hide" password menggunakan ikon mata untuk kemudahan akses pengguna.
  - Kotak indikator informasi di bagian bawah yang menegaskan adanya deteksi role otomatis berbasis kredensial akun saat login (tanpa input role manual).

### 3.2. Dashboard Siswa (Student Dashboard)
- **Konsep:** Sequential Learning (Belajar Berurutan Mandiri).
- **Fitur Utama:**
  - **Learning Stack:** Kartu baris modul kompetensi dengan state dinamis yang mewakili kondisi data riil (*Lulus*, *Sedang Dikerjakan*, *Terkunci*).
  - **Mastery Gate:** Gerbang pembatas rute di mana bab selanjutnya otomatis terkunci sebelum bab yang aktif diselesaikan dan dinilai lulus oleh pengajar.
  - **UX Helper:** Ikon informasi lingkaran `[i]` berupa tooltip edukatif di atas tombol modul yang terkunci untuk meminimalisasi kebingungan siswa mengenai syarat pembukaan bab.
  - **Statistik Belajar:** Widget horizontal di bagian bawah yang menampilkan visualisasi data Rata-rata Skor, Waktu Belajar mingguan, dan Peringkat Kelas siswa.

### 3.3. Daftar Mata Pelajaran (My Courses)
- **Tujuan:** Katalog pusat modul kompetensi keahlian dan arsip referensi cetak biru.
- **Komponen Utama:**
  - Kartu kursus visual dengan thumbnail bertema gambar teknik engineering (denah fondasi, potongan struktur).
  - Progres bar real-time yang menunjukkan akumulasi persentase pemenuhan kompetensi per mata pelajaran.
  - Ringkasan capaian vokasi (jumlah modul selesai, menunggu validasi, dan dokumen arsip eksternal).

### 3.4. Penyerahan Tugas (Assignment Submission)
- **Tujuan:** Wadah pengumpulan berkas proyek kerja teknik sipil arsitektur.
- **Fitur Utama:**
  - **Dropzone Interaktif:** Area drag-and-drop dokumen yang luas dengan aksen border garis putus-putus (*dashed*).
  - **File Validation:** Jajaran badge indikator visual penanda format file yang diizinkan sistem secara ketat.
  - **Status Tracker:** Bar informasi statis di sisi bawah kontainer untuk melacak status peninjauan berkas secara real-time.

### 3.4.a. Logika Validasi & Aturan Kelulusan (Mastery Gating Rules)
- **Kriteria Kelulusan:** Nilai batas minimal Kriteria Ketercapaian Tujuan Pembelajaran (KKM Vokasi) untuk membuka bab berikutnya adalah **70**.
- **Logika Sistem:** - Jika `score` $\ge$ 70 $\rightarrow$ State Bab berubah menjadi `graded/passed` $\rightarrow$ Gembok Bab $N+1$ Terbuka otomatis.
  - Jika `score` < 70 $\rightarrow$ State Bab kembali ke `unlocked/remedial` $\rightarrow$ Gembok Bab $N+1$ Tetap Terkunci, form di sisi siswa terbuka kembali untuk melakukan *resubmit* berkas perbaikan baru.
- **Validasi Berkas:** Limitasi ukuran file unggahan maksimal dibatasi sebesar **50MB** guna mengakomodasi berkas gambar CAD berat, dengan pembatasan tipe ekstensi ketat melalui backend: `mimes:dwg,skp,pdf,zip`.
- **Riwayat Submission (Resubmit Support):** Siswa memiliki hak penuh untuk mengunggah ulang file berkas (*overwrite*) secara bebas untuk memperbaiki kesalahan pilih dokumen selama status penilaian dari guru masih dalam posisi `submitted` (belum dinilai).

### 3.5. Dashboard Guru (Monitoring & Grading)
- **Tujuan:** Pusat monitoring keaktifan kelas dan manajemen penilaian tugas siswa secara efisien tanpa memuat ulang halaman (*no refresh*).
- **Fitur Utama:**
  - **Stat Cards:** Panel metrik ringkasan cepat untuk memantau jumlah Siswa Aktif, Tingkat Kelulusan, Rata-rata Nilai Kelas, dan Jumlah Tugas Menunggu Diperiksa.
  - **Data Table:** Grid tabel siswa yang dilengkapi kontrol filter *"Tampilkan Belum Dinilai Saja"* dan fungsionalitas **Inline Quick Grading** (kotak input nilai numerik langsung beserta ikon simpan cepat disket di dalam baris sel tabel).
  - **Bulk Action Panel:** Panel melayang (*floating alert bar*) di kanan bawah yang otomatis aktif mendeteksi baris checkbox terpilih untuk menembakkan nilai massal secara instan pada kelompok siswa tertentu.

### 3.6. Manajemen Profil (User Profile)
- **Tujuan:** Pengaturan kredensial data pribadi dan enkripsi keamanan akun pengguna.
- **Komponen Utama:**
  - **Two-Column Layout:** Distribusi dua kolom seimbang; foto profil/avatar melingkar beserta statistik akumulasi belajar di kolom kiri, dan form konfigurasi di kolom kanan.
  - **Read-only Fields:** Input Nomor Induk Siswa (NIS) dan Nama Lengkap dikunci rapat (*disabled/read-only state*) untuk menjaga integritas keabsahan data resmi dari basis data sekolah.
  - **Security Section:** Form penggantian kata sandi dengan teks instruksi batasan minimal 8 karakter yang mencakup kombinasi huruf dan angka keamanan optimal.

---

## 4. Sistem Interaksi & Animasi
- **Staggered Entrance:** Transisi elemen visual yang muncul secara berurutan saat halaman SPA dimuat guna memberikan efek transisi yang halus (Slide up & Fade in).
- **Tactile Feedback:** Efek visual hover state pada kartu kompetensi (scale-up 102%) dan perubahan warna penekanan (*press state*) aktif pada tombol utama.
- **Dynamic Counters:** Animasi pergerakan pengisian progress bar dari 0% menuju nilai aktual saat komponen dirender oleh React.
- **Attention Cues:** Efek pulse lembut pada ikon dropzone area unggah berkas dan lingkaran alert badge notifikasi.

---

## 5. Komponen Global (Shared Components)
- **TopNavBar:** Berisi bilah pencarian modul, ikon lonceng notifikasi, dan menu dropdown navigasi profil.
- **SideNavBar:** Menu navigasi utama vertikal (Dashboard, Assignments, My Courses, Profile) dengan batas bawah untuk tombol pengaturan dan logout sistem.
- **Footer:** Catatan kaki institusi bertuliskan *"Engineering Excellence & Hak Cipta Terpelihara"*.
- **State & Session Handling:** Seluruh data sesi autentikasi pengguna (`auth.user`) dikirim secara global dari backend Laravel melalui *Inertia Share Page Props* sehingga komponen `TopNavBar` dan `SideNavBar` dapat merender nama pengguna secara dinamis dan konsisten di setiap rute halaman SPA.