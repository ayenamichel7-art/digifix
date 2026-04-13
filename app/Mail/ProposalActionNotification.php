<?php

namespace App\Mail;

use App\Models\Proposal;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ProposalActionNotification extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public $proposal;

    public $status;

    /**
     * Create a new message instance.
     */
    public function __construct(Proposal $proposal, string $status)
    {
        $this->proposal = $proposal;
        $this->status = $status;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $action = $this->status === 'accepted' ? 'ACCEPTÉE' : 'REFUSÉE';

        return new Envelope(
            subject: "ALERTE: Proposition {$action} pour le Projet #{$this->proposal->ticket_id}",
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.proposal_action',
        );
    }
}
