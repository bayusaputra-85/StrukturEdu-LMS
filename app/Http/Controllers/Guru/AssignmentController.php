<?php

namespace App\Http\Controllers\Guru;

use App\Http\Controllers\Controller;
use App\Models\Assignment;
use App\Models\Chapter;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class AssignmentController extends Controller
{
    /**
     * Buat atau update assignment untuk chapter (upsert — 1 chapter, 1 assignment).
     */
    public function store(Request $request, Chapter $chapter): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'description' => ['required', 'string'],
            'deadline' => ['nullable', 'date'],
            'max_file_size' => ['required', 'integer', 'min:1', 'max:102400'],
            'allowed_extensions' => ['required', 'string', 'max:200'],
        ], [
            'title.required' => 'Judul tugas wajib diisi.',
            'description.required' => 'Deskripsi/instruksi tugas wajib diisi.',
            'max_file_size.max' => 'Ukuran maksimal file tidak boleh melebihi 100MB.',
        ]);

        // Upsert: update jika sudah ada, create jika belum
        Assignment::updateOrCreate(
            ['chapter_id' => $chapter->id],
            $validated
        );

        return redirect()
            ->route('guru.chapters.edit', $chapter)
            ->with('success', 'Konfigurasi tugas besar berhasil disimpan.');
    }

    /**
     * Update konfigurasi assignment yang sudah ada.
     */
    public function update(Request $request, Assignment $assignment): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'description' => ['required', 'string'],
            'deadline' => ['nullable', 'date'],
            'max_file_size' => ['required', 'integer', 'min:1', 'max:102400'],
            'allowed_extensions' => ['required', 'string', 'max:200'],
        ], [
            'title.required' => 'Judul tugas wajib diisi.',
            'description.required' => 'Deskripsi/instruksi tugas wajib diisi.',
        ]);

        $assignment->update($validated);

        return redirect()
            ->route('guru.chapters.edit', $assignment->chapter_id)
            ->with('success', 'Konfigurasi tugas besar berhasil diperbarui.');
    }
}
