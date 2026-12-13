<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PqGridLayout extends Model
{
    protected $table = 'pq_grid_layouts';

    protected $fillable = [
        'user_id',
        'created_by_user_id',
        'proceso',
        'grid_id',
        'layout_name',
        'state_json',
        'is_system',
    ];

    protected $casts = [
        'is_system' => 'boolean',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** Usuario creador (GEN-11): soporta user_id y/o created_by_user_id en BD. */
    public function ownerUserId(): int
    {
        $createdBy = $this->attributes['created_by_user_id'] ?? null;
        $userId = $this->attributes['user_id'] ?? null;

        return (int) ($createdBy ?? $userId ?? 0);
    }
}
