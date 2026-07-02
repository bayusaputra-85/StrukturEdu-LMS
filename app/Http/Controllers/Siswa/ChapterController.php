<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Chapter;
use App\Models\Progress;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ChapterController extends Controller
{
    /**
     * Tampilkan daftar semua chapter yang published beserta status progress siswa.
     */
    public function index(Request $request): Response
    {
        /** @var \App\Models\User $student */
        $student = $request->user();

        // Ambil semua chapter yang published, diurutkan berdasarkan nomor urut
        $chapters = Chapter::where('status', 'published')
            ->orderBy('order_number')
            ->get();

        // Ambil semua progress milik siswa ini untuk chapter yang ada
        $progressMap = Progress::where('student_id', $student->id)
            ->whereIn('chapter_id', $chapters->pluck('id'))
            ->get()
            ->keyBy('chapter_id');

        // Gabungkan data chapter dengan status progress
        $chaptersWithProgress = $chapters->map(function (Chapter $chapter) use ($progressMap) {
            $progress = $progressMap->get($chapter->id);

            return [
                'id' => $chapter->id,
                'order_number' => $chapter->order_number,
                'title' => $chapter->title,
                'description' => $chapter->description,
                'status' => $progress?->status ?? 'locked',
            ];
        });

        return Inertia::render('Siswa/Chapters/Index', [
            'chapters' => $chaptersWithProgress,
            'flash' => [
                'error' => session('error'),
                'success' => session('success'),
            ],
        ]);
    }

    /**
     * Tampilkan detail satu chapter beserta materi, tugas, dan progress siswa.
     * (Harus lolos middleware CheckChapterAccess terlebih dahulu)
     */
    public function show(Request $request, Chapter $chapter): Response
    {
        /** @var \App\Models\User $student */
        $student = $request->user();

        // Muat relasi: materials (urut), assignment, dan progress siswa saat ini
        $chapter->load([
            'materials' => fn ($q) => $q->orderBy('order_number'),
            'assignment',
        ]);

        $progress = Progress::where('student_id', $student->id)
            ->where('chapter_id', $chapter->id)
            ->first();

        // Ambil submission terbaru milik siswa untuk assignment ini (jika ada)
        $latestSubmission = null;
        $submissionHistory = [];
        if ($chapter->assignment) {
            $latestSubmission = $student->submissions()
                ->where('assignment_id', $chapter->assignment->id)
                ->where('is_latest', true)
                ->first();

            $submissionHistory = $student->submissions()
                ->where('assignment_id', $chapter->assignment->id)
                ->orderBy('attempt_number', 'desc')
                ->get()
                ->map(fn ($sub) => [
                    'id' => $sub->id,
                    'original_filename' => $sub->original_filename,
                    'attempt_number' => $sub->attempt_number,
                    'submitted_at' => $sub->submitted_at?->toIso8601String(),
                    'score' => $sub->score,
                    'feedback' => $sub->feedback,
                    'is_latest' => $sub->is_latest,
                ]);
        }

        return Inertia::render('Siswa/Chapters/Show', [
            'chapter' => [
                'id' => $chapter->id,
                'order_number' => $chapter->order_number,
                'title' => $chapter->title,
                'description' => $chapter->description,
                'materials' => $chapter->materials->map(fn ($m) => [
                    'id' => $m->id,
                    'title' => $m->title,
                    'type' => $m->type,
                    'content' => $m->content,
                    'file_path' => $m->file_path,
                    'external_url' => $m->external_url,
                    'order_number' => $m->order_number,
                ]),
                'assignment' => $chapter->assignment ? [
                    'id' => $chapter->assignment->id,
                    'title' => $chapter->assignment->title,
                    'description' => $chapter->assignment->description,
                    'deadline' => $chapter->assignment->deadline?->toIso8601String(),
                    'allowed_extensions' => $chapter->assignment->allowed_extensions,
                    'max_file_size' => $chapter->assignment->max_file_size,
                ] : null,
            ],
            'progress' => $progress ? [
                'status' => $progress->status,
                'unlocked_at' => $progress->unlocked_at?->toIso8601String(),
                'submitted_at' => $progress->submitted_at?->toIso8601String(),
                'graded_at' => $progress->graded_at?->toIso8601String(),
            ] : null,
            'latestSubmission' => $latestSubmission ? [
                'id' => $latestSubmission->id,
                'original_filename' => $latestSubmission->original_filename,
                'attempt_number' => $latestSubmission->attempt_number,
                'submitted_at' => $latestSubmission->submitted_at?->toIso8601String(),
                'score' => $latestSubmission->score,
                'feedback' => $latestSubmission->feedback,
            ] : null,
            'submissionHistory' => $submissionHistory,
            'flash' => [
                'error' => session('error'),
                'success' => session('success'),
            ],
        ]);
    }
}
