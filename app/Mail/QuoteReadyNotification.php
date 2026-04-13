<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class QuoteReadyNotification extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public $ticket;

    public function __construct($ticket)
    {
        $this->ticket = $ticket;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "DigiFix — Votre Devis Proforma est prêt (Projet #{$this->ticket->id})",
        );
    }

    public function content(): Content
    {
        return new Content(view: 'emails.quote_ready');
    }

    public function attachments(): array
    {
        return [];
    }
}
