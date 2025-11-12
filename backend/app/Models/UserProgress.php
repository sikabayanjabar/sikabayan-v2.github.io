<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserProgress extends Model
{
    use HasFactory;

    protected $table = 'user_progress';

    protected $fillable = [
        'user_id',
        'current_level',
        'total_levels_completed',
        'total_score',
        'total_time_spent',
        'completion_percentage',
        'huruf_completed',
        'kata_completed',
        'kalimat_completed',
        'achievements',
    ];

    protected $casts = [
        'completion_percentage' => 'decimal:2',
        'achievements' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}