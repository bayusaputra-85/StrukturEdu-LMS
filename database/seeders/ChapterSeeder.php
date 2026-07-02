<?php

namespace Database\Seeders;

use App\Models\Chapter;
use App\Models\User;
use Illuminate\Database\Seeder;

class ChapterSeeder extends Seeder
{
    /**
     * Seed 4 chapter mata pelajaran DPIB.
     */
    public function run(): void
    {
        $guru = User::where('email', 'guru@strukturedu.test')->firstOrFail();

        $chapters = [
            [
                'title' => 'Pengenalan AutoCAD',
                'description' => 'Mengenal antarmuka AutoCAD, perintah dasar, dan pengaturan workspace untuk menggambar teknik bangunan.',
                'order_number' => 1,
                'status' => 'published',
            ],
            [
                'title' => 'Menggambar Denah Lantai Dasar',
                'description' => 'Teknik menggambar denah lantai dasar menggunakan perintah Line, Arc, dan dimensi yang tepat sesuai standar gambar teknik.',
                'order_number' => 2,
                'status' => 'published',
            ],
            [
                'title' => 'Tampak & Potongan Bangunan',
                'description' => 'Cara membuat gambar tampak depan, belakang, samping, serta gambar potongan bangunan secara proporsional.',
                'order_number' => 3,
                'status' => 'published',
            ],
            [
                'title' => 'Struktur Atap & Detail Konstruksi',
                'description' => 'Menggambar rencana atap, detail kuda-kuda, dan detail konstruksi lainnya menggunakan AutoCAD.',
                'order_number' => 4,
                'status' => 'published',
            ],
        ];

        foreach ($chapters as $data) {
            Chapter::create(array_merge($data, ['guru_id' => $guru->id]));
        }
    }
}
