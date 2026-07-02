<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['chapter_id', 'title', 'description', 'deadline', 'max_file_size', 'allowed_extensions'])]
class Assignment extends Model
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
            'deadline' => 'datetime',
            'max_file_size' => 'integer',
        ];
    }

    /**
     * Chapter yang memiliki tugas ini.
     */
    public function chapter(): BelongsTo
    {
        return $this->belongsTo(Chapter::class);
    }

    /**
     * Semua submission yang masuk untuk tugas ini.
     */
    public function submissions(): HasMany
    {
        return $this->hasMany(Submission::class);
    }
}
