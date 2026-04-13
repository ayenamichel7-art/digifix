<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class QuoteController extends Controller
{
    public function download($id)
    {
        $ticket = Ticket::with('user')->findOrFail($id);
        \Illuminate\Support\Facades\Gate::authorize('view', $ticket);

        if (!$ticket->estimated_price) {
            return response()->json(['message' => 'Aucun montant n\'a été défini pour ce ticket.'], 400);
        }

        $pdf = Pdf::loadView('pdf.quote', compact('ticket'));
        
        return $pdf->download("devis_digifix_{$ticket->id}.pdf");
    }
}
