<?php

use App\Models\Assignment;
use App\Models\Chapter;
use App\Models\Progress;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

if (! function_exists('makeGuru')) {
    function makeGuru(array $attrs = []): User
    {
        return User::factory()->create(array_merge(['role' => 'guru', 'is_active' => true], $attrs));
    }
}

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

function createSubmission(Assignment $assignment, User $student, array $attrs = []): Submission
{
    return Submission::create(array_merge([
        'assignment_id' => $assignment->id,
        'student_id' => $student->id,
        'original_filename' => 'tugas.pdf',
        'stored_filename' => 'uuid.pdf',
        'file_path' => 'private/submissions/uuid.pdf',
        'file_size' => 100,
        'file_extension' => 'pdf',
        'attempt_number' => 1,
        'is_latest' => true,
        'submitted_at' => now(),
    ], $attrs));
}

test('guest tidak dapat mengakses halaman penilaian', function () {
    $this->get(route('guru.grading.index'))->assertRedirect(route('login'));
});

test('siswa tidak dapat mengakses halaman penilaian', function () {
    $siswa = makeSiswa();

    $this->actingAs($siswa)->get(route('guru.grading.index'))->assertStatus(403);
});

test('guru dapat mengakses halaman penilaian dan melihat submission', function () {
    $guru = makeGuru();
    $siswa = makeSiswa();
    $chapter = makeChapter(1);
    $assignment = makeAssignment($chapter);
    createSubmission($assignment, $siswa);

    $response = $this->actingAs($guru)->get(route('guru.grading.index'));

    $response->assertSuccessful();
});

test('guru dapat melihat detil submission tunggal', function () {
    $guru = makeGuru();
    $siswa = makeSiswa();
    $chapter = makeChapter(1);
    $assignment = makeAssignment($chapter);
    $submission = createSubmission($assignment, $siswa);

    $response = $this->actingAs($guru)->get(route('guru.grading.show', $submission->id));

    $response->assertSuccessful();
});

test('penilaian dengan nilai di atas KKM (70) mengubah progress menjadi graded dan meng-unlock bab berikutnya', function () {
    $guru = makeGuru();
    $siswa = makeSiswa();
    $chapter1 = makeChapter(1);
    $chapter2 = makeChapter(2); // Bab berikutnya

    $assignment1 = makeAssignment($chapter1);
    $submission = createSubmission($assignment1, $siswa);

    // Setup progress awal siswa untuk bab 1
    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status' => 'submitted',
    ]);

    $response = $this->actingAs($guru)->patch(route('guru.grading.grade', $submission->id), [
        'score' => 85,
        'feedback' => 'Gambar teknik sangat baik.',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    // Assert submission terupdate
    $this->assertDatabaseHas('submissions', [
        'id' => $submission->id,
        'score' => 85,
        'feedback' => 'Gambar teknik sangat baik.',
        'graded_by' => $guru->id,
    ]);

    // Assert progress bab 1 menjadi graded
    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status' => 'graded',
    ]);

    // Assert progress bab 2 terbuat & berstatus unlocked
    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter2->id,
        'status' => 'unlocked',
    ]);
});

test('penilaian dengan nilai di bawah KKM (70) mempertahankan status progress submitted dan tidak meng-unlock bab berikutnya', function () {
    $guru = makeGuru();
    $siswa = makeSiswa();
    $chapter1 = makeChapter(1);
    $chapter2 = makeChapter(2);

    $assignment1 = makeAssignment($chapter1);
    $submission = createSubmission($assignment1, $siswa);

    Progress::create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status' => 'submitted',
    ]);

    $response = $this->actingAs($guru)->patch(route('guru.grading.grade', $submission->id), [
        'score' => 65,
        'feedback' => 'Kurang presisi pada sloof, silakan perbaiki.',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    // Assert progress bab 1 tetap submitted
    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status' => 'submitted',
    ]);

    // Assert progress bab 2 tidak terbuat (tetap locked)
    $this->assertDatabaseMissing('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter2->id,
    ]);
});

test('validasi gagal jika nilai di luar batas 0-100', function () {
    $guru = makeGuru();
    $siswa = makeSiswa();
    $chapter = makeChapter(1);
    $assignment = makeAssignment($chapter);
    $submission = createSubmission($assignment, $siswa);

    // Nilai 105 (>100)
    $response1 = $this->actingAs($guru)->patch(route('guru.grading.grade', $submission->id), [
        'score' => 105,
    ]);
    $response1->assertSessionHasErrors(['score']);

    // Nilai negatif (-5)
    $response2 = $this->actingAs($guru)->patch(route('guru.grading.grade', $submission->id), [
        'score' => -5,
    ]);
    $response2->assertSessionHasErrors(['score']);
});

test('guru dapat melakukan penilaian massal (bulk grading)', function () {
    $guru = makeGuru();
    $siswa1 = makeSiswa(['email' => 'siswa1@smk4.sch.id']);
    $siswa2 = makeSiswa(['email' => 'siswa2@smk4.sch.id']);

    $chapter1 = makeChapter(1);
    $chapter2 = makeChapter(2);
    $assignment = makeAssignment($chapter1);

    $sub1 = createSubmission($assignment, $siswa1);
    $sub2 = createSubmission($assignment, $siswa2);

    Progress::create(['student_id' => $siswa1->id, 'chapter_id' => $chapter1->id, 'status' => 'submitted']);
    Progress::create(['student_id' => $siswa2->id, 'chapter_id' => $chapter1->id, 'status' => 'submitted']);

    $response = $this->actingAs($guru)->post(route('guru.grading.bulk-grade'), [
        'submission_ids' => [$sub1->id, $sub2->id],
        'score' => 80,
        'feedback' => 'Tugas lulus massal.',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    // Assert keduanya terupdate
    $this->assertDatabaseHas('submissions', ['id' => $sub1->id, 'score' => 80]);
    $this->assertDatabaseHas('submissions', ['id' => $sub2->id, 'score' => 80]);

    // Assert progress keduanya graded
    $this->assertDatabaseHas('progress', ['student_id' => $siswa1->id, 'chapter_id' => $chapter1->id, 'status' => 'graded']);
    $this->assertDatabaseHas('progress', ['student_id' => $siswa2->id, 'chapter_id' => $chapter1->id, 'status' => 'graded']);

    // Assert progress bab 2 keduanya unlocked
    $this->assertDatabaseHas('progress', ['student_id' => $siswa1->id, 'chapter_id' => $chapter2->id, 'status' => 'unlocked']);
    $this->assertDatabaseHas('progress', ['student_id' => $siswa2->id, 'chapter_id' => $chapter2->id, 'status' => 'unlocked']);
});
