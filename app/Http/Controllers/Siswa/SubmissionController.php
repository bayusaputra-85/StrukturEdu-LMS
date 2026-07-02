<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Assignment;
use App\Models\Progress;
use App\Models\Submission;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\StreamedResponse;

class SubmissionController extends Controller
{
    /**
     * Kirim/unggah file tugas siswa.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Assignment  $assignment
     * @return \Illuminate\Http\RedirectResponse
     */
    public function store(Request $request, Assignment $assignment): RedirectResponse
    {
        /** @var \App\Models\User $student */
        $student = $request->user();

        // Ambil data progress untuk memastikan siswa punya akses ke bab ini
        $progress = Progress::where('student_id', $student->id)
            ->where('chapter_id', $assignment->chapter_id)
            ->first();

        if (! $progress || $progress->status === 'locked') {
            return redirect()
                ->back()
                ->with('error', 'Anda belum dapat mengirimkan tugas untuk bab yang terkunci.');
        }

        // Jika sudah dinilai dan lulus KKM (nilai >= 70), tidak boleh resubmit
        $latestSubmission = Submission::where('student_id', $student->id)
            ->where('assignment_id', $assignment->id)
            ->where('is_latest', true)
            ->first();

        if ($latestSubmission && $latestSubmission->score !== null && $latestSubmission->score >= 70) {
            return redirect()
                ->back()
                ->with('error', 'Tugas Anda sudah dinilai tuntas, tidak dapat mengirimkan kembali.');
        }

        $maxSize = $assignment->max_file_size ?? 51200; // default 50MB
        $allowedExts = $assignment->allowed_extensions ?? 'pdf,dwg,skp,zip,rar';

        $request->validate([
            'file' => [
                'required',
                'file',
                "max:{$maxSize}",
                "mimes:{$allowedExts}",
            ],
        ], [
            'file.required' => 'Pilih file terlebih dahulu sebelum mengunggah.',
            'file.file' => 'Berkas yang diunggah tidak valid.',
            'file.max' => 'Ukuran file maksimal adalah ' . round($maxSize / 1024) . 'MB.',
            'file.mimes' => "Ekstensi file yang diizinkan: {$allowedExts}.",
        ]);

        $file = $request->file('file');
        $originalName = $file->getClientOriginalName();
        $extension = $file->getClientOriginalExtension();
        $storedName = Str::uuid() . '.' . $extension;

        // Simpan ke storage private (storage/app/private/submissions/)
        $filePath = $file->storeAs('private/submissions', $storedName);

        // Cari tahu jumlah percobaan sebelumnya
        $previousAttemptsCount = Submission::where('student_id', $student->id)
            ->where('assignment_id', $assignment->id)
            ->count();
        $attemptNumber = $previousAttemptsCount + 1;

        // Set is_latest = false pada submission sebelumnya
        Submission::where('student_id', $student->id)
            ->where('assignment_id', $assignment->id)
            ->update(['is_latest' => false]);

        // Simpan submission baru
        Submission::create([
            'assignment_id' => $assignment->id,
            'student_id' => $student->id,
            'original_filename' => $originalName,
            'stored_filename' => $storedName,
            'file_path' => $filePath,
            'file_size' => round($file->getSize() / 1024), // simpan dalam KB
            'file_extension' => $extension,
            'attempt_number' => $attemptNumber,
            'is_latest' => true,
            'submitted_at' => now(),
        ]);

        // Perbarui status progress bab ini menjadi submitted
        $progress->update([
            'status' => 'submitted',
            'submitted_at' => now(),
        ]);

        return redirect()
            ->back()
            ->with('success', 'Tugas berhasil dikirimkan.');
    }

    /**
     * Unduh file tugas siswa (private).
     *
     * @param  \App\Models\Submission  $submission
     * @return \Symfony\Component\HttpFoundation\StreamedResponse
     */
    public function download(Submission $submission): StreamedResponse
    {
        $user = auth()->user();

        // Validasi akses: Hanya siswa pemilik tugas, guru, atau admin yang bisa mengunduh
        if ($user->role === 'siswa' && $submission->student_id !== $user->id) {
            abort(403, 'Anda tidak memiliki akses untuk mengunduh berkas ini.');
        }

        if (! Storage::exists($submission->file_path)) {
            abort(404, 'Berkas tidak ditemukan di server.');
        }

        return Storage::download($submission->file_path, $submission->original_filename);
    }
}
