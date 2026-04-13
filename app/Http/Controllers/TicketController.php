<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTicketRequest;
use App\Mail\NewTicketNotification;
use App\Mail\QuoteReadyNotification;
use App\Mail\StatusChangedNotification;
use App\Mail\TicketConfirmationNotification;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;

class TicketController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $user = Auth::user();

        if ($user->is_admin) {
            return Ticket::with(['user', 'category', 'attachments'])
                ->latest()
                ->paginate(20);
        }

        return Ticket::where('user_id', $user->id)
            ->with(['category', 'attachments'])
            ->latest()
            ->paginate(20);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTicketRequest $request)
    {
        $validated = $request->validated();

        $ticket = Auth::user()->tickets()->create([
            'title' => $validated['title'],
            'description' => $validated['description'],
            'category_id' => $validated['category_id'],
            'priority' => $validated['priority'],
            'client_phone' => $validated['client_phone'] ?? null,
            'contact_method' => $validated['contact_method'],
            'company_name' => $validated['company_name'] ?? null,
        ]);

        if ($request->hasFile('files')) {
            foreach ($request->file('files') as $file) {
                $path = $file->store('attachments');
                $ticket->attachments()->create([
                    'file_path' => $path,
                    'filename' => $file->getClientOriginalName(),
                    'mime_type' => $file->getMimeType(),
                ]);
            }
        }

        // Confirmer la réception au Client
        try {
            Mail::to(Auth::user()->email)->queue(new TicketConfirmationNotification($ticket));
        } catch (\Exception $e) {
            \Log::error('Erreur envoi confirmation ticket: '.$e->getMessage());
        }

        // Notify Admin (queued for performance)
        try {
            $adminEmails = User::where('is_admin', true)->pluck('email')->toArray();
            if (! empty($adminEmails)) {
                Mail::to($adminEmails)->queue(new NewTicketNotification($ticket->load(['category', 'user'])));
            }
        } catch (\Exception $e) {
            \Log::error('Could not queue ticket notification email: '.$e->getMessage());
        }

        return response()->json($ticket->load('attachments'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Ticket $ticket)
    {
        Gate::authorize('view', $ticket);

        return $ticket->load(['category', 'user', 'proposals', 'attachments']);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Ticket $ticket)
    {
        Gate::authorize('update', $ticket);

        $validated = $request->validate([
            'status' => 'sometimes|in:pending,ongoing,proposed,accepted,completed,rejected',
            'priority' => 'sometimes|in:low,normal,urgent',
            'estimated_price' => 'nullable|numeric',
            'solution_details' => 'nullable|string',
        ]);

        $oldStatus = $ticket->status;
        $hadPrice = $ticket->estimated_price;

        $ticket->update($validated);

        // Notify client on status change
        if (isset($validated['status']) && $validated['status'] !== $oldStatus) {
            try {
                $ticket->load('user');
                Mail::to($ticket->user->email)->queue(
                    new StatusChangedNotification($ticket, $oldStatus)
                );
            } catch (\Exception $e) {
                \Log::error('Failed to send status change email: '.$e->getMessage());
            }
        }

        // Notify client when quote price is set for the first time
        if (isset($validated['estimated_price']) && ! $hadPrice && $validated['estimated_price'] > 0) {
            try {
                $ticket->load('user');
                Mail::to($ticket->user->email)->queue(
                    new QuoteReadyNotification($ticket)
                );
            } catch (\Exception $e) {
                \Log::error('Failed to send quote ready email: '.$e->getMessage());
            }
        }

        return $ticket;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Ticket $ticket)
    {
        Gate::authorize('delete', $ticket);

        // Delete physical files
        foreach ($ticket->attachments as $attachment) {
            Storage::delete($attachment->file_path);
        }

        $ticket->delete();

        return response()->json(['message' => 'Ticket supprimé avec succès.'], 200);
    }
}
