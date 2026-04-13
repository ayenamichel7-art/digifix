<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Proposal extends Model
{
    use HasFactory;

    protected $fillable = ['ticket_id', 'content', 'price', 'estimated_time', 'status', 'accepted_at'];

    protected static function booted()
    {
        static::saved(fn () => Cache::forget('admin.dashboard.stats'));
        static::deleted(fn () => Cache::forget('admin.dashboard.stats'));
    }

    public function ticket()
    {
        return $this->belongsTo(Ticket::class);
    }
}
