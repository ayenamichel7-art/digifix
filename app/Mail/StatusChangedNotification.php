<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class StatusChangedNotification extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public $ticket;

    public $oldStatus;

    public function __construct($ticket, $oldStatus)
    {
        $this->ticket = $ticket;
        $this->oldStatus = $oldStatus;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "DigiFix — Projet #{$this->ticket->id} : Mise à jour de statut",
        );
    }

    public function content(): Content
    {
        return new Content(view: 'emails.status_changed');
    }

    public function attachments(): array
    {
        return [];
    }
}
