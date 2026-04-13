<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Proposal extends Model
{
    use HasFactory;

    protected $fillable = ['ticket_id', 'content', 'price', 'estimated_time', 'status', 'accepted_at'];

    protected static function booted()
    {
        static::saved(fn () => \Illuminate\Support\Facades\Cache::forget('admin.dashboard.stats'));
        static::deleted(fn () => \Illuminate\Support\Facades\Cache::forget('admin.dashboard.stats'));
    }

    public function ticket()
    {
        return $this->belongsTo(Ticket::class);
    }
}
