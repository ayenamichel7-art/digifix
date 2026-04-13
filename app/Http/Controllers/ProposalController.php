<?php

namespace App\Http\Controllers;

use App\Models\Proposal;
use App\Models\Ticket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Mail;
use App\Mail\ProposalActionNotification;
use App\Models\User;

class ProposalController extends Controller
{
    public function store(Request $request, Ticket $ticket)
    {
        Gate::authorize('create', Proposal::class);

        $validated = $request->validate([
            'content' => 'required|string',
            'price' => 'nullable|numeric',
            'estimated_time' => 'nullable|string',
        ]);

        $proposal = $ticket->proposals()->create($validated);
        $ticket->update(['status' => 'proposed']);

        return response()->json($proposal, 201);
    }

    public function update(Request $request, Proposal $proposal)
    {
        Gate::authorize('update', $proposal);
        $ticket = $proposal->ticket;

        $validated = $request->validate([
            'status' => 'required|in:accepted,rejected',
        ]);

        $updateData = ['status' => $validated['status']];
        if ($validated['status'] === 'accepted') {
            $updateData['accepted_at'] = now();
            $ticket->update(['status' => 'accepted']);
        }

        $proposal->update($updateData);

        // Notifier les administrateurs
        try {
            $adminEmails = User::where('is_admin', true)->pluck('email')->toArray();
            if (!empty($adminEmails)) {
                Mail::to($adminEmails)->queue(new ProposalActionNotification($proposal, $validated['status']));
            }
        } catch (\Exception $e) {
            \Log::error('Erreur notification admin proposition: ' . $e->getMessage());
        }

        return $proposal;
    }
}
