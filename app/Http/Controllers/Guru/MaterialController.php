<?php

namespace App\Http\Controllers\Guru;

use App\Http\Controllers\Controller;
use App\Models\Chapter;
use App\Models\Material;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MaterialController extends Controller
{
    /**
     * Simpan materi baru ke chapter tertentu.
     * Mendukung 4 tipe: text, pdf, video_url, file
     */
    public function store(Request $request, Chapter $chapter): RedirectResponse
    {
        $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'type' => ['required', 'in:text,pdf,video_url,file'],
            'order_number' => ['required', 'integer', 'min:1'],
        ]);

        $type = $request->input('type');
        $data = [
            'chapter_id' => $chapter->id,
            'title' => $request->input('title'),
            'type' => $type,
            'order_number' => $request->input('order_number'),
        ];

        switch ($type) {
            case 'text':
                $request->validate(['content' => ['required', 'string']]);
                $data['content'] = $request->input('content');
                break;

            case 'pdf':
                $request->validate([
                    'file' => ['required', 'file', 'mimes:pdf', 'max:51200'],
                ]);
                $data['file_path'] = $this->storeFile($request->file('file'), 'materials');
                break;

            case 'file':
                $request->validate([
                    'file' => ['required', 'file', 'mimes:pdf,dwg,skp,zip,rar', 'max:51200'],
                ]);
                $data['file_path'] = $this->storeFile($request->file('file'), 'materials');
                break;

            case 'video_url':
                $request->validate([
                    'external_url' => ['required', 'url', 'max:500'],
                ]);
                $data['external_url'] = $this->normalizeYoutubeUrl($request->input('external_url'));
                break;
        }

        Material::create($data);

        return redirect()
            ->route('guru.chapters.edit', $chapter)
            ->with('success', 'Materi berhasil ditambahkan.');
    }

    /**
     * Update materi yang sudah ada.
     */
    public function update(Request $request, Material $material): RedirectResponse
    {
        $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'order_number' => ['required', 'integer', 'min:1'],
        ]);

        $type = $material->type;
        $data = [
            'title' => $request->input('title'),
            'order_number' => $request->input('order_number'),
        ];

        switch ($type) {
            case 'text':
                $request->validate(['content' => ['required', 'string']]);
                $data['content'] = $request->input('content');
                break;

            case 'pdf':
            case 'file':
                // Jika ada file baru dikirim, hapus lama dan simpan baru
                if ($request->hasFile('file')) {
                    $request->validate([
                        'file' => ['file', 'mimes:pdf,dwg,skp,zip,rar', 'max:51200'],
                    ]);
                    if ($material->file_path) {
                        Storage::disk('private')->delete($material->file_path);
                    }
                    $data['file_path'] = $this->storeFile($request->file('file'), 'materials');
                }
                break;

            case 'video_url':
                $request->validate([
                    'external_url' => ['required', 'url', 'max:500'],
                ]);
                $data['external_url'] = $this->normalizeYoutubeUrl($request->input('external_url'));
                break;
        }

        $material->update($data);

        return redirect()
            ->route('guru.chapters.edit', $material->chapter_id)
            ->with('success', 'Materi berhasil diperbarui.');
    }

    /**
     * Hapus materi — jika ada file, hapus dari storage.
     */
    public function destroy(Material $material): RedirectResponse
    {
        $chapterId = $material->chapter_id;

        // Hapus file dari storage jika ada
        if ($material->file_path) {
            Storage::disk('private')->delete($material->file_path);
        }

        $material->delete();

        return redirect()
            ->route('guru.chapters.edit', $chapterId)
            ->with('success', 'Materi berhasil dihapus.');
    }

    /**
     * Simpan file ke storage/app/private/materials/ dengan nama UUID.
     */
    private function storeFile(\Illuminate\Http\UploadedFile $file, string $directory): string
    {
        $extension = $file->getClientOriginalExtension();
        $filename = Str::uuid()->toString().'.'.$extension;

        $file->storeAs($directory, $filename, 'private');

        return $directory.'/'.$filename;
    }

    /**
     * Normalisasi URL YouTube ke format standar.
     * Mendukung youtu.be, youtube.com/watch, dan youtube.com/embed.
     */
    private function normalizeYoutubeUrl(string $url): string
    {
        $patterns = [
            '/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/',
        ];

        foreach ($patterns as $pattern) {
            if (preg_match($pattern, $url, $matches)) {
                return "https://www.youtube.com/embed/{$matches[1]}";
            }
        }

        // Jika bukan YouTube, kembalikan URL asli
        return $url;
    }
}
