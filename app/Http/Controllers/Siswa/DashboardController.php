<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Chapter;
use App\Models\Progress;
use App\Models\Submission;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Tampilkan dashboard siswa dengan data real.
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

        // Gabungkan data chapter dengan status progress untuk daftar alur belajar
        $chaptersData = $chapters->map(function (Chapter $chapter) use ($progressMap) {
            $progress = $progressMap->get($chapter->id);
            return [
                'id' => $chapter->id,
                'order_number' => $chapter->order_number,
                'title' => $chapter->title,
                'description' => $chapter->description,
                'status' => $progress?->status ?? 'locked',
            ];
        });

        // Hitung statistik progres
        $completedCount = $progressMap->filter(fn ($p) => $p->status === 'graded')->count();

        // Bab aktif: Bab pertama yang statusnya 'unlocked' atau 'submitted'
        $activeChapter = $chapters->first(function (Chapter $chapter) use ($progressMap) {
            $status = $progressMap->get($chapter->id)?->status ?? 'locked';
            return $status === 'unlocked' || $status === 'submitted';
        });

        // Total tugas terkirim
        $submittedCount = Submission::where('student_id', $student->id)
            ->where('is_latest', true)
            ->count();

        // Rata-rata nilai dari tugas yang sudah dinilai
        $gradedSubmissions = Submission::where('student_id', $student->id)
            ->whereNotNull('score')
            ->get();
        $averageScore = $gradedSubmissions->avg('score') ?? 0;

        return Inertia::render('Siswa/Dashboard', [
            'chapters' => $chaptersData,
            'stats' => [
                'completed_count' => $completedCount,
                'active_chapter' => $activeChapter ? [
                    'order_number' => $activeChapter->order_number,
                    'title' => $activeChapter->title,
                ] : null,
                'submitted_count' => $submittedCount,
                'average_score' => round($averageScore, 1),
            ]
        ]);
    }
}
