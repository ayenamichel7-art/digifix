<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'category_id', 'title', 'description', 'status', 'priority', 'client_phone', 'contact_method', 'company_name', 'estimated_price', 'solution_details'];

    protected static function booted()
    {
        static::saved(fn () => \Illuminate\Support\Facades\Cache::forget('admin.dashboard.stats'));
        static::deleted(fn () => \Illuminate\Support\Facades\Cache::forget('admin.dashboard.stats'));
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function proposals()
    {
        return $this->hasMany(Proposal::class);
    }

    public function attachments()
    {
        return $this->hasMany(Attachment::class);
    }

    public function messages()
    {
        return $this->hasMany(Message::class);
    }
}
