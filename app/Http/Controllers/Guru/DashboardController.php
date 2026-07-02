<?php

namespace App\Http\Controllers\Guru;

use App\Http\Controllers\Controller;
use App\Models\Chapter;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Tampilkan dashboard guru dengan statistik real.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Inertia\Response
     */
    public function index(Request $request): Response
    {
        // Hitung statistik
        $totalChapters = Chapter::count();
        $totalStudents = User::where('role', 'siswa')->where('is_active', true)->count();
        $pendingGradingCount = Submission::where('is_latest', true)->whereNull('score')->count();

        // Hitung persentase kelulusan (nilai >= 70 dari total yang sudah dinilai)
        $totalGraded = Submission::where('is_latest', true)->whereNotNull('score')->count();
        $passedCount = Submission::where('is_latest', true)->whereNotNull('score')->where('score', '>=', 70)->count();
        $passingRate = $totalGraded > 0 ? round(($passedCount / $totalGraded) * 100) : 0;

        // Ambil 5 submission masuk terbaru yang belum dinilai
        $recentSubmissions = Submission::with(['student', 'assignment.chapter'])
            ->where('is_latest', true)
            ->whereNull('score')
            ->orderBy('submitted_at', 'desc')
            ->limit(5)
            ->get()
            ->map(fn ($sub) => [
                'id' => $sub->id,
                'student_name' => $sub->student->name,
                'student_nis' => $sub->student->nis_nip,
                'assignment_title' => $sub->assignment->title,
                'chapter_order' => $sub->assignment->chapter->order_number,
                'submitted_at_human' => $sub->submitted_at->diffForHumans(),
            ]);

        return Inertia::render('Guru/Dashboard', [
            'stats' => [
                'total_chapters' => $totalChapters,
                'total_students' => $totalStudents,
                'pending_grading_count' => $pendingGradingCount,
                'passing_rate' => $passingRate,
            ],
            'recentSubmissions' => $recentSubmissions,
        ]);
    }
}
