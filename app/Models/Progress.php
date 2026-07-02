<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['student_id', 'chapter_id', 'status', 'unlocked_at', 'submitted_at', 'graded_at'])]
class Progress extends Model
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
            'unlocked_at' => 'datetime',
            'submitted_at' => 'datetime',
            'graded_at' => 'datetime',
        ];
    }

    /**
     * Siswa yang memiliki progress ini.
     */
    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    /**
     * Chapter yang terkait dengan progress ini.
     */
    public function chapter(): BelongsTo
    {
        return $this->belongsTo(Chapter::class);
    }

    /**
     * Scope: hanya progress yang sudah dinilai (graded).
     *
     * @param  Builder<Progress>  $query
     */
    public function scopeGraded(Builder $query): Builder
    {
        return $query->where('status', 'graded');
    }

    /**
     * Scope: hanya progress yang masih terkunci (locked).
     *
     * @param  Builder<Progress>  $query
     */
    public function scopeLocked(Builder $query): Builder
    {
        return $query->where('status', 'locked');
    }

    /**
     * Scope: hanya progress yang sudah di-unlock (unlocked).
     *
     * @param  Builder<Progress>  $query
     */
    public function scopeUnlocked(Builder $query): Builder
    {
        return $query->where('status', 'unlocked');
    }

    /**
     * Scope: hanya progress yang sudah disubmit (submitted).
     *
     * @param  Builder<Progress>  $query
     */
    public function scopeSubmitted(Builder $query): Builder
    {
        return $query->where('status', 'submitted');
    }
}
