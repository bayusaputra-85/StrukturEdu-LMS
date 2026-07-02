<?php

namespace App\Http\Middleware;

use App\Models\Chapter;
use App\Models\Progress;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckChapterAccess
{
    /**
     * Handle an incoming request.
     *
     * Logika sequential locking:
     * - Bab 1 selalu bisa diakses (firstOrCreate progress = unlocked)
     * - Bab N hanya bisa diakses jika bab N-1 sudah berstatus 'graded'
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        /** @var \App\Models\User $student */
        $student = $request->user();

        /** @var Chapter $chapter */
        $chapter = $request->route('chapter');

        // Pastikan chapter ada dan di-publish
        if (! $chapter || $chapter->status !== 'published') {
            abort(404);
        }

        // Bab 1 selalu bisa diakses — buat progress 'unlocked' jika belum ada
        if ($chapter->order_number === 1) {
            Progress::firstOrCreate(
                ['student_id' => $student->id, 'chapter_id' => $chapter->id],
                ['status' => 'unlocked', 'unlocked_at' => now()]
            );

            return $next($request);
        }

        // Cari chapter sebelumnya (order_number - 1)
        $previousChapter = Chapter::where('order_number', $chapter->order_number - 1)->first();

        if (! $previousChapter) {
            // Tidak ada bab sebelumnya, berarti ini bab pertama dengan order bukan 1
            // Anggap bisa diakses
            return $next($request);
        }

        // Cek progress siswa pada bab sebelumnya
        $previousProgress = Progress::where('student_id', $student->id)
            ->where('chapter_id', $previousChapter->id)
            ->first();

        // Jika belum ada progress atau belum graded → tolak akses
        if (! $previousProgress || $previousProgress->status !== 'graded') {
            return redirect()
                ->route('siswa.chapters.index')
                ->with('error', "Anda harus menyelesaikan Bab {$previousChapter->order_number}: \"{$previousChapter->title}\" dan mendapat penilaian terlebih dahulu.");
        }

        // Bab sebelumnya sudah graded → unlock bab ini jika belum
        Progress::updateOrCreate(
            ['student_id' => $student->id, 'chapter_id' => $chapter->id],
            ['status' => 'unlocked', 'unlocked_at' => now()]
        );

        return $next($request);
    }
}
