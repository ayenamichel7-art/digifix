<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Attachment extends Model
{
    protected $fillable = [
        'ticket_id',
        'file_path',
        'filename',
        'mime_type',
    ];

    protected $appends = ['file_url'];

    public function getFileUrlAttribute()
    {
        return $this->file_path
            ? Storage::url($this->file_path)
            : null;
    }

    public function ticket()
    {
        return $this->belongsTo(Ticket::class);
    }
}
