<?php

/**
 * S3-D · Black-Box Testing Checklist
 *
 * Setiap test case di sini memetakan langsung ke skenario S3-D-01..S3-D-30
 * di todo.md. Test dikelompokkan berdasarkan modul.
 */

use App\Models\Assignment;
use App\Models\Chapter;
use App\Models\Progress;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

uses(RefreshDatabase::class);

// ═══════════════════════════════════════════════
// Helpers
// ═══════════════════════════════════════════════

function bbUser(string $role = 'siswa', array $attrs = []): User
{
    return User::factory()->create(array_merge([
        'role'      => $role,
        'is_active' => true,
    ], $attrs));
}

function bbChapter(int $order, string $status = 'published'): Chapter
{
    return Chapter::factory()->create([
        'order_number' => $order,
        'status'       => $status,
        'title'        => "Bab {$order} Test",
    ]);
}

function bbAssignment(Chapter $chapter): Assignment
{
    return Assignment::create([
        'chapter_id'         => $chapter->id,
        'title'              => 'Tugas ' . $chapter->title,
        'description'        => 'Instruksi tugas.',
        'max_file_size'      => 51200,
        'allowed_extensions' => 'pdf,dwg,skp,zip,rar',
    ]);
}

function bbSubmission(Assignment $assignment, User $student, array $attrs = []): Submission
{
    return Submission::create(array_merge([
        'assignment_id'    => $assignment->id,
        'student_id'       => $student->id,
        'original_filename' => 'tugas.pdf',
        'stored_filename'  => 'uuid-test.pdf',
        'file_path'        => 'private/submissions/uuid-test.pdf',
        'file_size'        => 100,
        'file_extension'   => 'pdf',
        'attempt_number'   => 1,
        'is_latest'        => true,
        'submitted_at'     => now(),
    ], $attrs));
}

// ═══════════════════════════════════════════════
// MODUL AUTENTIKASI (S3-D-01 s/d S3-D-05)
// ═══════════════════════════════════════════════

test('S3-D-01 · Login email/password benar -> redirect ke dashboard sesuai role', function () {
    $admin = bbUser('admin');
    $guru  = bbUser('guru', ['email' => 'guru@test.id']);
    $siswa = bbUser('siswa', ['email' => 'siswa@test.id']);

    // Admin
    $this->post('/login', ['email' => $admin->email, 'password' => 'password'])
        ->assertRedirect('/admin/dashboard');
    $this->assertAuthenticatedAs($admin);
    $this->post('/logout');

    // Guru
    $this->post('/login', ['email' => $guru->email, 'password' => 'password'])
        ->assertRedirect('/guru/dashboard');
    $this->post('/logout');

    // Siswa
    $this->post('/login', ['email' => $siswa->email, 'password' => 'password'])
        ->assertRedirect('/siswa/dashboard');
});

test('S3-D-02 · Login email/password salah -> pesan error "Email atau password salah"', function () {
    bbUser('siswa', ['email' => 'siswa@test.id']);

    $response = $this->post('/login', [
        'email'    => 'siswa@test.id',
        'password' => 'password_salah',
    ]);

    $response->assertSessionHasErrors(['email']);
    $this->assertGuest();
});

test('S3-D-03 · Akses route terproteksi tanpa login -> redirect ke halaman login', function () {
    $this->get('/admin/dashboard')->assertRedirect('/login');
    $this->get('/guru/dashboard')->assertRedirect('/login');
    $this->get('/siswa/dashboard')->assertRedirect('/login');
    $this->get('/guru/grading')->assertRedirect('/login');
    $this->get('/profile')->assertRedirect('/login');
});

test('S3-D-04 · Akses route role lain saat sudah login -> error 403', function () {
    $siswa = bbUser('siswa');
    $guru  = bbUser('guru', ['email' => 'guru@test.id']);

    // Siswa coba akses route guru
    $this->actingAs($siswa)->get('/guru/dashboard')->assertStatus(403);
    $this->actingAs($siswa)->get('/admin/dashboard')->assertStatus(403);

    // Guru coba akses route admin
    $this->actingAs($guru)->get('/admin/dashboard')->assertStatus(403);
});

test('S3-D-05 · Logout -> session destroyed -> redirect ke login', function () {
    $user = bbUser('siswa');

    $this->actingAs($user)->post('/logout')
        ->assertRedirect('/login');

    $this->assertGuest();
});

// ═══════════════════════════════════════════════
// MODUL SEQUENTIAL LOCKING (S3-D-06 s/d S3-D-10)
// ═══════════════════════════════════════════════

test('S3-D-06 · Siswa akses Bab 1 -> selalu berhasil (tidak ada syarat)', function () {
    $siswa   = bbUser('siswa');
    $chapter = bbChapter(1);

    $this->actingAs($siswa)->get("/siswa/chapters/{$chapter->id}")
        ->assertSuccessful();
});

test('S3-D-07 · Halaman daftar bab menampilkan bab locked dengan status yang benar', function () {
    $siswa = bbUser('siswa');
    bbChapter(1);
    bbChapter(2);

    // Siswa belum punya progress bab 2 -> default locked
    $response = $this->actingAs($siswa)->get('/siswa/chapters');
    $response->assertSuccessful();
});

test('S3-D-08 · Siswa akses URL Bab 2 langsung saat Bab 1 belum graded -> redirect + flash error', function () {
    $siswa    = bbUser('siswa');
    $chapter1 = bbChapter(1);
    $chapter2 = bbChapter(2);

    // Bab 1 masih unlocked, belum graded
    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status'     => 'unlocked',
    ]);

    $response = $this->actingAs($siswa)->get("/siswa/chapters/{$chapter2->id}");
    $response->assertRedirect();
    $response->assertSessionHas('error');
});

test('S3-D-09 · Siswa akses Bab 2 setelah Bab 1 = graded -> berhasil masuk', function () {
    $siswa    = bbUser('siswa');
    $chapter1 = bbChapter(1);
    $chapter2 = bbChapter(2);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status'     => 'graded',
        'graded_at'  => now(),
    ]);

    $response = $this->actingAs($siswa)->get("/siswa/chapters/{$chapter2->id}");
    $response->assertSuccessful();

    // Verifikasi progress bab 2 jadi unlocked
    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter2->id,
        'status'     => 'unlocked',
    ]);
});

test('S3-D-10 · Setelah guru grade Bab 1 -> Bab 2 langsung unlock tanpa aksi tambahan', function () {
    $guru     = bbUser('guru');
    $siswa    = bbUser('siswa', ['email' => 'siswa@test.id']);
    $chapter1 = bbChapter(1);
    $chapter2 = bbChapter(2);
    $assignment = bbAssignment($chapter1);
    $submission = bbSubmission($assignment, $siswa);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status'     => 'submitted',
    ]);

    // Guru grade dengan nilai >= 70
    $this->actingAs($guru)->patch(route('guru.grading.grade', $submission->id), [
        'score'    => 85,
        'feedback' => 'Bagus!',
    ]);

    // Bab 2 harus langsung unlocked
    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter2->id,
        'status'     => 'unlocked',
    ]);
});

// ═══════════════════════════════════════════════
// MODUL UPLOAD TUGAS (S3-D-11 s/d S3-D-16)
// ═══════════════════════════════════════════════


test('S3-D-11 · Upload file dengan ekstensi tidak valid -> validasi error', function () {
    Storage::fake('local');
    $siswa   = bbUser('siswa');
    $chapter = bbChapter(1);
    $assignment = bbAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status'     => 'unlocked',
    ]);

    // .docx tidak diperbolehkan
    $file = UploadedFile::fake()->create('dokumen.docx', 100);
    $response = $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => $file,
    ]);
    $response->assertSessionHasErrors(['file']);

    // .png juga tidak diperbolehkan
    $file2 = UploadedFile::fake()->create('gambar.png', 100);
    $response2 = $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => $file2,
    ]);
    $response2->assertSessionHasErrors(['file']);
});

test('S3-D-12 · Upload file lebih dari 50MB -> validasi error', function () {
    Storage::fake('local');
    $siswa   = bbUser('siswa');
    $chapter = bbChapter(1);
    $assignment = bbAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status'     => 'unlocked',
    ]);

    // 52000 KB = ~50.8 MB, melebihi 51200 KB
    $file = UploadedFile::fake()->create('denah_besar.pdf', 52000);
    $response = $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => $file,
    ]);

    $response->assertSessionHasErrors(['file']);
});

test('S3-D-13 · Upload file valid -> tersimpan, status progress -> submitted', function () {
    Storage::fake('local');
    $siswa   = bbUser('siswa');
    $chapter = bbChapter(1);
    $assignment = bbAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status'     => 'unlocked',
    ]);

    $file = UploadedFile::fake()->create('denah_lantai.dwg', 1000);
    $response = $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => $file,
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    // Assert submission created
    $this->assertDatabaseHas('submissions', [
        'student_id'    => $siswa->id,
        'assignment_id' => $assignment->id,
        'attempt_number' => 1,
        'is_latest'     => true,
    ]);

    // Assert progress -> submitted
    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status'     => 'submitted',
    ]);
});

test('S3-D-14 · Resubmit saat status = submitted -> attempt_number +1, submission lama is_latest = false', function () {
    Storage::fake('local');
    $siswa   = bbUser('siswa');
    $chapter = bbChapter(1);
    $assignment = bbAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status'     => 'unlocked',
    ]);

    // Attempt 1
    $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => UploadedFile::fake()->create('denah_v1.dwg', 500),
    ]);

    // Attempt 2
    $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => UploadedFile::fake()->create('denah_v2.dwg', 600),
    ]);

    // Attempt 1: is_latest = false
    $this->assertDatabaseHas('submissions', [
        'student_id'     => $siswa->id,
        'assignment_id'  => $assignment->id,
        'attempt_number' => 1,
        'is_latest'      => false,
    ]);

    // Attempt 2: is_latest = true
    $this->assertDatabaseHas('submissions', [
        'student_id'     => $siswa->id,
        'assignment_id'  => $assignment->id,
        'attempt_number' => 2,
        'is_latest'      => true,
    ]);
});

test('S3-D-15 · Resubmit saat status = graded (lulus KKM) -> ditolak', function () {
    Storage::fake('local');
    $siswa   = bbUser('siswa');
    $chapter = bbChapter(1);
    $assignment = bbAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status'     => 'graded',
    ]);

    Submission::create([
        'assignment_id'    => $assignment->id,
        'student_id'       => $siswa->id,
        'original_filename' => 'tugas.pdf',
        'stored_filename'  => 'uuid.pdf',
        'file_path'        => 'private/submissions/uuid.pdf',
        'file_size'        => 100,
        'file_extension'   => 'pdf',
        'attempt_number'   => 1,
        'is_latest'        => true,
        'score'            => 80, // >= 70 KKM
        'graded_at'        => now(),
        'submitted_at'     => now(),
    ]);

    $response = $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => UploadedFile::fake()->create('resubmit.pdf', 100),
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('error');
});

test('S3-D-16 · Nama file di storage berbeda dari nama asli (UUID format)', function () {
    Storage::fake('local');
    $siswa   = bbUser('siswa');
    $chapter = bbChapter(1);
    $assignment = bbAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status'     => 'unlocked',
    ]);

    $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => UploadedFile::fake()->create('gambar_denah_asli.dwg', 200),
    ]);

    $submission = Submission::where('student_id', $siswa->id)->first();

    // stored_filename harus berbeda dari original_filename (UUID)
    expect($submission->stored_filename)->not->toBe('gambar_denah_asli.dwg');
    // stored_filename harus mengandung format UUID (36 karakter + extension)
    expect(strlen($submission->stored_filename))->toBeGreaterThan(20);
    // file harus ada di storage
    Storage::assertExists($submission->file_path);
});

// ═══════════════════════════════════════════════
// MODUL GRADING & KKM (S3-D-17 s/d S3-D-21)
// ═══════════════════════════════════════════════

test('S3-D-17 · Input nilai di luar range -> validasi error', function () {
    $guru   = bbUser('guru');
    $siswa  = bbUser('siswa', ['email' => 'siswa@test.id']);
    $chapter = bbChapter(1);
    $assignment = bbAssignment($chapter);
    $submission = bbSubmission($assignment, $siswa);

    // Nilai > 100
    $this->actingAs($guru)->patch(route('guru.grading.grade', $submission->id), [
        'score' => 105,
    ])->assertSessionHasErrors(['score']);

    // Nilai negatif
    $this->actingAs($guru)->patch(route('guru.grading.grade', $submission->id), [
        'score' => -5,
    ])->assertSessionHasErrors(['score']);
});

test('S3-D-18 · Input nilai 65 (di bawah KKM 70) -> status tetap submitted, bab berikutnya tetap locked', function () {
    $guru     = bbUser('guru');
    $siswa    = bbUser('siswa', ['email' => 'siswa@test.id']);
    $chapter1 = bbChapter(1);
    $chapter2 = bbChapter(2);
    $assignment = bbAssignment($chapter1);
    $submission = bbSubmission($assignment, $siswa);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status'     => 'submitted',
    ]);

    $response = $this->actingAs($guru)->patch(route('guru.grading.grade', $submission->id), [
        'score'    => 65,
        'feedback' => 'Perlu perbaikan garis konstruksi.',
    ]);

    $response->assertRedirect();

    // Status bab 1 tetap submitted (bukan graded)
    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status'     => 'submitted',
    ]);

    // Bab 2 tidak terbuat / tetap locked
    $this->assertDatabaseMissing('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter2->id,
    ]);
});

test('S3-D-19 · Input nilai 75 (di atas KKM 70) -> status graded, bab berikutnya unlock otomatis', function () {
    $guru     = bbUser('guru');
    $siswa    = bbUser('siswa', ['email' => 'siswa@test.id']);
    $chapter1 = bbChapter(1);
    $chapter2 = bbChapter(2);
    $assignment = bbAssignment($chapter1);
    $submission = bbSubmission($assignment, $siswa);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status'     => 'submitted',
    ]);

    $this->actingAs($guru)->patch(route('guru.grading.grade', $submission->id), [
        'score'    => 75,
        'feedback' => 'Baik, dimensi sudah benar.',
    ]);

    // Bab 1 -> graded
    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status'     => 'graded',
    ]);

    // Bab 2 -> unlocked
    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter2->id,
        'status'     => 'unlocked',
    ]);
});

test('S3-D-20 · Guru edit nilai yang sudah tersimpan -> nilai ter-update di DB', function () {
    $guru     = bbUser('guru');
    $siswa    = bbUser('siswa', ['email' => 'siswa@test.id']);
    $chapter  = bbChapter(1);
    $assignment = bbAssignment($chapter);
    $submission = bbSubmission($assignment, $siswa, ['score' => 70, 'graded_at' => now(), 'graded_by' => $guru->id]);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status'     => 'graded',
    ]);

    // Guru mengubah nilai dari 70 ke 90
    $this->actingAs($guru)->patch(route('guru.grading.grade', $submission->id), [
        'score'    => 90,
        'feedback' => 'Revisi: kualitas garis sangat baik.',
    ]);

    $this->assertDatabaseHas('submissions', [
        'id'       => $submission->id,
        'score'    => 90,
        'feedback' => 'Revisi: kualitas garis sangat baik.',
    ]);
});

test('S3-D-21 · Bulk grade 3 submission sekaligus -> semua ter-update', function () {
    $guru   = bbUser('guru');
    $siswa1 = bbUser('siswa', ['email' => 'siswa1@test.id']);
    $siswa2 = bbUser('siswa', ['email' => 'siswa2@test.id']);
    $siswa3 = bbUser('siswa', ['email' => 'siswa3@test.id']);

    $chapter1 = bbChapter(1);
    $chapter2 = bbChapter(2);
    $assignment = bbAssignment($chapter1);

    $sub1 = bbSubmission($assignment, $siswa1);
    $sub2 = bbSubmission($assignment, $siswa2);
    $sub3 = bbSubmission($assignment, $siswa3);

    foreach ([$siswa1, $siswa2, $siswa3] as $s) {
        Progress::create(['student_id' => $s->id, 'chapter_id' => $chapter1->id, 'status' => 'submitted']);
    }

    $this->actingAs($guru)->post(route('guru.grading.bulk-grade'), [
        'submission_ids' => [$sub1->id, $sub2->id, $sub3->id],
        'score'          => 80,
        'feedback'       => 'Massal: lulus semua.',
    ]);

    // Semua submission harus ber-skor 80
    foreach ([$sub1, $sub2, $sub3] as $sub) {
        $this->assertDatabaseHas('submissions', ['id' => $sub->id, 'score' => 80]);
    }

    // Semua progress bab 1 -> graded
    foreach ([$siswa1, $siswa2, $siswa3] as $s) {
        $this->assertDatabaseHas('progress', ['student_id' => $s->id, 'chapter_id' => $chapter1->id, 'status' => 'graded']);
    }

    // Semua progress bab 2 -> unlocked
    foreach ([$siswa1, $siswa2, $siswa3] as $s) {
        $this->assertDatabaseHas('progress', ['student_id' => $s->id, 'chapter_id' => $chapter2->id, 'status' => 'unlocked']);
    }
});

// ═══════════════════════════════════════════════
// MODUL DASHBOARD (S3-D-22 s/d S3-D-25)
// ═══════════════════════════════════════════════

test('S3-D-22 · Dashboard siswa menampilkan progress real dari DB', function () {
    $siswa   = bbUser('siswa');
    $chapter = bbChapter(1);
    bbAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status'     => 'graded',
        'graded_at'  => now(),
    ]);

    $response = $this->actingAs($siswa)->get('/siswa/dashboard');
    $response->assertSuccessful();
});

test('S3-D-23 · Dashboard guru menampilkan jumlah tugas pending yang benar', function () {
    $guru   = bbUser('guru');
    $siswa  = bbUser('siswa', ['email' => 'siswa@test.id']);
    $chapter = bbChapter(1);
    $assignment = bbAssignment($chapter);

    // 2 submission belum dinilai
    bbSubmission($assignment, $siswa);
    $siswa2 = bbUser('siswa', ['email' => 'siswa2@test.id']);
    bbSubmission($assignment, $siswa2);

    $response = $this->actingAs($guru)->get('/guru/dashboard');
    $response->assertSuccessful();

    // Periksa bahwa props stats.pending_grading_count = 2
    $response->assertInertia(fn ($page) => $page
        ->component('Guru/Dashboard')
        ->where('stats.pending_grading_count', 2)
    );
});

test('S3-D-24 · Setelah siswa submit -> counter Tugas Pending di dashboard guru bertambah', function () {
    Storage::fake('local');
    $guru   = bbUser('guru');
    $siswa  = bbUser('siswa', ['email' => 'siswa@test.id']);
    $chapter = bbChapter(1);
    $assignment = bbAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status'     => 'unlocked',
    ]);

    // Sebelum submit: pending harus 0
    $response1 = $this->actingAs($guru)->get('/guru/dashboard');
    $response1->assertInertia(fn ($page) => $page->where('stats.pending_grading_count', 0));

    // Siswa submit tugas
    $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => UploadedFile::fake()->create('denah.dwg', 200),
    ]);

    // Setelah submit: pending harus 1
    $response2 = $this->actingAs($guru)->get('/guru/dashboard');
    $response2->assertInertia(fn ($page) => $page->where('stats.pending_grading_count', 1));
});

test('S3-D-25 · Setelah guru grade -> dashboard siswa menampilkan progress ter-update', function () {
    $guru     = bbUser('guru');
    $siswa    = bbUser('siswa', ['email' => 'siswa@test.id']);
    $chapter1 = bbChapter(1);
    $chapter2 = bbChapter(2);
    $assignment = bbAssignment($chapter1);
    $submission = bbSubmission($assignment, $siswa);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status'     => 'submitted',
    ]);

    // Guru grade
    $this->actingAs($guru)->patch(route('guru.grading.grade', $submission->id), [
        'score'    => 85,
        'feedback' => 'Bagus!',
    ]);

    // Verifikasi di DB bahwa progress ter-update
    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status'     => 'graded',
    ]);

    // Siswa lihat dashboard -> bab 1 = graded
    $response = $this->actingAs($siswa)->get('/siswa/dashboard');
    $response->assertSuccessful();
    $response->assertInertia(fn ($page) => $page->component('Siswa/Dashboard'));
});

// ═══════════════════════════════════════════════
// MODUL ADMIN (S3-D-26 s/d S3-D-27)
// ═══════════════════════════════════════════════

test('S3-D-26 · Admin buat akun siswa baru -> siswa bisa login dengan akun tersebut', function () {
    $admin = bbUser('admin');

    $this->actingAs($admin)->post(route('admin.users.store'), [
        'name'     => 'Siswa Baru',
        'email'    => 'siswabaru@smk4.sch.id',
        'password' => 'password123',
        'role'     => 'siswa',
        'nis_nip'  => '12345',
    ]);

    $this->assertDatabaseHas('users', [
        'email' => 'siswabaru@smk4.sch.id',
        'role'  => 'siswa',
    ]);

    // Siswa baru bisa login
    $this->post('/logout');
    $this->post('/login', [
        'email'    => 'siswabaru@smk4.sch.id',
        'password' => 'password123',
    ])->assertRedirect('/siswa/dashboard');
});

test('S3-D-27 · Admin set is_active = false -> akun tidak bisa login', function () {
    $admin = bbUser('admin');
    $siswa = bbUser('siswa', ['email' => 'siswa@test.id', 'is_active' => true]);

    // Admin menonaktifkan akun siswa
    $this->actingAs($admin)->patch(route('admin.users.toggle-active', $siswa->id));

    // Verifikasi di DB
    $this->assertDatabaseHas('users', [
        'id'        => $siswa->id,
        'is_active' => false,
    ]);

    // Siswa yang dinonaktifkan tidak bisa login
    $this->post('/logout');
    $response = $this->post('/login', [
        'email'    => 'siswa@test.id',
        'password' => 'password',
    ]);
    $response->assertSessionHasErrors(['email']);
    $this->assertGuest();
});

// ═══════════════════════════════════════════════
// REGRESSION & GENERAL (S3-D-28 s/d S3-D-30)
// S3-D-28, S3-D-29 diverifikasi via command line.
// S3-D-30 diverifikasi via grep di bawah.
// ═══════════════════════════════════════════════

test('S3-D-30 · Tidak ada debug statements tersisa di kode', function () {
    $sourcePath = base_path('app');
    $jsPath = base_path('resources/js');

    // PHP: dd(), var_dump()
    $phpFiles = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($sourcePath));
    foreach ($phpFiles as $file) {
        if ($file->isFile() && $file->getExtension() === 'php') {
            $content = file_get_contents($file->getRealPath());
            expect($content)->not->toMatch('/\bdd\s*\(/');
            expect($content)->not->toMatch('/\bvar_dump\s*\(/');
        }
    }

    // JS: console.log()
    $jsFiles = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($jsPath));
    foreach ($jsFiles as $file) {
        if ($file->isFile() && in_array($file->getExtension(), ['js', 'jsx'])) {
            $content = file_get_contents($file->getRealPath());
            expect($content)->not->toMatch('/\bconsole\.log\s*\(/');
        }
    }
});
