<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use App\Models\Proposal;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Auth;

class InvoiceController extends Controller
{
    public function generate($ticketId)
    {
        $ticket = Ticket::with(['user', 'category', 'proposals' => function($q) {
            $q->where('status', 'accepted');
        }])->findOrFail($ticketId);

        Gate::authorize('view', $ticket);

        $proposal = $ticket->proposals->where('status', 'accepted')->first();

        if (!$proposal) {
            return response()->json(['message' => 'No accepted proposal for this ticket.'], 404);
        }

        $pdf = Pdf::loadView('pdf.invoice', compact('ticket', 'proposal'))
                  ->setPaper('a4', 'portrait');

        return $pdf->download("facture-digifix-{$ticket->id}.pdf");
    }

    public function generateReport($ticketId)
    {
        $ticket = Ticket::with(['user', 'category'])->findOrFail($ticketId);
        
        Gate::authorize('view', $ticket);

        $pdf = Pdf::loadView('pdf.ticket_report', compact('ticket'))
                  ->setPaper('a4', 'portrait');

        return $pdf->download("rapport-digifix-{$ticket->id}.pdf");
    }
}
