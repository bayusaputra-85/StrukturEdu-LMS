<?php

namespace App\Http\Controllers\Guru;

use App\Http\Controllers\Controller;
use App\Models\Chapter;
use App\Models\Submission;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ChapterController extends Controller
{
    /**
     * Daftar semua chapter dengan statistik materi dan submission.
     */
    public function index(): Response
    {
        $chapters = Chapter::withCount(['materials', 'progresses'])
            ->with(['assignment.submissions' => fn ($q) => $q->where('is_latest', true)])
            ->orderBy('order_number')
            ->get()
            ->map(fn (Chapter $chapter) => [
                'id' => $chapter->id,
                'order_number' => $chapter->order_number,
                'title' => $chapter->title,
                'description' => $chapter->description,
                'status' => $chapter->status,
                'materials_count' => $chapter->materials_count,
                'progresses_count' => $chapter->progresses_count,
                'pending_submissions' => $chapter->assignment
                    ? $chapter->assignment->submissions->whereNull('score')->count()
                    : 0,
            ]);

        return Inertia::render('Guru/Chapters/Index', [
            'chapters' => $chapters,
            'flash' => [
                'success' => session('success'),
                'error' => session('error'),
            ],
        ]);
    }

    /**
     * Form buat chapter baru.
     */
    public function create(): Response
    {
        // Saran nomor urut berikutnya
        $nextOrder = (Chapter::max('order_number') ?? 0) + 1;

        return Inertia::render('Guru/Chapters/Create', [
            'nextOrder' => $nextOrder,
        ]);
    }

    /**
     * Simpan chapter baru.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'order_number' => ['required', 'integer', 'min:1', 'unique:chapters,order_number'],
            'description' => ['nullable', 'string'],
            'status' => ['required', 'in:draft,published'],
        ], [
            'order_number.unique' => 'Nomor urut ini sudah digunakan oleh bab lain.',
            'title.required' => 'Judul bab wajib diisi.',
            'order_number.required' => 'Nomor urut wajib diisi.',
        ]);

        /** @var \App\Models\User $guru */
        $guru = $request->user();

        Chapter::create(array_merge($validated, ['guru_id' => $guru->id]));

        return redirect()
            ->route('guru.chapters.index')
            ->with('success', "Bab \"{$validated['title']}\" berhasil ditambahkan.");
    }

    /**
     * Form edit chapter beserta data materi dan assignment.
     */
    public function edit(Chapter $chapter): Response
    {
        $chapter->load([
            'materials' => fn ($q) => $q->orderBy('order_number'),
            'assignment',
        ]);

        return Inertia::render('Guru/Chapters/Edit', [
            'chapter' => [
                'id' => $chapter->id,
                'order_number' => $chapter->order_number,
                'title' => $chapter->title,
                'description' => $chapter->description,
                'status' => $chapter->status,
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
                    'deadline' => $chapter->assignment->deadline?->format('Y-m-d\TH:i'),
                    'max_file_size' => $chapter->assignment->max_file_size,
                    'allowed_extensions' => $chapter->assignment->allowed_extensions,
                ] : null,
            ],
            'flash' => [
                'success' => session('success'),
                'error' => session('error'),
            ],
        ]);
    }

    /**
     * Update data chapter.
     */
    public function update(Request $request, Chapter $chapter): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'order_number' => ['required', 'integer', 'min:1', "unique:chapters,order_number,{$chapter->id}"],
            'description' => ['nullable', 'string'],
            'status' => ['required', 'in:draft,published'],
        ], [
            'order_number.unique' => 'Nomor urut ini sudah digunakan oleh bab lain.',
            'title.required' => 'Judul bab wajib diisi.',
        ]);

        $chapter->update($validated);

        return redirect()
            ->route('guru.chapters.edit', $chapter)
            ->with('success', 'Data bab berhasil diperbarui.');
    }

    /**
     * Hapus chapter — tidak boleh ada submission aktif.
     */
    public function destroy(Chapter $chapter): RedirectResponse
    {
        // Cek apakah ada submission aktif terkait assignment bab ini
        if ($chapter->assignment) {
            $hasSubmissions = Submission::where('assignment_id', $chapter->assignment->id)->exists();
            if ($hasSubmissions) {
                return redirect()
                    ->route('guru.chapters.index')
                    ->with('error', "Bab \"{$chapter->title}\" tidak dapat dihapus karena sudah ada tugas yang dikumpulkan siswa.");
            }
        }

        $title = $chapter->title;
        $chapter->delete();

        return redirect()
            ->route('guru.chapters.index')
            ->with('success', "Bab \"{$title}\" berhasil dihapus.");
    }
}
