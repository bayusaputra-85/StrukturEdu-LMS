<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Chapter;
use App\Models\Progress;
use App\Models\Submission;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProgressController extends Controller
{
    /**
     * Tampilkan halaman riwayat progres belajar siswa.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Inertia\Response
     */
    public function index(Request $request): Response
    {
        /** @var \App\Models\User $student */
        $student = $request->user();

        // Ambil semua chapter yang published
        $chapters = Chapter::where('status', 'published')
            ->orderBy('order_number')
            ->get();

        // Ambil progress siswa untuk chapter-chapter tersebut
        $progressMap = Progress::where('student_id', $student->id)
            ->whereIn('chapter_id', $chapters->pluck('id'))
            ->get()
            ->keyBy('chapter_id');

        // Ambil submission terbaru untuk setiap assignment dari chapter-chapter tersebut
        $assignments = $chapters->load('assignment')->pluck('assignment')->filter()->values();
        $latestSubmissions = Submission::where('student_id', $student->id)
            ->whereIn('assignment_id', $assignments->pluck('id'))
            ->where('is_latest', true)
            ->get()
            ->keyBy('assignment_id');

        // Gabungkan data untuk dikirim ke React
        $chaptersData = $chapters->map(function (Chapter $chapter) use ($progressMap, $latestSubmissions) {
            $progress = $progressMap->get($chapter->id);
            $assignment = $chapter->assignment;
            $submission = $assignment ? $latestSubmissions->get($assignment->id) : null;

            return [
                'id' => $chapter->id,
                'order_number' => $chapter->order_number,
                'title' => $chapter->title,
                'description' => $chapter->description,
                'progress' => $progress ? [
                    'status' => $progress->status,
                    'unlocked_at' => $progress->unlocked_at?->toIso8601String(),
                    'submitted_at' => $progress->submitted_at?->toIso8601String(),
                    'graded_at' => $progress->graded_at?->toIso8601String(),
                ] : null,
                'assignment' => $assignment ? [
                    'id' => $assignment->id,
                    'title' => $assignment->title,
                    'deadline' => $assignment->deadline?->toIso8601String(),
                ] : null,
                'latest_submission' => $submission ? [
                    'id' => $submission->id,
                    'original_filename' => $submission->original_filename,
                    'attempt_number' => $submission->attempt_number,
                    'score' => $submission->score,
                    'feedback' => $submission->feedback,
                    'submitted_at' => $submission->submitted_at?->toIso8601String(),
                ] : null,
            ];
        });

        // Hitung statistik progres
        $totalChapters = $chapters->count();
        $completedChapters = $progressMap->filter(fn ($p) => $p->status === 'graded')->count();
        $submittedChapters = $progressMap->filter(fn ($p) => $p->status === 'submitted')->count();
        $unlockedChapters = $progressMap->filter(fn ($p) => $p->status === 'unlocked')->count();

        // Hitung rata-rata nilai dari tugas yang sudah dinilai
        $gradedSubmissions = Submission::where('student_id', $student->id)
            ->whereNotNull('score')
            ->get();
        $averageScore = $gradedSubmissions->avg('score') ?? 0;

        return Inertia::render('Siswa/Progress', [
            'chapters' => $chaptersData,
            'stats' => [
                'total_chapters' => $totalChapters,
                'completed_chapters' => $completedChapters,
                'submitted_chapters' => $submittedChapters,
                'unlocked_chapters' => $unlockedChapters,
                'locked_chapters' => max(0, $totalChapters - $completedChapters - $submittedChapters - $unlockedChapters),
                'average_score' => round($averageScore, 1),
            ],
            'flash' => [
                'success' => session('success'),
                'error' => session('error'),
            ],
        ]);
    }
}
