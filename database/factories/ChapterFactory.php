<?php

namespace Database\Factories;

use App\Models\Chapter;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Chapter>
 */
class ChapterFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'guru_id' => User::factory()->state(['role' => 'guru']),
            'title' => fake()->sentence(4),
            'description' => fake()->paragraph(),
            'order_number' => fake()->unique()->numberBetween(1, 100),
            'status' => 'published',
        ];
    }

    /**
     * State: chapter berstatus draft.
     */
    public function draft(): static
    {
        return $this->state(['status' => 'draft']);
    }

    /**
     * State: chapter berstatus published.
     */
    public function published(): static
    {
        return $this->state(['status' => 'published']);
    }
}
