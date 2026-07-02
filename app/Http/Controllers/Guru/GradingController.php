<?php

namespace App\Http\Controllers\Guru;

use App\Http\Controllers\Controller;
use App\Models\Chapter;
use App\Models\Progress;
use App\Models\Submission;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class GradingController extends Controller
{
    /**
     * Tampilkan daftar submission terbaru (is_latest = true) dengan filter status.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Inertia\Response
     */
    public function index(Request $request): Response
    {
        $statusFilter = $request->input('status', 'all'); // all, pending, graded

        $submissionsQuery = Submission::with(['student', 'assignment.chapter'])
            ->where('is_latest', true);

        if ($statusFilter === 'pending') {
            $submissionsQuery->whereNull('score');
        } elseif ($statusFilter === 'graded') {
            $submissionsQuery->whereNotNull('score');
        }

        $submissions = $submissionsQuery->orderBy('submitted_at', 'desc')
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Guru/Grading/Index', [
            'submissions' => $submissions,
            'filters' => [
                'status' => $statusFilter,
            ],
            'flash' => [
                'success' => session('success'),
                'error' => session('error'),
            ],
        ]);
    }

    /**
     * Tampilkan detail submission beserta seluruh riwayat percobaan (attempts).
     *
     * @param  \App\Models\Submission  $submission
     * @return \Inertia\Response
     */
    public function show(Submission $submission): Response
    {
        $submission->load(['student', 'assignment.chapter']);

        $attempts = Submission::where('student_id', $submission->student_id)
            ->where('assignment_id', $submission->assignment_id)
            ->orderBy('attempt_number', 'asc')
            ->get();

        return Inertia::render('Guru/Grading/Show', [
            'submission' => $submission,
            'attempts' => $attempts,
            'flash' => [
                'success' => session('success'),
                'error' => session('error'),
            ],
        ]);
    }

    /**
     * Berikan nilai dan feedback untuk satu submission.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Submission  $submission
     * @return \Illuminate\Http\RedirectResponse
     */
    public function grade(Request $request, Submission $submission): RedirectResponse
    {
        $validated = $request->validate([
            'score' => ['required', 'integer', 'min:0', 'max:100'],
            'feedback' => ['nullable', 'string'],
        ], [
            'score.required' => 'Nilai wajib diisi.',
            'score.integer' => 'Nilai harus berupa angka bulat.',
            'score.min' => 'Nilai minimal adalah 0.',
            'score.max' => 'Nilai maksimal adalah 100.',
        ]);

        DB::transaction(function () use ($submission, $validated) {
            // Update data submission
            $submission->update([
                'score' => $validated['score'],
                'feedback' => $validated['feedback'] ?? null,
                'graded_by' => auth()->id(),
                'graded_at' => now(),
            ]);

            $assignment = $submission->assignment;
            $chapter = $assignment->chapter;
            $studentId = $submission->student_id;

            // Cari progress untuk bab saat ini
            $progress = Progress::where('student_id', $studentId)
                ->where('chapter_id', $chapter->id)
                ->first();

            if ($validated['score'] >= 70) {
                // Lulus KKM (70) -> perbarui progress bab saat ini ke graded
                if ($progress) {
                    $progress->update([
                        'status' => 'graded',
                        'graded_at' => now(),
                    ]);
                }

                // Unlock bab berikutnya jika ada
                $nextChapter = Chapter::where('status', 'published')
                    ->where('order_number', '>', $chapter->order_number)
                    ->orderBy('order_number', 'asc')
                    ->first();

                if ($nextChapter) {
                    Progress::updateOrCreate(
                        ['student_id' => $studentId, 'chapter_id' => $nextChapter->id],
                        ['status' => 'unlocked', 'unlocked_at' => now()]
                    );
                }
            } else {
                // Di bawah KKM -> status progress bab tetap submitted (tidak berubah ke graded)
                if ($progress) {
                    $progress->update([
                        'status' => 'submitted',
                    ]);
                }
            }
        });

        $message = $validated['score'] >= 70
            ? 'Tugas berhasil dinilai dan bab berikutnya telah terbuka bagi siswa.'
            : 'Tugas telah dinilai di bawah KKM. Siswa perlu mengirimkan perbaikan.';

        return redirect()
            ->back()
            ->with('success', $message);
    }

    /**
     * Berikan nilai massal (bulk grading) untuk beberapa submission sekaligus.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function bulkGrade(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'submission_ids' => ['required', 'array'],
            'submission_ids.*' => ['required', 'exists:submissions,id'],
            'score' => ['required', 'integer', 'min:0', 'max:100'],
            'feedback' => ['nullable', 'string'],
        ], [
            'submission_ids.required' => 'Pilih tugas yang ingin dinilai terlebih dahulu.',
            'score.required' => 'Nilai massal wajib diisi.',
            'score.integer' => 'Nilai massal harus berupa angka bulat.',
            'score.min' => 'Nilai minimal adalah 0.',
            'score.max' => 'Nilai maksimal adalah 100.',
        ]);

        DB::transaction(function () use ($validated) {
            $submissions = Submission::whereIn('id', $validated['submission_ids'])->get();

            foreach ($submissions as $submission) {
                // Update submission
                $submission->update([
                    'score' => $validated['score'],
                    'feedback' => $validated['feedback'] ?? null,
                    'graded_by' => auth()->id(),
                    'graded_at' => now(),
                ]);

                $assignment = $submission->assignment;
                $chapter = $assignment->chapter;
                $studentId = $submission->student_id;

                $progress = Progress::where('student_id', $studentId)
                    ->where('chapter_id', $chapter->id)
                    ->first();

                if ($validated['score'] >= 70) {
                    // Lulus KKM (70)
                    if ($progress) {
                        $progress->update([
                            'status' => 'graded',
                            'graded_at' => now(),
                        ]);
                    }

                    // Unlock bab berikutnya jika ada
                    $nextChapter = Chapter::where('status', 'published')
                        ->where('order_number', '>', $chapter->order_number)
                        ->orderBy('order_number', 'asc')
                        ->first();

                    if ($nextChapter) {
                        Progress::updateOrCreate(
                            ['student_id' => $studentId, 'chapter_id' => $nextChapter->id],
                            ['status' => 'unlocked', 'unlocked_at' => now()]
                        );
                    }
                } else {
                    // Di bawah KKM
                    if ($progress) {
                        $progress->update([
                            'status' => 'submitted',
                        ]);
                    }
                }
            }
        });

        $count = count($validated['submission_ids']);
        return redirect()
            ->back()
            ->with('success', "Berhasil menilai {$count} tugas secara massal.");
    }
}
