<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['chapter_id', 'title', 'type', 'content', 'file_path', 'external_url', 'order_number'])]
class Material extends Model
{
    use HasFactory;

    /**
     * Chapter yang memiliki materi ini.
     */
    public function chapter(): BelongsTo
    {
        return $this->belongsTo(Chapter::class);
    }
}
