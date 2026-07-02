<?php

use App\Models\Chapter;
use App\Models\Progress;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

/**
 * Helper: buat siswa dengan role siswa
 */
function makeSiswa(array $attrs = []): User
{
    return User::factory()->create(array_merge(['role' => 'siswa', 'is_active' => true], $attrs));
}

/**
 * Helper: buat chapter dengan order_number
 */
function makeChapter(int $orderNumber, string $status = 'published'): Chapter
{
    return Chapter::factory()->create([
        'order_number' => $orderNumber,
        'status' => $status,
        'title' => "Bab {$orderNumber} Test",
    ]);
}

// ─────────────────────────────────────────────
// S2-A-09: Skenario 3 — Semua siswa selalu bisa akses Bab 1
// ─────────────────────────────────────────────

test('siswa selalu bisa mengakses bab 1 (tanpa syarat apapun)', function () {
    $siswa = makeSiswa();
    $chapter1 = makeChapter(1);

    $response = $this->actingAs($siswa)->get("/siswa/chapters/{$chapter1->id}");

    $response->assertSuccessful();
});

test('bab 1 membuat progress unlocked saat pertama kali diakses', function () {
    $siswa = makeSiswa();
    $chapter1 = makeChapter(1);

    $this->actingAs($siswa)->get("/siswa/chapters/{$chapter1->id}");

    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status' => 'unlocked',
    ]);
});

// ─────────────────────────────────────────────
// S2-A-07: Skenario 1 — Siswa yang bab 1 = unlocked TIDAK bisa akses bab 2
// ─────────────────────────────────────────────

test('siswa yang bab 1 belum graded tidak bisa mengakses bab 2 langsung via URL', function () {
    $siswa = makeSiswa();
    $chapter1 = makeChapter(1);
    $chapter2 = makeChapter(2);

    // Bab 1 sudah ada progress tapi masih 'unlocked' (belum graded)
    Progress::factory()->create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status' => 'unlocked',
    ]);

    $response = $this->actingAs($siswa)->get("/siswa/chapters/{$chapter2->id}");

    // Harus diredirect ke chapters index dengan flash error
    $response->assertRedirect('/siswa/chapters');
    $response->assertSessionHas('error');
});

test('siswa yang bab 1 sudah submitted tapi belum graded tidak bisa akses bab 2', function () {
    $siswa = makeSiswa();
    $chapter1 = makeChapter(1);
    $chapter2 = makeChapter(2);

    Progress::factory()->create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status' => 'submitted',
    ]);

    $response = $this->actingAs($siswa)->get("/siswa/chapters/{$chapter2->id}");

    $response->assertRedirect('/siswa/chapters');
    $response->assertSessionHas('error');
});

// ─────────────────────────────────────────────
// S2-A-08: Skenario 2 — Siswa dengan bab 1 = graded BISA akses bab 2
// ─────────────────────────────────────────────

test('siswa yang bab 1 sudah graded bisa mengakses bab 2', function () {
    $siswa = makeSiswa();
    $chapter1 = makeChapter(1);
    $chapter2 = makeChapter(2);

    Progress::factory()->create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status' => 'graded',
    ]);

    $response = $this->actingAs($siswa)->get("/siswa/chapters/{$chapter2->id}");

    $response->assertSuccessful();
});

test('akses bab 2 setelah graded membuat progress bab 2 menjadi unlocked', function () {
    $siswa = makeSiswa();
    $chapter1 = makeChapter(1);
    $chapter2 = makeChapter(2);

    Progress::factory()->create([
        'student_id' => $siswa->id,
        'chapter_id' => $chapter1->id,
        'status' => 'graded',
    ]);

    $this->actingAs($siswa)->get("/siswa/chapters/{$chapter2->id}");

    $this->assertDatabaseHas('progress', [
        'student_id' => $siswa->id,
        'chapter_id' => $chapter2->id,
        'status' => 'unlocked',
    ]);
});

// ─────────────────────────────────────────────
// Edge cases
// ─────────────────────────────────────────────

test('siswa tidak bisa akses bab yang belum ada progress bab sebelumnya sama sekali', function () {
    $siswa = makeSiswa();
    makeChapter(1);
    $chapter2 = makeChapter(2);

    // Tidak ada progress sama sekali untuk bab 1
    $response = $this->actingAs($siswa)->get("/siswa/chapters/{$chapter2->id}");

    $response->assertRedirect('/siswa/chapters');
});

test('halaman daftar chapter dapat diakses oleh siswa yang terautentikasi', function () {
    $siswa = makeSiswa();

    $response = $this->actingAs($siswa)->get('/siswa/chapters');

    $response->assertSuccessful();
});

test('chapter berstatus draft tidak bisa diakses (404)', function () {
    $siswa = makeSiswa();
    $draftChapter = makeChapter(1, 'draft');

    $response = $this->actingAs($siswa)->get("/siswa/chapters/{$draftChapter->id}");

    $response->assertNotFound();
});

test('guest tidak bisa mengakses halaman chapters', function () {
    makeChapter(1);

    $response = $this->get('/siswa/chapters');

    $response->assertRedirect('/login');
});
