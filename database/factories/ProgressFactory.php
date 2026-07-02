<?php

namespace Database\Factories;

use App\Models\Chapter;
use App\Models\Progress;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Progress>
 */
class ProgressFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'student_id' => User::factory()->state(['role' => 'siswa']),
            'chapter_id' => Chapter::factory(),
            'status' => 'locked',
            'unlocked_at' => null,
            'submitted_at' => null,
            'graded_at' => null,
        ];
    }

    /**
     * State: progress terkunci.
     */
    public function locked(): static
    {
        return $this->state(['status' => 'locked', 'unlocked_at' => null]);
    }

    /**
     * State: progress sudah di-unlock.
     */
    public function unlocked(): static
    {
        return $this->state(['status' => 'unlocked', 'unlocked_at' => now()]);
    }

    /**
     * State: tugas sudah dikumpulkan (menunggu penilaian).
     */
    public function submitted(): static
    {
        return $this->state([
            'status' => 'submitted',
            'unlocked_at' => now()->subDays(3),
            'submitted_at' => now()->subDay(),
        ]);
    }

    /**
     * State: sudah dinilai (graded).
     */
    public function graded(): static
    {
        return $this->state([
            'status' => 'graded',
            'unlocked_at' => now()->subDays(5),
            'submitted_at' => now()->subDays(3),
            'graded_at' => now()->subDay(),
        ]);
    }
}
