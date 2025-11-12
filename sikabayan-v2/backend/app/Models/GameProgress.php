<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GameProgress extends Model
{
    use HasFactory;

    protected $table = 'game_progress';

    protected $fillable = [
        'user_id',
        'level',
        'game_type',
        'score',
        'max_score',
        'attempts',
        'time_spent',
        'is_completed',
        'detailed_stats',
        'completed_at',
    ];

    protected $casts = [
        'is_completed' => 'boolean',
        'detailed_stats' => 'array',
        'completed_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}