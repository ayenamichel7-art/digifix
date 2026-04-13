<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Gate;

class QuoteController extends Controller
{
    public function download($id)
    {
        $ticket = Ticket::with('user')->findOrFail($id);
        Gate::authorize('view', $ticket);

        if (! $ticket->estimated_price) {
            return response()->json(['message' => 'Aucun montant n\'a été défini pour ce ticket.'], 400);
        }

        $pdf = Pdf::loadView('pdf.quote', compact('ticket'));

        return $pdf->download("devis_digifix_{$ticket->id}.pdf");
    }
}
