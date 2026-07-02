# Entity Relationship Diagram (ERD) - StrukturEdu

Dokumen ini mendeskripsikan struktur basis data StrukturEdu LMS beserta relasi antarentitas menggunakan diagram Mermaid.

## 1. Diagram ERD (Mermaid)

```mermaid
erDiagram
    USERS {
        bigint id PK
        string name
        string email UK
        string password
        string role "admin, guru, siswa"
        string nis_nip UK "nullable"
        boolean is_active
        datetime email_verified_at "nullable"
        string remember_token "nullable"
        timestamp created_at
        timestamp updated_at
    }

    CHAPTERS {
        bigint id PK
        bigint guru_id FK "users.id"
        string title
        text description
        integer order_number
        string status "draft, published"
        timestamp created_at
        timestamp updated_at
    }

    MATERIALS {
        bigint id PK
        bigint chapter_id FK "chapters.id"
        string title
        text description "nullable"
        string file_path
        integer file_size "KB"
        string file_extension
        timestamp created_at
        timestamp updated_at
    }

    ASSIGNMENTS {
        bigint id PK
        bigint chapter_id FK "chapters.id"
        string title
        text description
        datetime deadline "nullable"
        integer max_file_size "KB"
        string allowed_extensions
        timestamp created_at
        timestamp updated_at
    }

    SUBMISSIONS {
        bigint id PK
        bigint assignment_id FK "assignments.id"
        bigint student_id FK "users.id"
        string original_filename
        string stored_filename
        string file_path
        integer file_size "KB"
        string file_extension
        tinyint score "nullable"
        text feedback "nullable"
        bigint graded_by FK "users.id, nullable"
        timestamp graded_at "nullable"
        tinyint attempt_number
        boolean is_latest
        timestamp submitted_at
        timestamp created_at
        timestamp updated_at
    }

    PROGRESS {
        bigint id PK
        bigint student_id FK "users.id"
        bigint chapter_id FK "chapters.id"
        string status "locked, unlocked, submitted, graded"
        timestamp unlocked_at "nullable"
        timestamp submitted_at "nullable"
        timestamp graded_at "nullable"
        timestamp created_at
        timestamp updated_at
    }

    USERS ||--o{ CHAPTERS : "mengajar/mengampu"
    USERS ||--o{ SUBMISSIONS : "mengumpulkan"
    USERS ||--o{ PROGRESS : "memiliki"
    USERS ||--o{ SUBMISSIONS : "menilai (graded_by)"
    
    CHAPTERS ||--o{ MATERIALS : "memiliki"
    CHAPTERS ||--|| ASSIGNMENTS : "memiliki"
    CHAPTERS ||--o{ PROGRESS : "dilacak"

    ASSIGNMENTS ||--o{ SUBMISSIONS : "memiliki"
```

## 2. Penjelasan Relasi Entitas

1. **Users & Chapters (1:N)**
   - Seorang Guru (`users.role = 'guru'`) dapat mengampu banyak Bab (`chapters`). Setiap Bab didefinisikan oleh satu guru pengampu (`guru_id`).

2. **Chapters & Materials (1:N)**
   - Setiap Bab (`chapters`) dapat memiliki banyak materi belajar (`materials`), seperti dokumen panduan, referensi gambar teknik, atau berkas PDF pendukung.

3. **Chapters & Assignments (1:1)**
   - Setiap Bab (`chapters`) memiliki tepat satu Tugas Besar (`assignments`) yang bertindak sebagai gerbang penilaian (*Mastery Gate*) sebelum siswa dapat lanjut ke bab berikutnya.

4. **Assignments & Submissions (1:N)**
   - Satu Tugas (`assignments`) dapat menerima banyak pengumpulan berkas (`submissions`) dari siswa. Setiap baris submission melacak riwayat pengumpulan siswa tersebut (`attempt_number`).

5. **Users & Submissions (1:N)**
   - Seorang Siswa (`users.role = 'siswa'`) mengumpulkan banyak berkas tugas (`submissions`) sesuai dengan progress belajar mereka.
   - Seorang Guru (`users.role = 'guru'`) juga berelasi dengan tabel `submissions` melalui kolom `graded_by` untuk mencatat siapa guru yang menilai tugas tersebut.

6. **Users, Chapters & Progress (M:N via Progress Table)**
   - Tabel `progress` menjembatani relasi *Many-to-Many* antara `users` (sebagai siswa) dan `chapters`.
   - Tabel ini melacak status akses bab siswa: `locked`, `unlocked`, `submitted`, atau `graded` beserta *timestamp* kapan status tersebut berubah.
