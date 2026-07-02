<?php

namespace Database\Seeders;

use App\Models\Assignment;
use App\Models\Chapter;
use Illuminate\Database\Seeder;

class AssignmentSeeder extends Seeder
{
    /**
     * Seed 1 assignment untuk setiap chapter.
     */
    public function run(): void
    {
        $assignmentTitles = [
            1 => 'Tugas Praktik: Menggambar Workspace AutoCAD',
            2 => 'Tugas Praktik: Denah Lantai Dasar Rumah Tinggal',
            3 => 'Tugas Praktik: Gambar Tampak & Potongan Bangunan',
            4 => 'Tugas Praktik: Rencana Atap & Detail Konstruksi',
        ];

        $assignmentDescriptions = [
            1 => 'Buat gambar workspace AutoCAD dengan pengaturan layer, warna, dan jenis garis yang sesuai standar gambar teknik bangunan. Kumpulkan dalam format .dwg.',
            2 => 'Gambarkan denah lantai dasar rumah tinggal tipe 36/72 lengkap dengan dimensi, notasi ruang, dan simbol pintu/jendela. Kumpulkan dalam format .dwg.',
            3 => 'Buat gambar tampak depan, tampak samping, serta minimal 1 gambar potongan dari denah yang sudah dibuat sebelumnya. Kumpulkan dalam format .dwg.',
            4 => 'Gambarkan rencana atap dan detail kuda-kuda sederhana berdasarkan denah rumah tinggal yang sudah ada. Lengkapi dengan notasi material. Kumpulkan dalam format .dwg.',
        ];

        $chapters = Chapter::orderBy('order_number')->get();

        foreach ($chapters as $chapter) {
            Assignment::create([
                'chapter_id' => $chapter->id,
                'title' => $assignmentTitles[$chapter->order_number],
                'description' => $assignmentDescriptions[$chapter->order_number],
                'deadline' => null,
                'max_file_size' => 51200, // 50MB dalam KB
                'allowed_extensions' => 'pdf,dwg,skp,zip,rar',
            ]);
        }
    }
}
