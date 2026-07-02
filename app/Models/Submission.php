<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'assignment_id',
    'student_id',
    'original_filename',
    'stored_filename',
    'file_path',
    'file_size',
    'file_extension',
    'score',
    'feedback',
    'graded_by',
    'graded_at',
    'attempt_number',
    'is_latest',
    'submitted_at',
])]
class Submission extends Model
{
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_latest' => 'boolean',
            'graded_at' => 'datetime',
            'submitted_at' => 'datetime',
            'score' => 'integer',
            'file_size' => 'integer',
            'attempt_number' => 'integer',
        ];
    }

    /**
     * Tugas yang terkait dengan submission ini.
     */
    public function assignment(): BelongsTo
    {
        return $this->belongsTo(Assignment::class);
    }

    /**
     * Siswa yang mengumpulkan submission ini.
     */
    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    /**
     * Guru yang menilai submission ini.
     */
    public function gradedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'graded_by');
    }
}
