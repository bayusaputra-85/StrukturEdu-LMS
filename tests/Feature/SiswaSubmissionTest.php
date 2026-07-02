<?php

use App\Models\Assignment;
use App\Models\Chapter;
use App\Models\Progress;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

uses(RefreshDatabase::class);

beforeEach(function () {
    Storage::fake('local');
});

if (! function_exists('makeSiswa')) {
    function makeSiswa(array $attrs = []): User
    {
        return User::factory()->create(array_merge(['role' => 'siswa', 'is_active' => true], $attrs));
    }
}

if (! function_exists('makeChapter')) {
    function makeChapter(int $orderNumber, string $status = 'published'): Chapter
    {
        return Chapter::factory()->create([
            'order_number' => $orderNumber,
            'status' => $status,
            'title' => "Bab {$orderNumber} Test",
        ]);
    }
}

if (! function_exists('makeAssignment')) {
    function makeAssignment(Chapter $chapter, array $attrs = []): Assignment
    {
        return Assignment::create(array_merge([
            'chapter_id' => $chapter->id,
            'title' => 'Tugas ' . $chapter->title,
            'description' => 'Instruksi tugas.',
            'max_file_size' => 51200, // 50MB in KB
            'allowed_extensions' => 'pdf,dwg,skp,zip,rar',
        ], $attrs));
    }
}

test('guest tidak dapat mengirimkan tugas', function () {
    $chapter = makeChapter(1);
    $assignment = makeAssignment($chapter);

    $response = $this->post(route('siswa.submissions.store', $assignment->id), [
        'file' => UploadedFile::fake()->create('tugas.pdf', 100),
    ]);

    $response->assertRedirect(route('login'));
});

test('siswa tidak dapat mengirimkan tugas untuk bab yang terkunci', function () {
    $siswa = makeSiswa();
    $chapter1 = makeChapter(1);
    $chapter2 = makeChapter(2);
    $assignment2 = makeAssignment($chapter2);

    // Chapter 1 is unlocked, but Chapter 2 is locked (no progress record, so default is locked)
    $response = $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment2->id), [
        'file' => UploadedFile::fake()->create('tugas.pdf', 100),
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('error', 'Anda belum dapat mengirimkan tugas untuk bab yang terkunci.');
});

test('siswa dapat mengirimkan tugas dengan file valid', function () {
    $siswa = makeSiswa();
    $chapter1 = makeChapter(1);
    $assignment1 = makeAssignment($chapter1);

    // Unlock chapter 1 first
    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status' => 'unlocked',
        'unlocked_at' => now(),
    ]);

    $file = UploadedFile::fake()->create('gambar_denah.dwg', 1000); // 1MB

    $response = $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment1->id), [
        'file' => $file,
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success', 'Tugas berhasil dikirimkan.');

    // Assert file exists in storage private
    $submission = Submission::where('student_id', $siswa->id)->where('assignment_id', $assignment1->id)->first();
    expect($submission)->not->toBeNull();
    Storage::assertExists($submission->file_path);

    // Assert database values
    $this->assertDatabaseHas('submissions', [
        'student_id' => $siswa->id,
        'assignment_id' => $assignment1->id,
        'attempt_number' => 1,
        'is_latest' => true,
    ]);

    // Assert progress status changed to submitted
    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status' => 'submitted',
    ]);
});

test('validasi gagal jika ekstensi berkas tidak valid', function () {
    $siswa = makeSiswa();
    $chapter = makeChapter(1);
    $assignment = makeAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status' => 'unlocked',
    ]);

    // docx is not in 'pdf,dwg,skp,zip,rar'
    $file = UploadedFile::fake()->create('dokumen.docx', 100);

    $response = $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => $file,
    ]);

    $response->assertSessionHasErrors(['file']);
});

test('validasi gagal jika ukuran berkas melebihi batas', function () {
    $siswa = makeSiswa();
    $chapter = makeChapter(1);
    // Limit to 5MB (5120 KB)
    $assignment = makeAssignment($chapter, ['max_file_size' => 5120]);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status' => 'unlocked',
    ]);

    // 6MB file
    $file = UploadedFile::fake()->create('denah_besar.dwg', 6000);

    $response = $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => $file,
    ]);

    $response->assertSessionHasErrors(['file']);
});

test('resubmit tugas memperbarui attempt_number dan is_latest', function () {
    $siswa = makeSiswa();
    $chapter = makeChapter(1);
    $assignment = makeAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status' => 'unlocked',
    ]);

    // First attempt
    $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => UploadedFile::fake()->create('denah1.dwg', 500),
    ]);

    // Second attempt
    $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => UploadedFile::fake()->create('denah2.dwg', 600),
    ]);

    // Verify first attempt has is_latest = false
    $this->assertDatabaseHas('submissions', [
        'student_id' => $siswa->id,
        'assignment_id' => $assignment->id,
        'attempt_number' => 1,
        'is_latest' => false,
    ]);

    // Verify second attempt has is_latest = true
    $this->assertDatabaseHas('submissions', [
        'student_id' => $siswa->id,
        'assignment_id' => $assignment->id,
        'attempt_number' => 2,
        'is_latest' => true,
    ]);
});

test('siswa tidak dapat resubmit jika tugas sudah lulus KKM', function () {
    $siswa = makeSiswa();
    $chapter = makeChapter(1);
    $assignment = makeAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status' => 'graded',
    ]);

    // Create a graded submission with score 80 (>= 70)
    Submission::create([
        'assignment_id' => $assignment->id,
        'student_id' => $siswa->id,
        'original_filename' => 'tugas.pdf',
        'stored_filename' => 'uuid.pdf',
        'file_path' => 'private/submissions/uuid.pdf',
        'file_size' => 100,
        'file_extension' => 'pdf',
        'attempt_number' => 1,
        'is_latest' => true,
        'score' => 80,
        'graded_at' => now(),
        'submitted_at' => now(),
    ]);

    $response = $this->actingAs($siswa)->post(route('siswa.submissions.store', $assignment->id), [
        'file' => UploadedFile::fake()->create('resubmit.pdf', 100),
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('error', 'Tugas Anda sudah dinilai tuntas, tidak dapat mengirimkan kembali.');
});

test('siswa dapat mengunduh berkas miliknya sendiri', function () {
    $siswa = makeSiswa();
    $chapter = makeChapter(1);
    $assignment = makeAssignment($chapter);

    $submission = Submission::create([
        'assignment_id' => $assignment->id,
        'student_id' => $siswa->id,
        'original_filename' => 'tugas.pdf',
        'stored_filename' => 'uuid.pdf',
        'file_path' => 'private/submissions/uuid.pdf',
        'file_size' => 100,
        'file_extension' => 'pdf',
        'attempt_number' => 1,
        'is_latest' => true,
        'submitted_at' => now(),
    ]);

    // Put mock file
    Storage::put($submission->file_path, 'fake content');

    $response = $this->actingAs($siswa)->get(route('siswa.submissions.download', $submission->id));

    $response->assertSuccessful();
    expect($response->headers->get('content-disposition'))->toContain('tugas.pdf');
});

test('siswa tidak dapat mengunduh berkas milik siswa lain', function () {
    $siswa1 = makeSiswa();
    $siswa2 = makeSiswa(['email' => 'siswa2@smk4.sch.id']);
    $chapter = makeChapter(1);
    $assignment = makeAssignment($chapter);

    $submission = Submission::create([
        'assignment_id' => $assignment->id,
        'student_id' => $siswa1->id,
        'original_filename' => 'tugas.pdf',
        'stored_filename' => 'uuid.pdf',
        'file_path' => 'private/submissions/uuid.pdf',
        'file_size' => 100,
        'file_extension' => 'pdf',
        'attempt_number' => 1,
        'is_latest' => true,
        'submitted_at' => now(),
    ]);

    // Put mock file
    Storage::put($submission->file_path, 'fake content');

    $response = $this->actingAs($siswa2)->get(route('siswa.submissions.download', $submission->id));

    $response->assertStatus(403);
});

test('halaman progress dan dashboard mengembalikan data yang benar', function () {
    $siswa = makeSiswa();
    $chapter = makeChapter(1);
    makeAssignment($chapter);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter->id,
        'status' => 'unlocked',
    ]);

    $responseDashboard = $this->actingAs($siswa)->get(route('siswa.dashboard'));
    $responseDashboard->assertSuccessful();

    $responseProgress = $this->actingAs($siswa)->get(route('siswa.progress.index'));
    $responseProgress->assertSuccessful();
});
