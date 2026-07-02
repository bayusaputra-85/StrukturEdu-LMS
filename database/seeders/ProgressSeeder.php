<?php

namespace Database\Seeders;

use App\Models\Chapter;
use App\Models\Progress;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class ProgressSeeder extends Seeder
{
    /**
     * Seed data progress testing sesuai skenario locking system.
     *
     * Siswa 1: Bab 1 = graded, Bab 2 = unlocked, Bab 3 = locked, Bab 4 = locked
     * Siswa 2: Bab 1 = submitted (belum dinilai)
     * Siswa 3: Bab 1 = submitted (belum dinilai, untuk skenario bulk grading)
     * Siswa 4-5: Bab 1 = unlocked
     */
    public function run(): void
    {
        $guru = User::where('email', 'guru@strukturedu.test')->firstOrFail();
        
        $siswa1 = User::where('email', 'siswa1@strukturedu.test')->firstOrFail();
        $siswa2 = User::where('email', 'siswa2@strukturedu.test')->firstOrFail();
        $siswa3 = User::where('email', 'siswa3@strukturedu.test')->firstOrFail();
        $siswa4 = User::where('email', 'siswa4@strukturedu.test')->firstOrFail();
        $siswa5 = User::where('email', 'siswa5@strukturedu.test')->firstOrFail();

        $bab1 = Chapter::where('order_number', 1)->with('assignment')->firstOrFail();
        $bab2 = Chapter::where('order_number', 2)->with('assignment')->firstOrFail();
        $bab3 = Chapter::where('order_number', 3)->with('assignment')->firstOrFail();
        $bab4 = Chapter::where('order_number', 4)->with('assignment')->firstOrFail();

        $assignment1 = $bab1->assignment;

        $now = Carbon::now();

        // --- Siswa 1: Bab 1 graded, Bab 2 unlocked, Bab 3 & 4 locked ---
        Progress::create([
            'student_id' => $siswa1->id,
            'chapter_id' => $bab1->id,
            'status' => 'graded',
            'unlocked_at' => $now->copy()->subDays(7),
            'submitted_at' => $now->copy()->subDays(5),
            'graded_at' => $now->copy()->subDays(3),
        ]);
        
        Submission::create([
            'assignment_id' => $assignment1->id,
            'student_id' => $siswa1->id,
            'original_filename' => 'tugas_workspace_autocad_siswa1.dwg',
            'stored_filename' => 'submission-siswa1-dwg-file-uuid',
            'file_path' => 'submissions/tugas_workspace_autocad_siswa1.dwg',
            'file_size' => 1240, // 1.2 MB
            'file_extension' => 'dwg',
            'score' => 85,
            'feedback' => 'Gambar workspace sudah sesuai dengan standar DPIB. Bagus!',
            'graded_by' => $guru->id,
            'graded_at' => $now->copy()->subDays(3),
            'attempt_number' => 1,
            'is_latest' => true,
            'submitted_at' => $now->copy()->subDays(5),
        ]);

        Progress::create([
            'student_id' => $siswa1->id,
            'chapter_id' => $bab2->id,
            'status' => 'unlocked',
            'unlocked_at' => $now->copy()->subDays(3),
            'submitted_at' => null,
            'graded_at' => null,
        ]);
        Progress::create([
            'student_id' => $siswa1->id,
            'chapter_id' => $bab3->id,
            'status' => 'locked',
            'unlocked_at' => null,
            'submitted_at' => null,
            'graded_at' => null,
        ]);
        Progress::create([
            'student_id' => $siswa1->id,
            'chapter_id' => $bab4->id,
            'status' => 'locked',
            'unlocked_at' => null,
            'submitted_at' => null,
            'graded_at' => null,
        ]);

        // --- Siswa 2: Bab 1 submitted (belum dinilai) ---
        Progress::create([
            'student_id' => $siswa2->id,
            'chapter_id' => $bab1->id,
            'status' => 'submitted',
            'unlocked_at' => $now->copy()->subDays(4),
            'submitted_at' => $now->copy()->subDays(1),
            'graded_at' => null,
        ]);

        Submission::create([
            'assignment_id' => $assignment1->id,
            'student_id' => $siswa2->id,
            'original_filename' => 'workspace_autocad_final_siswa2.dwg',
            'stored_filename' => 'submission-siswa2-dwg-file-uuid',
            'file_path' => 'submissions/workspace_autocad_final_siswa2.dwg',
            'file_size' => 2150, // 2.1 MB
            'file_extension' => 'dwg',
            'score' => null,
            'feedback' => null,
            'graded_by' => null,
            'graded_at' => null,
            'attempt_number' => 1,
            'is_latest' => true,
            'submitted_at' => $now->copy()->subDays(1),
        ]);

        // --- Siswa 3: Bab 1 submitted (belum dinilai, untuk bulk grading) ---
        Progress::create([
            'student_id' => $siswa3->id,
            'chapter_id' => $bab1->id,
            'status' => 'submitted',
            'unlocked_at' => $now->copy()->subDays(3),
            'submitted_at' => $now->copy()->subHours(5),
            'graded_at' => null,
        ]);

        Submission::create([
            'assignment_id' => $assignment1->id,
            'student_id' => $siswa3->id,
            'original_filename' => 'tugas1_autocad_siswa3.dwg',
            'stored_filename' => 'submission-siswa3-dwg-file-uuid',
            'file_path' => 'submissions/tugas1_autocad_siswa3.dwg',
            'file_size' => 1890,
            'file_extension' => 'dwg',
            'score' => null,
            'feedback' => null,
            'graded_by' => null,
            'graded_at' => null,
            'attempt_number' => 1,
            'is_latest' => true,
            'submitted_at' => $now->copy()->subHours(5),
        ]);

        // --- Siswa 4, 5: Bab 1 unlocked ---
        foreach ([$siswa4, $siswa5] as $siswa) {
            Progress::create([
                'student_id' => $siswa->id,
                'chapter_id' => $bab1->id,
                'status' => 'unlocked',
                'unlocked_at' => $now->copy()->subDays(2),
                'submitted_at' => null,
                'graded_at' => null,
            ]);
        }
    }
}
