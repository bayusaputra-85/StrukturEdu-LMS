<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     * Urutan harus diperhatikan karena ada foreign key dependencies:
     * 1. Users (tidak ada FK)
     * 2. Chapters (FK: guru_id -> users)
     * 3. Assignments (FK: chapter_id -> chapters)
     * 4. Progress (FK: student_id -> users, chapter_id -> chapters)
     */
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            ChapterSeeder::class,
            AssignmentSeeder::class,
            ProgressSeeder::class,
        ]);
    }
}
